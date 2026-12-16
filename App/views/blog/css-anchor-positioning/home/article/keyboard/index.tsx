import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/css-anchor-positioning/home/article/context';

const Keyboard: React.FunctionComponent = () => {
  const { t } = useTranslation('anchor-positioning');

  return (
    <Section id='keyboard'>
      <Paragraph>{t('article.keyboard.order')}</Paragraph>
    </Section>
  );
};

export { Keyboard };
