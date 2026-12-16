import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Concept,
  Pair,
  Paragraph,
  Section,
  Snippets,
} from '@/views/blog/css-anchor-positioning/home/article/context';
import { Demo } from './demo';

const Beyond: React.FunctionComponent = () => {
  const { t } = useTranslation('anchor-positioning');

  return (
    <Section id='beyond'>
      <Paragraph>{t('article.beyond.thumb')}</Paragraph>
      <Paragraph>{t('article.beyond.has')}</Paragraph>
      <Pair>
        <Concept
          code={Snippets.THUMB}
          name='anchor-scope'
          syntax='anchor-scope: none | all | <dashed-ident>#'
        >
          {t('article.beyond.scope')}
        </Concept>
      </Pair>
      <Demo />
    </Section>
  );
};

export { Beyond };
