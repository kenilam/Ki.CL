import appRoot from 'app-root-path';

import * as nodePath from 'path';

import { glob } from 'glob';

import { defineConfig, UserConfig } from 'vite';

import checker from 'vite-plugin-checker';
import { compression } from 'vite-plugin-compression2';
import dynamicImport from 'vite-plugin-dynamic-import';
import dynamicImportVars from '@rollup/plugin-dynamic-import-vars';
import inspect from 'vite-plugin-inspect';
import mkcert from 'vite-plugin-mkcert';
import react from '@vitejs/plugin-react';
import stylelint from 'vite-plugin-stylelint';
import tsconfigPaths from 'vite-tsconfig-paths';
import terser from '@rollup/plugin-terser';
import { federation } from '@module-federation/vite';

import * as dotenv from 'dotenv';

import { getAlias, getStyleLayer, LAYER_ORDER } from './helper';

import fs from 'node:fs';
import { collectMiddleware } from '../middleware/collect';
import {
  CARD_PATH,
  isPath as isCrawlPath,
} from '../middleware/crawl/constants';
import { TOKEN_HEADER } from '../.server/client-token';
import { createTexts, escapeJson } from '../middleware/texts';

import configJSON from '../app.config.json';
import { UNITS } from '../units';
import tsconfigJSON from '../tsconfig.json';

dotenv.config({ path: `${appRoot.path}/.env` });

const OPEN = `https://${configJSON.host}.${configJSON.domain}:${process.env.PORT}`;

// Files kept in the buckets come from dev, so the site runs locally without Google Cloud credentials.
const DEV_URL = 'https://dev.ki-cl.com';

/*
 * With KICL_HOST_URL, a unit that has no URL of its own comes from that Ki.CL deployment, as in a cloud session where
 * no other repo is checked out. The deployment already places each unit at its address, so nothing is stripped, and
 * its gate wants the client token.
 */
const HOST_URL = process.env.KICL_HOST_URL;
const HOST_HEADERS: Record<string, string> = process.env.KICL_CLIENT_TOKEN
  ? { [TOKEN_HEADER]: process.env.KICL_CLIENT_TOKEN }
  : {};

const isBorrowed = (env: string) => {
  return !process.env[env] && Boolean(HOST_URL);
};

/*
 * Kept in step with `App/.server/proxy` - the two run the same site and have
 * to agree on which paths belong to the API.
 *
 * These are URL segments, not bucket names: the API maps each to a bucket, so
 * `static` can be served from a bucket called something else entirely.
 */
const ASSET_SEGMENTS = ['taxon-visual', 'static'];

const imports = {
  scss: glob
    .sync(`${appRoot.path}/App/**/_*.scss`.replace(/\\/g, '/'), {
      ignore: [`${appRoot.path}/node_modules/**/*.scss`.replace(/\\/g, '/')],
    })
    .map((file) => {
      const basename = nodePath.basename(file);
      const dirname = nodePath
        .dirname(file)
        .replace(`${appRoot.path}/App`, '@');

      return `@use '${dirname}/${basename}' as *;`;
    }),
};

type PreviewServer = Exclude<
  UserConfig['preview'] | UserConfig['server'],
  undefined
>;
type Proxy = PreviewServer['proxy'];
type Open = PreviewServer['open'];

type Props = {
  config?: typeof configJSON;
  open?: Open;
  proxy?: Proxy;
  root?: string;
  tsconfig?: typeof tsconfigJSON;
};

const DEFAULT: Omit<Required<Props>, 'proxy' | 'open'> = {
  config: configJSON,
  root: appRoot.path,
  tsconfig: tsconfigJSON,
};

const getConfig = ({
  config = DEFAULT.config,
  root = DEFAULT.root,
  proxy,
  tsconfig = DEFAULT.tsconfig,
}: Props = DEFAULT) => {
  return defineConfig(async (env) => {
    const production = env.mode === 'production';

    console.log(`Running in ${env.mode} mode`);

    const backendProxy: Proxy = {
      /*
       * First, since Vite takes the first match: files kept in the buckets come from dev, ahead of the units' own routes.
       *
       * Narrowed to the individual segments rather than all of `/assets`,
       * because a production build emits the site's own bundles there too.
       * Forwarding the whole prefix sent the application's JavaScript to an
       * API that has never heard of it, so `vite preview` served a blank page
       * and 404'd its own bootstrap - the same trap `App/.server/proxy`
       * already sprang.
       *
       * The prefix itself cannot move: image URLs are stored in the database
       * as `/assets/taxon-visual/*`. The trailing slash matters: Vite matches
       * by prefix, and the site's own `taxon-visual-*.js` chunk starts the same.
       */
      ...Object.fromEntries(
        ASSET_SEGMENTS.map((segment) => {
          return [
            `/assets/${segment}/`,
            {
              target: DEV_URL,
              changeOrigin: true,
              secure: true,
            },
          ];
        })
      ),
      ...Object.fromEntries(
        Object.values(UNITS)
          .filter(({ paths }) => {
            return paths.some((path) => {
              return path === '/files';
            });
          })
          .map(({ address }) => {
            return [
              `${address}/files/`,
              { target: DEV_URL, changeOrigin: true, secure: true },
            ];
          })
      ),
      ...Object.fromEntries(
        Object.values(UNITS).flatMap(({ address, env, local, paths }) => {
          return paths.map((path) => {
            if (isBorrowed(env)) {
              return [
                `${address}${path}`,
                {
                  target: HOST_URL,
                  changeOrigin: true,
                  secure: true,
                  headers: HOST_HEADERS,
                },
              ];
            }

            return [
              `${address}${path}`,
              {
                target: process.env[env] || local,
                changeOrigin: true,
                secure: false,
                rewrite: (request: string) => {
                  return request.slice(address.length);
                },
                // A service redirects within its own root, so its address on the site goes back in front.
                configure: (proxy) => {
                  proxy.on('proxyRes', (response) => {
                    const { location } = response.headers;

                    if (address && location?.startsWith('/')) {
                      response.headers.location = `${address}${location}`;
                    }
                  });
                },
              },
            ];
          });
        })
      ),
      // The graph, after the API's client, which shares its prefix.
      '/api': isBorrowed(UNITS.api.env)
        ? {
            target: HOST_URL,
            changeOrigin: true,
            secure: true,
            ws: true,
            headers: HOST_HEADERS,
          }
        : {
            target: process.env[UNITS.api.env] || UNITS.api.local,
            changeOrigin: true,
            secure: false,
            ws: true,
          },
    };

    const texts = createTexts({ headers: HOST_HEADERS });

    const plugins: UserConfig['plugins'] = [
      // Federation must run early so shared virtual modules exist before dep optimize
      federation({
        name: 'kicl',
        // Client SPA host - avoid pulling Node SSR entry loaders into the browser graph.
        target: 'web',
        moduleParseIdleTimeout: 60,
        runtimePlugins: [nodePath.join(appRoot.path, 'App/remotes.ts')],
        remotes: Object.fromEntries(
          Object.entries(UNITS).map(([name, { address }]) => {
            return [
              name,
              {
                type: 'module',
                name,
                entry: `${address}/client/remoteEntry.js`,
              },
            ];
          })
        ),
        shared: {
          react: { singleton: true, eager: true, requiredVersion: '^19.0.0' },
          'react-dom': {
            singleton: true,
            eager: true,
            requiredVersion: '^19.0.0',
          },
          '@apollo/client': {
            singleton: true,
            eager: true,
            requiredVersion: '^4.0.0',
          },
          // The design system reads the router and form context views create.
          'react-router-dom': {
            singleton: true,
            eager: true,
            requiredVersion: '^7.0.0',
          },
          'react-hook-form': { singleton: true, requiredVersion: '^7.0.0' },
          // The remotes read their copy from the instance this app creates.
          i18next: { singleton: true, eager: true, requiredVersion: '^26.0.0' },
          'react-i18next': {
            singleton: true,
            eager: true,
            requiredVersion: '^17.0.0',
          },
          three: { singleton: true, requiredVersion: '^0.185.0' },
        },
        dev: {
          /*
           * The one remote is declared statically above, and its types are
           * pulled at start by `consumeTypes` below. Dynamic remote type hints
           * serve remotes registered at runtime instead: the plugin injects a
           * browser-side runtime plugin that opens a WebSocket to the dev
           * server on 127.0.0.1:16322, and whenever the browser is not on the
           * same machine as Vite - a remote preview, a tunnelled port - that
           * socket cannot connect and every page load logs
           * `dynamic-remote-type-hints-plugin err: [object Event]`. Nothing is
           * lost by turning it off; hot types reload stays on.
           */
          disableDynamicRemoteTypeHints: true,
        },
        dts: {
          consumeTypes: {
            /*
             * Pointed at the remote directly, and absolutely.
             *
             * The runtime entry above is deliberately relative so the browser
             * loads it same-origin through the Vite proxy, avoiding mixed
             * content and CORS. But type consumption runs in Node, where a
             * path with no origin cannot be fetched at all - which is why this
             * step failed silently on every start and left `App/@mf-types`
             * frozen at whatever it last contained.
             *
             * The file names are the remote's, not the plugin defaults: its
             * own config sets `typesFolder: 'types'`, so it emits `types.zip`
             * and `types.d.ts` rather than `@mf-types.zip` and `apis.d.ts`.
             */
            remoteTypeUrls: Object.fromEntries(
              Object.entries(UNITS).map(
                ([name, { address, env, local, types }]) => {
                  const root = isBorrowed(env)
                    ? `${HOST_URL}${address}/client/${types}`
                    : `${process.env[env] || local}/client/${types}`;

                  return [
                    name,
                    { alias: name, api: `${root}.d.ts`, zip: `${root}.zip` },
                  ];
                }
              )
            ),
          },
        },
      }),
      {
        name: 'kicl-remote-entries',
        transformIndexHtml: () => {
          return [UNITS.api, UNITS.design].map(({ address }) => {
            return {
              tag: 'link',
              attrs: {
                rel: 'modulepreload',
                crossorigin: true,
                href: `${address}/client/remoteEntry.js`,
              },
              injectTo: 'head',
            };
          });
        },
      },
      dynamicImport(),
      inspect(),
      // A .gz and a .br beside each built file, which the server sends as they are.
      compression({ algorithms: ['gzip', 'brotliCompress'] }),
      react(),
      /*
       * The shell and the manifest ask for their words by `{{key}}`. The
       * server fills them in on each request, and this does the same while
       * developing. A build keeps the braces, for the server.
       */
      {
        name: 'kicl-texts',
        apply: 'serve',
        configureServer(server) {
          server.middlewares.use('/site.webmanifest', (_, response) => {
            response.setHeader('Content-Type', 'application/manifest+json');
            response.end(
              texts.fill(
                fs.readFileSync(
                  `${appRoot.path}/App/public/site.webmanifest`,
                  'utf8'
                ),
                escapeJson
              )
            );
          });
        },
        transformIndexHtml: (html) => {
          return texts.fill(html);
        },
      },
      // robots.txt, sitemap.xml, llms.txt and link previews, built as the server builds them.
      {
        name: 'kicl-crawl',
        apply: 'serve',
        configureServer(server) {
          server.middlewares.use(async (request, response, next) => {
            const path = request.url?.split('?')[0] ?? '';

            if (!isCrawlPath(path)) {
              return next();
            }

            const { crawl } = await server.ssrLoadModule(
              '/middleware/crawl/index.ts'
            );
            const { body, cache, type } = crawl(path, { gated: false, texts });

            response.setHeader('Cache-Control', cache);
            response.setHeader('Content-Type', type);
            response.end(body);
          });

          server.middlewares.use(async (request, response, next) => {
            const path = request.url?.split('?')[0] ?? '';

            if (!CARD_PATH.test(path)) {
              return next();
            }

            const { card } = await server.ssrLoadModule(
              '/middleware/crawl/index.ts'
            );
            const png = await card(path, texts);

            if (!png) {
              response.statusCode = 404;
              response.end();

              return;
            }

            response.setHeader('Content-Type', 'image/png');
            response.end(png);
          });
        },
        async transformIndexHtml(html, { originalUrl = '/', server }) {
          if (!server) {
            return html;
          }

          const { head } = await server.ssrLoadModule(
            '/middleware/crawl/index.ts'
          );

          return head(html, originalUrl.split('?')[0], texts);
        },
      },
      // Analytics batches land here in development, as they do on the server.
      {
        name: 'kicl-collect',
        configureServer(server) {
          server.middlewares.use(collectMiddleware);
        },
        configurePreviewServer(server) {
          server.middlewares.use(collectMiddleware);
        },
      },
      tsconfigPaths({
        // Runtime Vite aliases only - `api/*` stays a TS path to `@mf-types`
        // and must not shadow the Module Federation remote.
        projects: [`${appRoot.path}/App/tsconfig.vite.json`],
      }),
    ];

    if (!production) {
      plugins.push(
        checker({
          root: `${appRoot.path}/App`,
          /*
           * Both run through the one checker rather than a second plugin - it
           * has native oxlint support and reports them together.
           *
           * This version takes a `lintCommand`, not the `fix`/`quiet`/
           * `configFile` options documented against later releases. `--fix`
           * matches what the eslint arm did in dev; `.oxlintrc.json` is found
           * by default.
           */
          oxlint: {
            lintCommand: 'oxlint --fix',
            /*
             * Errors only in the overlay. `exhaustive-deps` is deliberately a
             * warning - several of its findings are intentional - and the
             * default logLevel includes warnings, which put a blocking panel
             * over the app for something we have already decided about. They
             * still print to the terminal.
             */
            dev: {
              logLevel: ['error'],
            },
          },
          typescript: true,
        }),
        mkcert({
          hosts: [configJSON.host, `${configJSON.host}.${configJSON.domain}`],
        }),
        stylelint({
          build: true,
          configBasedir: appRoot.path,
          cwd: `${appRoot.path}`,
          fix: true,
          lintInWorker: false,
          test: true,
        })
      );
    }

    const result: UserConfig = {
      assetsInclude: ['**/*.glb', '**/*.mov', '**/*.png', '**/*.md'],
      base: '/',
      build: {
        cssCodeSplit: true,
        commonjsOptions: {
          exclude: [
            'node_modules/lodash-es/**',
            'node_modules/@types/lodash-es/**',
          ],
          ignoreDynamicRequires: false,
          requireReturnsDefault: 'auto',
          sourceMap: true,
          transformMixedEsModules: true,
        },
        minify: production,
        outDir: 'build',
        reportCompressedSize: true,
        rollupOptions: {
          external: ['reactjs-social-login'],
          input: {
            [config.name]: `${root}/${config.name}/index.html`,
          },
          preserveEntrySignatures: 'allow-extension',
          plugins: [
            // App-local variable dynamic imports only - MF's ssrEntryLoader uses
            // `import(/* @vite-ignore */ id)` which this plugin cannot analyze.
            dynamicImportVars({
              exclude: [/node_modules/],
              warnOnError: true,
            }),
            terser({
              compress: {
                global_defs: {
                  exports: 'document',
                  module: 'document',
                  process: JSON.stringify(process.env || {}),
                },
              },
            }),
          ],
          output: {
            manualChunks(id) {
              if (id.includes('node_modules')) {
                return 'vendor';
              }
            },
            minifyInternalExports: production,
            preserveModules: false,
            preserveModulesRoot: `${root}/${config.name}`,
          },
        },
        cssTarget: ['chrome130', 'firefox140', 'safari26'],
        target: 'esnext',
        // Any non-null `build.watch` puts `vite build` into watch mode and the
        // process can exit before Rollup finishes (especially with
        // chokidar.persistent: false). Only enable when `--watch` is passed.
        watch: process.argv.includes('--watch')
          ? {
              clearScreen: false,
            }
          : null,
      },
      clearScreen: false,
      css: {
        devSourcemap: !production,
        modules: {
          scopeBehaviour: 'global',
          exportGlobals: true,
        },
        preprocessorOptions: {
          scss: {
            // include-media 2.0.0, the latest, still uses the deprecated
            // Sass if() syntax. Warnings from our own files still show.
            quietDeps: true,
            additionalData(source: string, filename: string) {
              const extname = nodePath.extname(filename);

              if (extname !== '.scss') {
                return source;
              }

              const prelude = `@use 'sass:color';@use 'sass:list';@use 'sass:math';${imports.scss.join(' ')}`;

              /*
               * Partials come back null - they define mixins and functions
               * rather than rules, and a `@layer` block would scope those
               * away from the files that `@use` them.
               */
              const layer = getStyleLayer(filename);

              if (!layer) {
                return `${prelude}${source}`;
              }

              /*
               * The `@use` prelude has to stay first - Sass rejects it after
               * any other rule - but it compiles to nothing, so the emitted
               * CSS still opens with the layer order statement.
               */
              const content = `${prelude}${LAYER_ORDER}@layer ${layer} {${source}}`;

              return content;
            },
          },
        },
      },
      envDir: appRoot.path,
      define: {
        'process.env': process.env,
      },
      logLevel: 'error',
      // Shared MF packages must not be prebundled - esbuild would bake in
      // virtual:mf loadShare imports that then fail at runtime from .vite/deps.
      optimizeDeps: {
        exclude: [
          'react',
          'react-dom',
          'react/jsx-runtime',
          'react/jsx-dev-runtime',
          '@apollo/client',
          'react-router-dom',
          'react-hook-form',
          'i18next',
          'react-i18next',
        ],
        include: [
          'react-i18next > use-sync-external-store/shim',
          'react-router-dom > react-router > cookie',
          'react-router-dom > react-router > set-cookie-parser',
        ],
      },
      plugins,
      preview: {
        open: OPEN,
        port: Number(process.env.PORT),
        proxy: {
          ...backendProxy,
          ...proxy,
        },
      },
      publicDir: './public',
      resolve: {
        alias: getAlias(tsconfig),
      },
      server: {
        host: `${config.host}.${config.domain}`,
        hmr: {
          protocol: 'wss',
          host: `${config.host}.${config.domain}`,
          port: Number(process.env.PORT),
          clientPort: Number(process.env.PORT),
        },
        open: OPEN,
        port: Number(process.env.PORT),
        proxy: {
          ...backendProxy,
          ...proxy,
        },
        strictPort: true,
        watch: {
          alwaysStat: true,
          persistent: false,
          usePolling: true,
        },
      },
    };

    return result;
  });
};

export { getConfig };
