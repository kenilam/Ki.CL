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
import { createTexts, escapeJson } from '../middleware/texts';

import configJSON from '../app.config.json';
import tsconfigJSON from '../tsconfig.json';

dotenv.config({ path: `${appRoot.path}/.env` });

const OPEN = `https://${configJSON.host}.${configJSON.domain}:${process.env.PORT}`;

const BACKEND_URL = process.env.KICL_BACKEND_URL || 'http://localhost:3100';

// Files kept in the buckets come from dev, so the site runs locally without Google Cloud credentials.
const DEV_URL = 'https://dev.ki-cl.com';
// Same-origin via Vite proxy - avoids mixed-content (HTTPS host → HTTP remote)
// and CORS on ES module loads. Override with absolute URL in production if needed.
const API_REMOTE_ENTRY =
  process.env.KICL_API_REMOTE_ENTRY || '/client/remoteEntry.js';

// The design system remote, proxied the same way.
const DESIGN_URL = process.env.KICL_DESIGN_URL || 'http://localhost:3200';
const DESIGN_REMOTE_ENTRY =
  process.env.KICL_DESIGN_REMOTE_ENTRY || '/design/remoteEntry.js';

// The moonshot exercise under /portfolio, its remote and API both at /moonshot.
const MOONSHOT_URL = process.env.KICL_MOONSHOT_URL || 'http://localhost:3301';
// Its Vite dev server, for hot updates. The API stays on MOONSHOT_URL.
const MOONSHOT_DEV_URL = process.env.KICL_MOONSHOT_DEV_URL;
const MOONSHOT_REMOTE_ENTRY =
  process.env.KICL_MOONSHOT_REMOTE_ENTRY || '/moonshot/remoteEntry.js';

// Color swatches, from Ki.CL-color-swatches, at /experiments/color-swatches. Its service answers at its own
// root, so the proxy strips that prefix.
const COLOR_SWATCHES_URL =
  process.env.KICL_COLOR_SWATCHES_URL || 'http://localhost:3601';
const COLOR_SWATCHES_REMOTE_ENTRY =
  process.env.KICL_COLOR_SWATCHES_REMOTE_ENTRY ||
  '/experiments/color-swatches/client/remoteEntry.js';

// The language switcher and i18next backend, from Ki.CL-i18n, at /i18n.
const I18N_URL = process.env.KICL_I18N_URL || 'http://localhost:3501';
const I18N_REMOTE_ENTRY =
  process.env.KICL_I18N_REMOTE_ENTRY || '/i18n/remoteEntry.js';

// The notification bell, from Ki.CL-notifications, at /notification.
const NOTIFICATION_URL =
  process.env.KICL_NOTIFICATION_URL || 'http://localhost:3401';
const NOTIFICATION_REMOTE_ENTRY =
  process.env.KICL_NOTIFICATION_REMOTE_ENTRY || '/notification/remoteEntry.js';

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
      '/api': {
        target: BACKEND_URL,
        changeOrigin: true,
        secure: false,
        ws: true,
      },
      '/graphql': {
        target: BACKEND_URL,
        changeOrigin: true,
        secure: false,
        ws: true,
      },
      '/client': {
        target: BACKEND_URL,
        changeOrigin: true,
        secure: false,
      },
      // A pattern, so it matches the segment and not a page such as /design-system.
      '^/design/': {
        target: DESIGN_URL,
        changeOrigin: true,
        secure: false,
        ws: true,
      },
      // First match wins, so the API has to come before the remote.
      '/moonshot/api': {
        target: MOONSHOT_URL,
        changeOrigin: true,
        secure: false,
      },
      '/moonshot': {
        target: MOONSHOT_DEV_URL || MOONSHOT_URL,
        changeOrigin: true,
        secure: false,
        ws: true,
      },
      '/experiments/color-swatches/client': {
        target: COLOR_SWATCHES_URL,
        changeOrigin: true,
        secure: false,
        rewrite: (path) => {
          return path.replace(/^\/experiments\/color-swatches/, '');
        },
      },
      '/notification': {
        target: NOTIFICATION_URL,
        changeOrigin: true,
        secure: false,
        ws: true,
      },
      '/i18n': {
        target: I18N_URL,
        changeOrigin: true,
        secure: false,
        ws: true,
      },
      /*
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
      '/experiments/color-swatches/files/': {
        target: DEV_URL,
        changeOrigin: true,
        secure: true,
      },
    };

    const texts = createTexts();

    const plugins: UserConfig['plugins'] = [
      // Federation must run early so shared virtual modules exist before dep optimize
      federation({
        name: 'kicl',
        // Client SPA host - avoid pulling Node SSR entry loaders into the browser graph.
        target: 'web',
        moduleParseIdleTimeout: 60,
        remotes: {
          api: {
            type: 'module',
            name: 'api',
            entry: API_REMOTE_ENTRY,
          },
          design: {
            type: 'module',
            name: 'design',
            entry: DESIGN_REMOTE_ENTRY,
          },
          moonshot: {
            type: 'module',
            name: 'moonshot',
            entry: MOONSHOT_REMOTE_ENTRY,
          },
          notification: {
            type: 'module',
            name: 'notification',
            entry: NOTIFICATION_REMOTE_ENTRY,
          },
          i18n: {
            type: 'module',
            name: 'i18n',
            entry: I18N_REMOTE_ENTRY,
          },
          'color-swatches': {
            type: 'module',
            name: 'color-swatches',
            entry: COLOR_SWATCHES_REMOTE_ENTRY,
          },
        },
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
            remoteTypeUrls: {
              api: {
                alias: 'api',
                api: `${BACKEND_URL}/client/types.d.ts`,
                zip: `${BACKEND_URL}/client/types.zip`,
              },
              design: {
                alias: 'design',
                api: `${DESIGN_URL}/design/types.d.ts`,
                zip: `${DESIGN_URL}/design/types.zip`,
              },
              // Built with the plugin's default type file names.
              moonshot: {
                alias: 'moonshot',
                api: `${MOONSHOT_URL}/moonshot/@mf-types.d.ts`,
                zip: `${MOONSHOT_URL}/moonshot/@mf-types.zip`,
              },
              notification: {
                alias: 'notification',
                api: `${NOTIFICATION_URL}/notification/@mf-types.d.ts`,
                zip: `${NOTIFICATION_URL}/notification/@mf-types.zip`,
              },
              i18n: {
                alias: 'i18n',
                api: `${I18N_URL}/i18n/@mf-types.d.ts`,
                zip: `${I18N_URL}/i18n/@mf-types.zip`,
              },
              'color-swatches': {
                alias: 'color-swatches',
                api: `${COLOR_SWATCHES_URL}/client/@mf-types.d.ts`,
                zip: `${COLOR_SWATCHES_URL}/client/@mf-types.zip`,
              },
            },
          },
        },
      }),
      {
        name: 'kicl-remote-entries',
        transformIndexHtml: () => {
          return [API_REMOTE_ENTRY, DESIGN_REMOTE_ENTRY].map((href) => {
            return {
              tag: 'link',
              attrs: { rel: 'modulepreload', crossorigin: true, href },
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
       * A remote served by its own Vite dev server imports its own refresh
       * runtime, which React never registered with, so its hot updates run
       * but never re-render. Hand it the host's runtime instead.
       */
      {
        name: 'kicl-remote-react-refresh',
        apply: 'serve',
        configureServer(server) {
          server.middlewares.use((request, response, next) => {
            if (!/^\/[^/]+\/@react-refresh$/.test(request.url ?? '')) {
              return next();
            }

            response.setHeader('Content-Type', 'text/javascript');
            response.end(`export * from '/@react-refresh';`);
          });
        },
      },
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
            const { body, cache, type } = crawl(path, false);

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
            const png = await card(path);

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

          return head(html, originalUrl.split('?')[0]);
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
