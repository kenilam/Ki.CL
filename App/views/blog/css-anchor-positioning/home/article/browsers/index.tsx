import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/css-anchor-positioning/home/article/context';

const Browsers: React.FunctionComponent = () => {
  const { t } = useTranslation('anchor-positioning');

  return (
    <Section id='browsers'>
      <Paragraph>{t('article.browsers.versions')}</Paragraph>
    </Section>
  );
};

export { Browsers };
