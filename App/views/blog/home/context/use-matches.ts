// Hooks
import { useTranslation } from 'design/hooks';
import { useFilter } from '@/views/blog/context';

// Constants
import ENGLISH from '@/locales/en-US/blog.json';
import { POSTS } from '@/views/routes';

/** The posts with any of the chosen tags that hold every word typed, in the page's language or in English. */
const useMatches = () => {
  const { t } = useTranslation('blog');
  const { q, tags: chosen } = useFilter();
  const words = q.toLowerCase().split(/\s+/);

  return POSTS.filter(({ context, tags }) => {
    const tagged = chosen.some((tag) => {
      return tags.includes(tag);
    });

    if (chosen.length && !tagged) {
      return false;
    }

    const translated = [
      t('title', { context }),
      t('description', { context }),
      ...tags.map((each) => {
        return t('tag', { context: each });
      }),
    ];
    const english = [
      ENGLISH[`title_${context}`],
      ENGLISH[`description_${context}`],
      ...tags.map((each) => {
        return ENGLISH[`tag_${each}`];
      }),
    ];

    return [translated, english].some((lines) => {
      const text = lines.join(' ').toLowerCase();

      return words.every((word) => {
        return text.includes(word);
      });
    });
  });
};

export { useMatches };
