import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/react-icons-as-css-variables/home/article/context';

const Nowhere: React.FunctionComponent = () => {
  const { t } = useTranslation('icon-variables');

  return (
    <Section id='nowhere'>
      <Paragraph>{t('article.nowhere.component')}</Paragraph>
      <Paragraph>{t('article.nowhere.before')}</Paragraph>
      <Paragraph>{t('article.nowhere.instead')}</Paragraph>
    </Section>
  );
};

export { Nowhere };
