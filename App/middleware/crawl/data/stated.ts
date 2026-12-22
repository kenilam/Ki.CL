import { PAGES } from '@/views/routes';

import { ORIGIN } from '@/middleware/crawl/constants';
import type { Preview } from '@/middleware/crawl/previews';
import * as Words from '@/middleware/crawl/words';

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

export { AUTHOR, STATED };
