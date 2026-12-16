import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/css-anchor-positioning/home/article/context';

const Anchors: React.FunctionComponent = () => {
  const { t } = useTranslation('anchor-positioning');

  return (
    <Section id='anchors'>
      <Paragraph>{t('article.anchors.ignored')}</Paragraph>
      <Paragraph>{t('article.anchors.rule')}</Paragraph>
    </Section>
  );
};

export { Anchors };
