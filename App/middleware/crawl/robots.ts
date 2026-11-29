import { ORIGIN, type Source } from './constants';
import { PRIVATE } from './pages';

const robots = ({ gated }: Pick<Source, 'gated'>) => {
  if (gated) {
    return 'User-agent: *\nDisallow: /\n';
  }

  return [
    'User-agent: *',
    'Allow: /',
    ...PRIVATE.map((path) => {
      return `Disallow: ${path}`;
    }),
    '',
    `Sitemap: ${ORIGIN}/sitemap.xml`,
    '',
  ].join('\n');
};

export { robots };
