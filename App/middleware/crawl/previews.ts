import type { ServerTexts } from '@/middleware/texts';
import { EXPERIMENTS, PAGES, POSTS, TOPICS, type Post } from '@/views/routes';

import * as Words from './words';

type Preview = Partial<Pick<Post, 'published'>> & {
  /** The schema.org type of a page that is an article. */
  article?: 'BlogPosting' | 'TechArticle';
  description: string;
  section: string;
  title: string;
  to: string;
  type?: 'article';
};

const HOME: Preview = {
  description: Words.SERVER.document_description,
  section: Words.COMMON.name,
  title: Words.HOME.title,
  to: PAGES.home,
};

type Texts = Pick<ServerTexts, 'word'>;

/** A page inside a section comes before the section, which would match it too. */
const previews = (texts: Texts): readonly Preview[] => {
  return [
    ...POSTS.map(({ context, published, to }) => {
      return {
        article: 'BlogPosting' as const,
        description: Words.BLOG[`description_${context}`],
        published,
        section: Words.COMMON.blog,
        title: Words.BLOG[`title_${context}`],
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
            description: Words.fill(description),
            section: Words.COMMON.experiments,
            title,
            to,
          }
        : { ...HOME, to };
    }),
    ...TOPICS.map(({ context, to }) => {
      return {
        article: 'TechArticle' as const,
        description: Words.WORKSHOP[`description_${context}`],
        section: Words.COMMON.workshop,
        title: Words.COMMON[context],
        to,
      };
    }),
    {
      description: Words.ABOUT.lead,
      section: Words.COMMON.about,
      title: Words.HOME.title_about,
      to: PAGES.about,
    },
    {
      description: Words.SERVER.document_description,
      section: Words.COMMON.name,
      title: Words.COMMON.blog,
      to: PAGES.blog,
    },
    {
      description: Words.HOME.tagline,
      section: Words.COMMON.name,
      title: Words.COMMON.experiments,
      to: PAGES.experiments,
    },
    {
      description: Words.RESUME.headline_master,
      section: Words.COMMON.resume,
      title: Words.COMMON.name,
      to: PAGES.resume,
    },
    {
      description: Words.HOME.workshop.replaceAll('**', ''),
      section: Words.COMMON.name,
      title: Words.COMMON.workshop,
      to: PAGES.workshop,
    },
    HOME,
  ];
};

const preview = (path: string, texts: Texts) => {
  return (
    previews(texts).find(({ to }) => {
      return path === to || path.startsWith(`${to}/`);
    }) ?? HOME
  );
};

export { preview, previews, type Preview, type Texts };
