import { EXPERIMENTS, PAGES, POSTS, TOPICS, type Post } from '@/views/routes';

import type { Texts } from './constants';
import * as Words from './words';

type Preview = Partial<Pick<Post, 'published'>> & {
  /** The schema.org type of a page that is an article. */
  article?: 'BlogPosting' | 'TechArticle';
  description: string;
  /** The tab's title, on the one page where it isn't the main heading. */
  documentTitle?: string;
  section: string;
  title: string;
  to: string;
  type?: 'article';
};

const home = (texts: Texts): Preview => {
  return {
    description: Words.read(texts, 'server', 'document_description'),
    documentTitle: Words.fill(
      Words.read(texts, 'home', 'title_document'),
      texts,
      'home'
    ),
    section: Words.read(texts, 'common', 'name'),
    title: Words.read(texts, 'home', 'title'),
    to: PAGES.home,
  };
};

/** A page inside a section comes before the section, which would match it too. */
const previews = (texts: Texts): readonly Preview[] => {
  const name = Words.read(texts, 'common', 'name');

  return [
    ...POSTS.map(({ context, published, to }) => {
      return {
        article: 'BlogPosting' as const,
        description: Words.read(texts, 'blog', `description_${context}`),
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
    {
      description: Words.read(texts, 'about', 'lead'),
      section: Words.read(texts, 'common', 'about'),
      title: Words.read(texts, 'home', 'title_about'),
      to: PAGES.about,
    },
    {
      description: Words.read(texts, 'server', 'document_description'),
      section: name,
      title: Words.read(texts, 'common', 'blog'),
      to: PAGES.blog,
    },
    {
      description: Words.read(texts, 'home', 'tagline'),
      section: name,
      title: Words.read(texts, 'common', 'experiments'),
      to: PAGES.experiments,
    },
    {
      description: Words.read(texts, 'resume', 'headline_master'),
      section: Words.read(texts, 'common', 'resume'),
      title: name,
      to: PAGES.resume,
    },
    {
      description: Words.read(texts, 'home', 'workshop').replaceAll('**', ''),
      section: name,
      title: Words.read(texts, 'common', 'workshop'),
      to: PAGES.workshop,
    },
    home(texts),
  ];
};

const preview = (path: string, texts: Texts) => {
  return (
    previews(texts).find(({ to }) => {
      return path === to || path.startsWith(`${to}/`);
    }) ?? home(texts)
  );
};

export { preview, previews, type Preview };
