import React from 'react';

// Components
import { HyperLink } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';
import { useBlogLink } from '@/views/use-blog-link';

const Blog: React.FunctionComponent = () => {
  const { t } = useTranslation();
  const to = useBlogLink();

  return (
    <HyperLink className='kicl-font-size-medium' end={false} to={to} unstyled>
      {t('blog')}
    </HyperLink>
  );
};

export { Blog };
