import { PATH as PORTFOLIO } from '@/views/portfolio/constants';
import { PATH as MOONSHOT } from '@/views/portfolio/moonshot/constants';
import { PAGES } from '@/views/routes';

import type { Texts } from '@/middleware/crawl/constants';
import type { Preview } from '@/middleware/crawl/previews';
import * as Words from '@/middleware/crawl/words';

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

/** The pages with words of their own to name, the home page last since every path is under it. A new top page is added here. */
const written = (texts: Texts): readonly Preview[] => {
  const name = Words.read(texts, 'common', 'name');

  return [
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
    {
      description: Words.read(texts, 'server', 'document_description'),
      section: name,
      title: Words.read(texts, 'portfolio', 'title'),
      to: `/${PORTFOLIO}/${MOONSHOT}`,
    },
    home(texts),
  ];
};

export { home, written };
