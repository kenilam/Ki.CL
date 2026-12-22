import { Marked } from 'marked';

import type { Texts } from '@/middleware/crawl/constants';
import * as Words from '@/middleware/crawl/words';
import { FIRST_PAINT_WORDS } from '@/session/constants';
import { PAGES, ROUTES } from '@/views/routes';

import { blocks } from './blocks';

const MENU = [
  { key: 'home', to: PAGES.home },
  ...ROUTES,
  { key: 'blog', to: PAGES.blog },
  { key: 'resume', to: PAGES.resume },
] as const;

const marked = new Marked({
  renderer: {
    // A tag written in a line is a word in it, never markup.
    html: ({ text }) => {
      return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;');
    },
  },
});

/** A line's Markdown as HTML. The look a line gives its code in braces, `` `IDLE`{confirm} ``, is the design system's and is dropped. */
const inline = (text: string) => {
  return marked.parseInline(text.replace(/(`[^`]+`)\{\w+\}/g, '$1'), {
    async: false,
  });
};

/** The page as the shell holds it for a reader the site's script never draws it for: one without script, or one that can't pass the session check. */
const html = (path: string, texts: Texts) => {
  const lines = blocks(path, texts).map(({ is, text }, index, all) => {
    const open = is === 'li' && all[index - 1]?.is !== 'li' ? '<ul>' : '';
    const close = is === 'li' && all[index + 1]?.is !== 'li' ? '</ul>' : '';

    return `${open}<${is}>${inline(text)}</${is}>${close}`;
  });
  const menu = MENU.map(({ key, to }) => {
    return `<li><a href="${to}">${Words.read(texts, 'common', key)}</a></li>`;
  });

  return [
    `<main class="${FIRST_PAINT_WORDS}">`,
    ...lines,
    `<nav><ul>${menu.join('')}</ul></nav>`,
    '</main>',
  ].join('');
};

export { html };
