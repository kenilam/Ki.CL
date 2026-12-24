import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/react-icons-as-css-variables/home/article/context';

const Lost: React.FunctionComponent = () => {
  const { t } = useTranslation('icon-variables');

  return (
    <Section id='lost'>
      <Paragraph>{t('article.lost.empty')}</Paragraph>
      <Paragraph>{t('article.lost.watch')}</Paragraph>
      <Paragraph>{t('article.lost.restart')}</Paragraph>
    </Section>
  );
};

export { Lost };
