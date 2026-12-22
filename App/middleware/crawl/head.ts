import { ORIGIN, toCard, toPage, toTwin } from './constants';
import { html as content } from './content';
import { data } from './data';
import type { Texts } from './constants';
import { escape } from '@/middleware/texts';
import { preview } from './previews';
import { status } from './status';
import * as Words from './words';

/** For JSON inside a script element, which a `<` could end. */
const escapeScript = (json: string) => {
  return json.replaceAll('<', '\\u003c');
};

const head = (html: string, path: string, texts: Texts) => {
  const page = preview(toPage(path), texts);
  const { description, title, to, type = 'website' } = page;
  const documentTitle =
    status(path).status === 404
      ? Words.read(texts, 'common', 'title_not_found')
      : (page.documentTitle ?? title);
  const language = texts.language ?? 'en-US';

  const values: Record<string, string> = {
    content: content(path, texts),
    data: escapeScript(JSON.stringify(data(page, texts))),
    description: escape.html(description),
    document_title: escape.html(
      Words.read(texts, 'common', 'document_title_page').replace(
        '{{title}}',
        documentTitle
      )
    ),
    direction: new Intl.Locale(language).getTextInfo().direction ?? 'auto',
    image: escape.html(`${ORIGIN}${toCard(to)}`),
    language: escape.html(language),
    title: escape.html(title),
    twin: escape.html(toTwin(to)),
    type,
    url: escape.html(`${ORIGIN}${toPage(path)}`),
  };

  return html.replace(/\{\{page\.(\w+)\}\}/g, (match, key: string) => {
    return values[key] ?? match;
  });
};

export { head };
