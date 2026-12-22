import { useEffect } from 'react';

// Constants
import { FIRST_PAINT_WORDS } from './constants';

/** Removes the words the server wrote into the shell, once the page that replaces them can draw. */
const useFirstPaint = (live: boolean) => {
  useEffect(() => {
    if (!live) {
      return;
    }

    document.querySelector(`.${FIRST_PAINT_WORDS}`)?.remove();
  }, [live]);
};

export { useFirstPaint };
