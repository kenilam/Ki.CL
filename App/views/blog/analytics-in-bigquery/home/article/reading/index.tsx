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

const Reading: React.FunctionComponent = () => {
  const { t } = useTranslation('analytics');

  return (
    <Section id='reading'>
      <Paragraph>{t('article.reading.rows')}</Paragraph>
      <CodeBlock className='kicl-scroll-reveal' language='text'>
        {snippets.QUERY}
      </CodeBlock>
      <Paragraph>{t('article.reading.scan')}</Paragraph>
    </Section>
  );
};

export { Reading };
