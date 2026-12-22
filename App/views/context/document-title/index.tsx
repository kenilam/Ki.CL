import React, { useLayoutEffect } from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

type Props = {
  /** The page's own title, without the site's name. */
  children: string;
};

/**
 * Writes the tab's title for the page it is on, in the shape the server wrote it. It is never cleared, so the last
 * page's title stays until the next page writes its own. A rendered `<title>` would leave with its page and bring
 * back the title of the address that was loaded first.
 */
const DocumentTitle: React.FunctionComponent<Props> = ({ children }) => {
  const { t } = useTranslation();
  const title = t('document_title', { context: 'page', title: children });

  useLayoutEffect(() => {
    document.title = title;
  }, [title]);

  return null;
};

export { DocumentTitle };
