import React from 'react';

// Components
import { CodeBlock } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/analytics-in-bigquery/home/article/context';

// Constants
import * as snippets from './snippets';

const Pipeline: React.FunctionComponent = () => {
  const { t } = useTranslation('analytics');

  return (
    <Section id='pipeline'>
      <Paragraph>{t('article.pipeline.wanted')}</Paragraph>
      <Paragraph>{t('article.pipeline.browser')}</Paragraph>
      <Paragraph>{t('article.pipeline.server')}</Paragraph>
      <CodeBlock className='kicl-scroll-reveal' language='javascript'>
        {snippets.LINE}
      </CodeBlock>
      <Paragraph>{t('article.pipeline.sink')}</Paragraph>
      <CodeBlock className='kicl-scroll-reveal' language='text'>
        {snippets.SINK}
      </CodeBlock>
    </Section>
  );
};

export { Pipeline };
