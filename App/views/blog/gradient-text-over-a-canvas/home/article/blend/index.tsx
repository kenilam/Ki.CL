import React from 'react';

// Components
import { CodeBlock } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/gradient-text-over-a-canvas/home/article/context';
import { Demo } from './demo';

// Constants
import * as snippets from './snippets';

const Blend: React.FunctionComponent = () => {
  const { t } = useTranslation('gradient-text');

  return (
    <Section id='blend'>
      <Paragraph>{t('article.blend.page')}</Paragraph>
      <CodeBlock className='kicl-scroll-reveal' language='css'>
        {snippets.PAGE}
      </CodeBlock>
      <Paragraph>{t('article.blend.lighten')}</Paragraph>
      <Paragraph>{t('article.blend.try')}</Paragraph>
      <Demo />
    </Section>
  );
};

export { Blend };
