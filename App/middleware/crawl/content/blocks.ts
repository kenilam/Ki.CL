import { OUTLINES } from '@/views/outlines';
import { EXPERIMENTS, PAGES, POSTS, ROUTES, TOPICS } from '@/views/routes';

import { toPage, type Texts } from '@/middleware/crawl/constants';
import { preview, type Preview } from '@/middleware/crawl/previews';
import * as Words from '@/middleware/crawl/words';

type Block = { is: 'h1' | 'h2' | 'h3' | 'li' | 'p'; text: string };

/** The pages a page lists, each by its name and one line. */
const LISTED = new Map<Preview['to'], readonly Pick<Preview, 'to'>[]>([
  [PAGES.home, [...ROUTES, { to: PAGES.blog }, { to: PAGES.resume }]],
  [PAGES.experiments, EXPERIMENTS],
  [PAGES.workshop, TOPICS],
  [PAGES.blog, POSTS],
]);

const link = ({ to }: Pick<Preview, 'to'>, texts: Texts) => {
  return `[${preview(to, texts).title}](${to})`;
};

/** A page's words in reading order, each a line of inline Markdown. */
const blocks = (path: string, texts: Texts): Block[] => {
  const page = preview(toPage(path), texts);
  const experiment = EXPERIMENTS.find(({ to }) => {
    return to === page.to;
  });
  const summary = experiment
    ? texts.word(experiment.namespace, 'summary')
    : undefined;
  const { namespace = 'common', outline = [] } = OUTLINES.get(page.to) ?? {};

  const lines: Block[] = [
    { is: 'h1', text: page.title },
    { is: 'p', text: page.description },
    ...(summary ? [{ is: 'p' as const, text: summary }] : []),
    ...(LISTED.get(page.to) ?? []).map((listed) => {
      const text = `${link(listed, texts)}: ${preview(listed.to, texts).description}`;

      return { is: 'li' as const, text };
    }),
    ...outline.flatMap(({ is, key }) => {
      const text = texts.word(namespace, key);

      // An outline that opens with the page's lead would say it twice.
      return text && text !== page.description ? [{ is, text }] : [];
    }),
  ];

  return lines.map(({ is, text }) => {
    return { is, text: Words.fill(text, texts, namespace) };
  });
};

export { blocks };
