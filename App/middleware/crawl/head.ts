import { ORIGIN, toCard } from './constants';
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

const head = (html: string, path: string, texts: Texts) => {
  const { description, title, to, type = 'website' } = preview(path, texts);

  const values: Record<string, string> = {
    description,
    image: `${ORIGIN}${toCard(to)}`,
    title,
    type,
    url: `${ORIGIN}${path}`,
  };

  return html.replace(/\{\{page\.(\w+)\}\}/g, (match, key: string) => {
    return escapeHtml(values[key] ?? match);
  });
};

export { head };
