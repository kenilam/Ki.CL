import React from 'react';

// Routes
import { Link } from 'design/router';

// Components
import { Badge, ListItem } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Views
import { Highlight } from '@/views/blog/context';

// Constants
import type { Tag as Data } from '@/views/blog/constants';
import { PAGES } from '@/views/routes';

type Props = { tag: Data };

// The router's own `Link`: a `HyperLink` to a filtered list would be marked as the current page on the blog page.
const Tag: React.FunctionComponent<Props> = ({ tag }) => {
  const { t } = useTranslation('blog');

  return (
    <ListItem>
      <Link to={{ pathname: PAGES.blog, search: `?tag=${tag}` }}>
        <Badge size='small' variant='ghost'>
          <Highlight>{t('tag', { context: tag })}</Highlight>
        </Badge>
      </Link>
    </ListItem>
  );
};

export { Tag };
