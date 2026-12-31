import React from 'react';

// Components
import { BackLink } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';
import { useBlogLink } from '@/views/use-blog-link';

const Back: React.FunctionComponent = () => {
  const { t } = useTranslation();
  const to = useBlogLink();

  return <BackLink label={t('blog')} to={to} />;
};

export { Back };
