import type { Express } from 'express';

import { card } from './card';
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
  source: Source & { texts: Pick<ServerTexts, 'speaking'> }
): void => {
  // Asks for every page's words once, so the first visitor's page has them.
  previews(source.texts);

  app.get(TWIN, (request, response) => {
    const body = twin(
      request.path,
      source.texts.speaking(request.get('accept-language'))
    );

    if (!body) {
      response.sendStatus(404);

      return;
    }

    response
      .setHeader('Cache-Control', CACHE)
      .vary('Accept-Language')
      .type('text/markdown')
      .send(body);
  });

  Object.entries(DOCUMENTS).forEach(([path, { type, write }]) => {
    app.get(path, (_request, response) => {
      response.setHeader('Cache-Control', CACHE).type(type).send(write(source));
    });
  });

  app.get(CARD_PATH, async (request, response) => {
    const png = await card(request.path, source.texts);

    if (!png) {
      response.sendStatus(404);

      return;
    }

    response.setHeader('Cache-Control', CACHE).type('png').send(png);
  });
};

export { applyCrawl, card, crawl, head, status, twin };
