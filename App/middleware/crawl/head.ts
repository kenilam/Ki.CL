import { ORIGIN, toCard, toPage } from './constants';
import { data } from './data';
import { preview, type Texts } from './previews';

const HTML: Record<string, string> = {
  '"': '&quot;',
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
};

const escapeHtml = (text: string) => {
  return text.replace(/[&<>"]/g, (character) => {
    return HTML[character];
  });
};

/** For JSON inside a script element, which a `<` could end. */
const escapeScript = (json: string) => {
  return json.replaceAll('<', '\\u003c');
};

const head = (html: string, path: string, texts: Texts) => {
  const page = preview(toPage(path), texts);
  const { description, title, to, type = 'website' } = page;

  const values: Record<string, string> = {
    data: escapeScript(JSON.stringify(data(page, texts))),
    description: escapeHtml(description),
    image: escapeHtml(`${ORIGIN}${toCard(to)}`),
    title: escapeHtml(title),
    type,
    url: escapeHtml(`${ORIGIN}${toPage(path)}`),
  };

  return html.replace(/\{\{page\.(\w+)\}\}/g, (match, key: string) => {
    return values[key] ?? match;
  });
};

export { head };
