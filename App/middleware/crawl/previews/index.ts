import type { Post } from '@/views/routes';

import type { Texts } from '@/middleware/crawl/constants';

import { listed } from './listed';
import { home, written } from './written';

type Preview = Partial<Pick<Post, 'modified' | 'published'>> & {
  /** The schema.org type of a page that is an article. */
  article?: 'BlogPosting' | 'TechArticle';
  description: string;
  /** The tab's title, on the one page where it isn't the main heading. */
  documentTitle?: string;
  keywords?: readonly string[];
  section: string;
  title: string;
  to: string;
  type?: 'article';
};

/** A page inside a section comes before the section, which would match it too. */
const previews = (texts: Texts): readonly Preview[] => {
  return [...listed(texts), ...written(texts)];
};

const preview = (path: string, texts: Texts) => {
  return (
    previews(texts).find(({ to }) => {
      return path === to || path.startsWith(`${to}/`);
    }) ?? home(texts)
  );
};

export { preview, previews, type Preview };
