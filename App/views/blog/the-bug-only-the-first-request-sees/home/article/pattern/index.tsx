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

const Pattern: React.FunctionComponent = () => {
  const { t } = useTranslation('first-request');

  return (
    <Section id='pattern'>
      <Paragraph>{t('article.pattern.memory')}</Paragraph>
      <CodeBlock className='kicl-scroll-reveal' language='javascript'>
        {snippets.GET}
      </CodeBlock>
      <Paragraph>{t('article.pattern.stale')}</Paragraph>
    </Section>
  );
};

export { Pattern };
