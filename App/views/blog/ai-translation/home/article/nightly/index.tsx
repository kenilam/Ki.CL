import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/ai-translation/home/article/context';

const Nightly: React.FunctionComponent = () => {
  const { t } = useTranslation('ai-translation');

  return (
    <Section id='nightly'>
      <Paragraph>{t('article.nightly.deploy')}</Paragraph>
      <Paragraph>{t('article.nightly.example')}</Paragraph>
    </Section>
  );
};

export { Nightly };
