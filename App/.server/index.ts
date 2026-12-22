import * as dotenv from 'dotenv';

import appRoot from 'app-root-path';

import hpp from 'hpp';
import fs from 'fs';
import express, { type RequestHandler } from 'express';
import compression from 'compression';

import colors from 'colors';

import * as env from '@/env';
import { UNITS } from '@/units';

import { applyCollect } from '@/middleware/collect';
import { applyCrawl, head, keep, status } from '@/middleware/crawl';
import { noted } from '@/middleware/readers';
import { createGate } from './gate';
import { applyHeaders } from './headers';
import { createNavigation } from './navigation';
import { precompressed } from './precompressed';
import * as proxy from './proxy';
import * as upgrade from './proxy/upgrade';
import { createTexts, escape } from '@/middleware/texts';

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
    'KICL_CLIENT_KEY',
    'KICL_CORE_URL',
    ...Object.values(UNITS).flatMap(({ services }) => {
      return services.map(({ env }) => {
        return env;
      });
    }),
  ]);
  const password = process.env.KICL_GATE_PASSWORD;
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

    const texts = createTexts({
      url: `${values.KICL_API_URL}/api`,
      key: values.KICL_CLIENT_KEY,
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
      noted('page'),
      createGate({ password, texts }),
      async (request, responses) => {
        const file = `${baseurl}/index.html`;
        const answer = status(request.path);

        if ('to' in answer) {
          responses.redirect(answer.status, answer.to);

          return;
        }

        // Filled first: a page's own words may hold braces of their own.
        const filled = texts.fill(fs.readFileSync(file, 'utf8'));
        const { body, complete } = await texts.written(
          request.get('accept-language'),
          (reader) => {
            return head(filled, request.path, reader);
          }
        );

        // Without its words the shell still goes out, since a browser draws the page from it whatever the status.
        keep(responses.status(answer.status), complete, cacheControl(file))
          .vary('Accept-Language')
          .type('html')
          .send(body);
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
            escape.json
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

    upgrade.attach(server);
  } catch (error) {
    console.error(
      colors.red('An error occurred when attempting to start application'),
      error
    );
  }
}

Server();

export { Server };
