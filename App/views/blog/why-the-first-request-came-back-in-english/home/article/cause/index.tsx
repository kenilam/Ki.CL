import React from 'react';

// Components
import { CodeBlock } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/why-the-first-request-came-back-in-english/home/article/context';

// Constants
import * as snippets from './snippets';

const Cause: React.FunctionComponent = () => {
  const { t } = useTranslation('first-request');

  return (
    <Section id='cause'>
      <Paragraph>{t('article.cause.memory')}</Paragraph>
      <CodeBlock className='kicl-scroll-reveal' language='javascript'>
        {snippets.WORD}
      </CodeBlock>
      <Paragraph>{t('article.cause.stale')}</Paragraph>
      <Paragraph>{t('article.cause.instances')}</Paragraph>
    </Section>
  );
};

export { Cause };
