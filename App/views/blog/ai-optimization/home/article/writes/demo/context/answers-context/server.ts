// Constants
import { TO } from '@/views/blog/ai-optimization/constants';
import { FIRST_PAINT_WORDS } from '@/session/constants';

const TWIN = `${TO}.md`;

/** Asks for this page and its Markdown twin, and keeps the words each answer holds. */
const read = async () => {
  const [page, twin] = await Promise.all([
    fetch(TO, { headers: { Accept: 'text/html' } }),
    fetch(TWIN),
  ]);
  const words = new DOMParser()
    .parseFromString(await page.text(), 'text/html')
    .querySelector(`.${FIRST_PAINT_WORDS}`);

  return {
    html: {
      address: TO,
      body: words?.outerHTML.replaceAll('><', '>\n<') ?? '',
      status: page.status,
    },
    markdown: {
      address: TWIN,
      body: twin.ok ? await twin.text() : '',
      status: twin.status,
    },
  };
};

export { read };
