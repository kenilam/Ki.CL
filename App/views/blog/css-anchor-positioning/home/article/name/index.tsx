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

const Name: React.FunctionComponent = () => {
  const { t } = useTranslation('anchor-positioning');

  return (
    <Section id='name'>
      <Pair>
        <Concept
          code={Snippets.ANCHOR_NAME}
          name='anchor-name'
          syntax='anchor-name: none | <dashed-ident>#'
        >
          {t('article.name.anchor_name')}
        </Concept>
        <Concept
          code={Snippets.POSITION_ANCHOR}
          name='position-anchor'
          syntax='position-anchor: auto | <anchor-name>'
        >
          {t('article.name.position_anchor')}
        </Concept>
      </Pair>
      <Paragraph>{t('article.name.last')}</Paragraph>
    </Section>
  );
};

export { Name };
