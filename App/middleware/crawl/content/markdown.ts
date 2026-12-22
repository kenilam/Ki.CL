import { ORIGIN, type Texts } from '@/middleware/crawl/constants';

import { blocks } from './blocks';

const MARKS = { h1: '# ', h2: '## ', h3: '### ', li: '- ', p: '' };

/** The page as Markdown, for a reader that asks for `<page>.md`. Links carry the site's address, since the file is read away from it. */
const markdown = (path: string, texts: Texts) => {
  return blocks(path, texts)
    .map(({ is, text }, index, all) => {
      const gap = is === 'li' && all[index + 1]?.is === 'li' ? '\n' : '\n\n';

      return `${MARKS[is]}${text.replaceAll('](/', `](${ORIGIN}/`)}${gap}`;
    })
    .join('');
};

export { markdown };
