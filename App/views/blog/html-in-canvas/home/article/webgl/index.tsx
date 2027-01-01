import React from 'react';

// Components
import { CodeBlock } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/html-in-canvas/home/article/context';

// Constants
import * as snippets from './snippets';

const WebGl: React.FunctionComponent = () => {
  const { t } = useTranslation('html-in-canvas');

  return (
    <Section id='webgl'>
      <Paragraph>{t('article.webgl.texture')}</Paragraph>
      <CodeBlock className='kicl-scroll-reveal' language='javascript'>
        {snippets.TEXTURE}
      </CodeBlock>
      <Paragraph>{t('article.webgl.place')}</Paragraph>
      <Paragraph>{t('article.webgl.edges')}</Paragraph>
      <CodeBlock className='kicl-scroll-reveal' language='javascript'>
        {snippets.PREMULTIPLY}
      </CodeBlock>
      <Paragraph>{t('article.webgl.ordinary')}</Paragraph>
      <Paragraph>{t('article.webgl.example')}</Paragraph>
    </Section>
  );
};

export { WebGl };
