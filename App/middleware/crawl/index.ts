import type { Express, Response } from 'express';

import { card } from './card';
import { noted } from '@/middleware/readers';
import type { ServerTexts } from '@/middleware/texts';

import {
  CARD_PATH,
  TWIN,
  toTwin,
  type Path,
  type Source,
  type Texts,
} from './constants';
import { markdown } from './content';
import { head } from './head';
import { llms } from './llms';
import { INDEXED } from './pages';
import { previews } from './previews';
import { robots } from './robots';
import { sitemap } from './sitemap';
import { status } from './status';

const TEXT = 'text/plain; charset=utf-8';

const DOCUMENTS: Record<
  Path,
  { type: string; write: (source: Source) => string }
> = {
  '/llms.txt': { type: TEXT, write: llms },
  '/robots.txt': { type: TEXT, write: robots },
  '/sitemap.xml': { type: 'application/xml; charset=utf-8', write: sitemap },
};

const CACHE = 'public, max-age=3600';

/** How soon a reader is asked back when a page's words weren't here yet, in seconds. */
const RETRY_AFTER = '10';

/**
 * Says whether an answer may be kept. One written without a unit's words is
 * 503 with `Retry-After`, so a crawler comes back for it and files nothing.
 */
const keep = (response: Response, complete: boolean, cache = CACHE) => {
  return complete
    ? response.setHeader('Cache-Control', cache)
    : response
        .status(503)
        .setHeader('Cache-Control', 'no-store')
        .setHeader('Retry-After', RETRY_AFTER);
};

const crawl = (path: Path, source: Source) => {
  const { type, write } = DOCUMENTS[path];

  return { body: write(source), cache: CACHE, type };
};

/** A page's Markdown twin, or null for a path that is no indexed page's. */
const twin = (path: string, texts: Texts) => {
  const page = INDEXED.find(({ to }) => {
    return toTwin(to) === path;
  });

  return page ? markdown(page.to, texts) : null;
};

const applyCrawl = (
  app: Express,
  source: Source & { texts: Pick<ServerTexts, 'written'> }
): void => {
  // Asks for every page's words once, so the first visitor's page has them.
  previews(source.texts);

  app.get(TWIN, noted('twin'), async (request, response) => {
    const { body, complete } = await source.texts.written(
      request.get('accept-language'),
      (texts) => {
        return twin(request.path, texts);
      }
    );

    if (!body) {
      response.sendStatus(404);

      return;
    }

    keep(response, complete)
      .vary('Accept-Language')
      .type('text/markdown')
      .send(complete ? body : '');
  });

  Object.entries(DOCUMENTS).forEach(([path, { type, write }]) => {
    app.get(path, noted('document'), async (_request, response) => {
      const { body, complete } = await source.texts.written('', (texts) => {
        return write({ ...source, texts });
      });

      keep(response, complete)
        .type(type)
        .send(complete ? body : '');
    });
  });

  app.get(CARD_PATH, async (request, response) => {
    const { body, complete } = await source.texts.written('', (texts) => {
      return card(request.path, texts);
    });

    if (!body) {
      response.sendStatus(404);

      return;
    }

    keep(response, complete)
      .type('png')
      .send(complete ? body : '');
  });
};

export { applyCrawl, card, crawl, head, keep, status, twin };
