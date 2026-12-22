import { ORIGIN } from './constants';
import { INDEXED } from './pages';

const sitemap = () => {
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...INDEXED.map(({ modified, published, to }) => {
      const changed = modified ?? published;
      const lastmod = changed ? `<lastmod>${changed}</lastmod>` : '';

      return `  <url><loc>${ORIGIN}${to}</loc>${lastmod}</url>`;
    }),
    '</urlset>',
    '',
  ].join('\n');
};

export { sitemap };
