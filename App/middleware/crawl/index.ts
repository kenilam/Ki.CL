import type { Express } from 'express';

import { card } from './card';
import { CARD_PATH, type Path, type Source } from './constants';
import { head } from './head';
import { llms } from './llms';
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

const applyCrawl = (app: Express, source: Source): void => {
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

export { applyCrawl, card, crawl, head, status };
