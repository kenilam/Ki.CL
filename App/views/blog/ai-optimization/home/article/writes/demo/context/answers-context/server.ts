// Constants
import { TO } from '@/views/blog/ai-optimization/constants';
import { FIRST_PAINT_WORDS } from '@/session/constants';

const TWIN = `${TO}.md`;

const count = (text: string) => {
  return text.split(/\s+/).filter(Boolean).length;
};

/** Asks for this page and its Markdown twin, and keeps the words each answer holds. */
const read = async () => {
  const [page, twin] = await Promise.all([
    fetch(TO, { headers: { Accept: 'text/html' } }),
    fetch(TWIN),
  ]);
  const words = new DOMParser()
    .parseFromString(await page.text(), 'text/html')
    .querySelector(`.${FIRST_PAINT_WORDS}`);
  const html = words?.outerHTML.replaceAll('><', '>\n<') ?? '';
  const markdown = twin.ok ? await twin.text() : '';

  return {
    html: {
      address: TO,
      body: html,
      status: page.status,
      words: count(html.replaceAll(/<[^>]+>/g, ' ')),
    },
    markdown: {
      address: TWIN,
      body: markdown,
      status: twin.status,
      words: count(markdown),
    },
  };
};

export { read };
