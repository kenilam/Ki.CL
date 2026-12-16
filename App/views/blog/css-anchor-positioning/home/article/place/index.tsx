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

const Place: React.FunctionComponent = () => {
  const { t } = useTranslation('anchor-positioning');

  return (
    <Section id='place'>
      <Pair>
        <Concept
          code={Snippets.POSITION_AREA}
          name='position-area'
          syntax='position-area: <block> <inline>'
        >
          {t('article.place.area')}
        </Concept>
        <Concept
          code={Snippets.ANCHOR}
          name='anchor()'
          syntax='anchor(<anchor-name>? <side>, <fallback>?)'
        >
          {t('article.place.edges')}
        </Concept>
      </Pair>
      <Demo />
      <Paragraph>{t('article.place.narrow')}</Paragraph>
      <Paragraph>{t('article.place.site')}</Paragraph>
    </Section>
  );
};

export { Place };
