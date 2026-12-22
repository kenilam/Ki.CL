import { FILE } from '@/views/resume/constants';
import { EXPERIMENTS, PAGES, POSTS, TOPICS } from '@/views/routes';

import { ORIGIN, toTwin, type Source } from './constants';
import { preview } from './previews';
import * as Words from './words';

const link = (path: string, name: string, note?: string) => {
  const target = `- [${name}](${ORIGIN}${toTwin(path)})`;

  return note ? `${target}: ${Words.fill(note)}` : target;
};

const llms = ({ texts }: Pick<Source, 'texts'>) => {
  return [
    `# ${Words.SERVER.document_title}`,
    '',
    `> ${Words.SERVER.document_description}`,
    '',
    link(PAGES.home, Words.COMMON.home, Words.HOME.title),
    link(PAGES.about, Words.COMMON.about, Words.ABOUT.lead),
    link(PAGES.resume, Words.COMMON.resume, Words.RESUME.headline_master),
    `- [${Words.fill(Words.RESUME.print_title)}](${ORIGIN}${FILE})`,
    '',
    `## ${Words.COMMON.experiments}`,
    '',
    link(PAGES.experiments, Words.COMMON.experiments),
    ...EXPERIMENTS.map(({ to }) => {
      const { description, title } = preview(to, texts);

      return link(to, title, description);
    }),
    '',
    `## ${Words.COMMON.workshop}`,
    '',
    link(PAGES.workshop, Words.COMMON.workshop),
    ...TOPICS.map(({ context, to }) => {
      return link(
        to,
        Words.COMMON[context],
        Words.WORKSHOP[`description_${context}`]
      );
    }),
    '',
    `## ${Words.COMMON.blog}`,
    '',
    link(PAGES.blog, Words.COMMON.blog),
    ...POSTS.map(({ context, to }) => {
      return link(
        to,
        Words.BLOG[`title_${context}`],
        Words.BLOG[`description_${context}`]
      );
    }),
    '',
  ].join('\n');
};

export { llms };
