import React from 'react';

// Components
import { CodeBlock } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/real-words-in-a-webgl-canvas/home/article/context';

// Constants
import * as snippets from './snippets';

const Canvas: React.FunctionComponent = () => {
  const { t } = useTranslation('webgl-words');

  return (
    <Section id='canvas'>
      <Paragraph>{t('article.canvas.proposal')}</Paragraph>
      <CodeBlock className='kicl-scroll-reveal' language='markup'>
        {snippets.MARKUP}
      </CodeBlock>
      <Paragraph>{t('article.canvas.layout')}</Paragraph>
      <Paragraph>{t('article.canvas.paint')}</Paragraph>
      <CodeBlock className='kicl-scroll-reveal' language='javascript'>
        {snippets.PAINT}
      </CodeBlock>
      <Paragraph>{t('article.canvas.geometry')}</Paragraph>
    </Section>
  );
};

export { Canvas };
