import { PAGES } from '@/views/routes';

import { ORIGIN, toCard } from './constants';
import type { Texts } from './constants';
import { previews, type Preview } from './previews';
import * as Words from './words';

const PERSON = {
  '@id': `${ORIGIN}/#person`,
  '@type': 'Person',
  jobTitle: Words.RESUME.headline_master,
  name: Words.COMMON.name,
  sameAs: [
    Words.COMMON.url_github,
    Words.COMMON.url_linkedin,
    Words.COMMON.url_adplist,
  ],
  url: `${ORIGIN}${PAGES.about}`,
};

const AUTHOR = { '@id': PERSON['@id'], '@type': 'Person', name: PERSON.name };

const SITE = {
  '@id': `${ORIGIN}/#website`,
  '@type': 'WebSite',
  author: AUTHOR,
  description: Words.SERVER.document_description,
  name: Words.SERVER.document_title,
  url: `${ORIGIN}/`,
};

const PROFILE = {
  '@type': 'ProfilePage',
  mainEntity: PERSON,
  url: PERSON.url,
};

const STATED = new Map<Preview['to'], readonly object[]>([
  [PAGES.home, [SITE, PERSON]],
  [PAGES.about, [PROFILE]],
]);

const article = ({ article, description, published, title, to }: Preview) => {
  return {
    '@type': article,
    author: AUTHOR,
    datePublished: published,
    description,
    headline: title,
    image: `${ORIGIN}${toCard(to)}`,
    mainEntityOfPage: `${ORIGIN}${to}`,
  };
};

/** Home, then each page above this one that has an address of its own, then this one. */
const breadcrumbs = ({ to }: Pick<Preview, 'to'>, texts: Texts) => {
  const pages = previews(texts).filter((page) => {
    return page.to !== PAGES.home && `${to}/`.startsWith(`${page.to}/`);
  });

  return {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { title: Words.COMMON.home, to: PAGES.home },
      ...pages.toReversed(),
    ].map(({ title, to }, index) => {
      return {
        '@type': 'ListItem',
        item: `${ORIGIN}${to}`,
        name: title,
        position: index + 1,
      };
    }),
  };
};

/** What a page states about itself in schema.org terms, as JSON-LD. */
const data = (page: Preview, texts: Texts) => {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      ...(STATED.get(page.to) ?? []),
      ...(page.article ? [article(page)] : []),
      ...(page.to === PAGES.home ? [] : [breadcrumbs(page, texts)]),
    ],
  };
};

export { data };
