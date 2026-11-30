import * as dotenv from 'dotenv';

import appRoot from 'app-root-path';

import hpp from 'hpp';
import fs from 'fs';
import express, { type RequestHandler } from 'express';
import compression from 'compression';

import colors from 'colors';

import * as env from '@/env';
import { UNITS } from '@/units';

import * as clientToken from './client-token';
import { applyCollect } from '@/middleware/collect';
import { applyCrawl, head } from '@/middleware/crawl';
import { createGate } from './gate';
import { applyHeaders } from './headers';
import { createNavigation } from './navigation';
import { precompressed } from './precompressed';
import * as proxy from './proxy';
import * as idToken from './proxy/id-token';
import * as upgrade from './proxy/upgrade';
import { createTexts, escapeJson } from '@/middleware/texts';

dotenv.config({ path: `${appRoot.path}/.env` });

/** Where the build puts its content-hashed files. */
const ASSETS = '/assets/';

/**
 * The shell names the current build's files, so it is checked on every visit:
 * one kept for a day pointed at files a release had already replaced. The
 * hashed files never change under their name. The rest, images and icons kept
 * under a fixed name, stay a day.
 */
function cacheControl(file: string): string {
  // A precompressed copy is cached like the file it stands in for.
  const path = file.replace(/\.(br|gz)$/, '');

  if (path.endsWith('.html')) {
    return 'no-cache';
  }

  if (path.includes(ASSETS)) {
    return 'public, max-age=31536000, immutable';
  }

  return 'public, max-age=86400';
}

async function Server() {
  const values = env.read([
    'PORT',
    'TURNSTILE_SITE_KEY',
    'KICL_ANALYTICS_SALT',
    'KICL_API_URL',
    'KICL_CLIENT_KEY',
    'KICL_CORE_URL',
    ...Object.values(UNITS).map((unit) => {
      return unit.env;
    }),
  ]);
  const password = process.env.KICL_GATE_PASSWORD;
  const trusted = clientToken.trust({
    deny: process.env.KICL_CLIENT_DENY,
    key: process.env.KICL_CLIENT_PUBLIC_KEY,
  });
  const routes = proxy.routes(values);

  try {
    const baseurl = [appRoot.path, 'App', 'build'].filter(Boolean).join('/');

    const app = express();

    /*
     * First, for what is not a built file: the shell and the API's answers
     * through the proxy. Built files arrive compressed and pass through.
     */
    app.use(compression());

    applyHeaders(app);

    // Before the gate, which lets a verified client through.
    clientToken.apply(app, trusted);

    const texts = createTexts({
      url: values.KICL_API_URL,
      key: values.KICL_CLIENT_KEY,
      token: () => {
        return idToken.current(new URL(values.KICL_API_URL).origin);
      },
    });

    // Ahead of the proxy and the built files, so it covers both.
    app.use(createNavigation(texts));

    /*
     * Ahead of everything that serves files. The API's paths are not on disk,
     * and the catch-all below answers anything it cannot find with index.html -
     * so a proxied route mounted after it would return the SPA shell instead of
     * the remote entry, and module federation would fail on a 200.
     */
    proxy.apply({ app, routes, key: values.KICL_CLIENT_KEY });

    applyCollect(app, { salt: values.KICL_ANALYTICS_SALT });

    app.use(
      env.expose({
        NODE_ENV: process.env.NODE_ENV,
        TURNSTILE_SITE_KEY: values.TURNSTILE_SITE_KEY,
      })
    );

    /*
     * Ahead of the built files: the shell and the manifest ask for their words
     * by `{{key}}`, so neither is sent as the file it is on disk.
     */
    const shell: RequestHandler[] = [
      createGate({ password, texts }),
      (request, responses) => {
        const file = `${baseurl}/index.html`;

        responses
          .setHeader('Cache-Control', cacheControl(file))
          .type('html')
          .send(
            texts.fill(head(fs.readFileSync(file, 'utf8'), request.path, texts))
          );
      },
    ];

    app.get(['/', '/index.html'], ...shell);

    applyCrawl(app, { gated: Boolean(password), texts });

    app.get('/site.webmanifest', (_, responses) => {
      responses
        .type('application/manifest+json')
        .send(
          texts.fill(
            fs.readFileSync(`${baseurl}/site.webmanifest`, 'utf8'),
            escapeJson
          )
        );
    });

    app.use(
      precompressed(baseurl),
      express.static(baseurl, {
        etag: true,
        lastModified: true,
        setHeaders(response, path) {
          response.setHeader('Cache-Control', cacheControl(path));
        },
      })
    );

    app.get('/health', (_, responses) => {
      responses.status(200).send('ok');
    });

    /*
     * Whatever is left is a route of the site, so it gets the shell. Files are
     * sent by `express.static` above and never from here: this used to read the
     * path in the URL off disk itself, and `/../../.env` left the build folder.
     */
    app.get(
      /(.*)/,
      (request, responses, next) => {
        /*
         * A built file that is gone, asked for by a page from an earlier
         * release. Answering with the shell would hand the browser HTML where
         * it expects a script.
         */
        if (request.path.startsWith(ASSETS)) {
          responses.status(404).send(texts.text('error_not_found'));

          return;
        }

        next();
      },
      ...shell
    );

    app.use(express.json());
    app.use(hpp());

    const server = app.listen(values.PORT, () => {
      console.info('Server running on port: ', colors.green(values.PORT));
    });

    /*
     * Fetched once at boot so the first proxied request does not pay for it,
     * and so a misconfigured identity is visible in the startup log rather than
     * as a puzzling 403 later.
     */
    void proxy.warm(routes);

    upgrade.attach(server, trusted);
  } catch (error) {
    console.error(
      colors.red('An error occurred when attempting to start application'),
      error
    );
  }
}

Server();

export { Server };
