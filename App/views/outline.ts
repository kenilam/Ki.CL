import type { Namespace, ParseKeys } from 'i18next';

/**
 * A page's own words in reading order, for a reader that gets the page
 * without its script: `App/middleware/crawl` writes them into the shell and
 * into the page's Markdown twin. Lines marked `li` that follow each other
 * make one list.
 */
type Outline<N extends Namespace & string> = readonly {
  is: 'h2' | 'h3' | 'li' | 'p';
  key: ParseKeys<N>;
}[];

export { type Outline };
