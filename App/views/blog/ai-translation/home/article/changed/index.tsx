import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/ai-translation/home/article/context';
import { Changes } from './changes';

const Changed: React.FunctionComponent = () => {
  const { t } = useTranslation('ai-translation');

  return (
    <Section id='changed'>
      <Paragraph>{t('article.changed.once')}</Paragraph>
      <Changes />
      <Paragraph>{t('article.changed.senses')}</Paragraph>
      <Paragraph>{t('article.changed.missed')}</Paragraph>
      <Paragraph>{t('article.changed.tuned')}</Paragraph>
      <Paragraph>{t('article.changed.whole')}</Paragraph>
    </Section>
  );
};

export { Changed };
