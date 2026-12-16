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

const Fallback: React.FunctionComponent = () => {
  const { t } = useTranslation('anchor-positioning');

  return (
    <Section id='fallback'>
      <Pair>
        <Concept
          code={Snippets.POSITION_TRY}
          name='@position-try'
          syntax='@position-try <dashed-ident> { … }'
        >
          {t('article.fallback.rule')}
        </Concept>
        <Concept
          code={Snippets.FALLBACKS}
          name='position-try-fallbacks'
          syntax='position-try-fallbacks: none | [<dashed-ident> || <try-tactic>]#'
        >
          {t('article.fallback.order')}
        </Concept>
      </Pair>
      <Demo />
      <Paragraph>{t('article.fallback.remembered')}</Paragraph>
      <Paragraph>{t('article.fallback.back_up')}</Paragraph>
      <Paragraph>{t('article.fallback.site')}</Paragraph>
    </Section>
  );
};

export { Fallback };
