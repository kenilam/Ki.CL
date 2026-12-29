import React from 'react';

import * as Tb from 'react-icons/tb';

// Components
import { HyperLink } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';
import { useBlogLink } from '@/views/use-blog-link';

const Blog: React.FunctionComponent = () => {
  const { t } = useTranslation();
  const to = useBlogLink();

  return (
    <HyperLink
      aria-label={t('blog')}
      block
      data-track='Header blog'
      lookLikeButton
      size='small'
      to={to}
      variant='tertiary'
    >
      <Tb.TbNotebook />
    </HyperLink>
  );
};

export { Blog };
