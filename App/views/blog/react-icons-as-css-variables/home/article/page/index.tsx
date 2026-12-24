import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/react-icons-as-css-variables/home/article/context';

const Page: React.FunctionComponent = () => {
  const { t } = useTranslation('icon-variables');

  return (
    <Section id='page'>
      <Paragraph>{t('article.page.first')}</Paragraph>
      <Paragraph>{t('article.page.hidden')}</Paragraph>
      <Paragraph>{t('article.page.effect')}</Paragraph>
      <Paragraph>{t('article.page.cleanup')}</Paragraph>
      <Paragraph>{t('article.page.portal')}</Paragraph>
    </Section>
  );
};

export { Page };
