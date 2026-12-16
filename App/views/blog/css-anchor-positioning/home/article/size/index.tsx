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

const Size: React.FunctionComponent = () => {
  const { t } = useTranslation('anchor-positioning');

  return (
    <Section id='size'>
      <Paragraph>{t('article.size.list')}</Paragraph>
      <Pair>
        <Concept
          code={Snippets.ANCHOR_SIZE}
          name='anchor-size()'
          syntax='anchor-size(<anchor-name>? <size>, <fallback>?)'
        >
          {t('article.size.anchor_size')}
        </Concept>
      </Pair>
      <Demo />
      <Paragraph>{t('article.size.match')}</Paragraph>
      <Paragraph>{t('article.size.site')}</Paragraph>
    </Section>
  );
};

export { Size };
