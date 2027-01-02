import React from 'react';

// Components
import { CodeBlock } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/stale-while-revalidate-with-an-empty-cache/home/article/context';

// Constants
import * as snippets from './snippets';

const Headers: React.FunctionComponent = () => {
  const { t } = useTranslation('empty-cache');

  return (
    <Section id='headers'>
      <Paragraph>{t('article.headers.same')}</Paragraph>
      <CodeBlock className='kicl-scroll-reveal' language='text'>
        {snippets.HEADERS}
      </CodeBlock>
      <Paragraph>{t('article.headers.vary')}</Paragraph>
      <Paragraph>{t('article.headers.store')}</Paragraph>
    </Section>
  );
};

export { Headers };
