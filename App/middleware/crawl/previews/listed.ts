import { EXPERIMENTS, POSTS, TOPICS } from '@/views/routes';

import type { Texts } from '@/middleware/crawl/constants';
import type { Preview } from '@/middleware/crawl/previews';
import * as Words from '@/middleware/crawl/words';

import { home } from './written';

/** The pages `routes.ts` lists: posts, experiments and workshop topics. A new one gets its entry without a change here. */
const listed = (texts: Texts): readonly Preview[] => {
  return [
    ...POSTS.map(({ context, modified, published, tags, to }) => {
      return {
        article: 'BlogPosting' as const,
        description: Words.read(texts, 'blog', `description_${context}`),
        keywords: tags.map((tag) => {
          return Words.read(texts, 'blog', `tag_${tag}`);
        }),
        modified,
        published,
        section: Words.read(texts, 'common', 'blog'),
        title: Words.read(texts, 'blog', `title_${context}`),
        to,
        type: 'article' as const,
      };
    }),
    // Each experiment's words are its own, read through the API. Until it has answered, the home page's stand in.
    ...EXPERIMENTS.map(({ namespace, to }) => {
      const title = texts.word(namespace, 'experiment');
      const description = texts.word(namespace, 'description');

      return title && description
        ? {
            description: Words.fill(description, texts, namespace),
            section: Words.read(texts, 'common', 'experiments'),
            title,
            to,
          }
        : { ...home(texts), to };
    }),
    ...TOPICS.map(({ context, to }) => {
      return {
        article: 'TechArticle' as const,
        description: Words.read(texts, 'workshop', `description_${context}`),
        section: Words.read(texts, 'common', 'workshop'),
        title: Words.read(texts, 'common', context),
        to,
      };
    }),
  ];
};

export { listed };
