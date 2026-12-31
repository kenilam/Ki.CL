import React from 'react';

// Components
import { CodeBlock } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/let-the-browser-run-your-search-form/home/article/context';

// Constants
import * as snippets from './snippets';

const Read: React.FunctionComponent = () => {
  const { t } = useTranslation('search-form');

  return (
    <Section id='read'>
      <Paragraph>{t('article.read.data')}</Paragraph>
      <CodeBlock className='kicl-scroll-reveal' language='tsx'>
        {snippets.TO_SEARCH}
      </CodeBlock>
      <Paragraph>{t('article.read.repeat')}</Paragraph>
    </Section>
  );
};

export { Read };
