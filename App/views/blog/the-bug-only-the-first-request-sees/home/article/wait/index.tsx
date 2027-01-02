import React from 'react';

// Components
import { CodeBlock } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/the-bug-only-the-first-request-sees/home/article/context';

// Constants
import * as snippets from './snippets';

const Wait: React.FunctionComponent = () => {
  const { t } = useTranslation('first-request');

  return (
    <Section id='wait'>
      <Paragraph>{t('article.wait.only')}</Paragraph>
      <CodeBlock className='kicl-scroll-reveal' language='javascript'>
        {snippets.WAIT}
      </CodeBlock>
      <Paragraph>{t('article.wait.limit')}</Paragraph>
      <Paragraph>{t('article.wait.measured')}</Paragraph>
      <Paragraph>{t('article.wait.together')}</Paragraph>
    </Section>
  );
};

export { Wait };
