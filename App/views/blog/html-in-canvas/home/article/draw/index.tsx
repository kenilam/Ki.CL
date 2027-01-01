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

const Draw: React.FunctionComponent = () => {
  const { t } = useTranslation('html-in-canvas');

  return (
    <Section id='draw'>
      <Paragraph>{t('article.draw.markup')}</Paragraph>
      <CodeBlock className='kicl-scroll-reveal' language='markup'>
        {snippets.MARKUP}
      </CodeBlock>
      <Paragraph>{t('article.draw.nothing')}</Paragraph>
      <Paragraph>{t('article.draw.paint')}</Paragraph>
      <CodeBlock className='kicl-scroll-reveal' language='javascript'>
        {snippets.PAINT}
      </CodeBlock>
      <Paragraph>{t('article.draw.change')}</Paragraph>
    </Section>
  );
};

export { Draw };
