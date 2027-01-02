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

const Failed: React.FunctionComponent = () => {
  const { t } = useTranslation('empty-cache');

  return (
    <Section id='failed'>
      <Paragraph>{t('article.failed.down')}</Paragraph>
      <CodeBlock className='kicl-scroll-reveal' language='javascript'>
        {snippets.SAVED}
      </CodeBlock>
      <Paragraph>{t('article.failed.mine')}</Paragraph>
      <Paragraph>{t('article.failed.separate')}</Paragraph>
      <CodeBlock className='kicl-scroll-reveal' language='javascript'>
        {snippets.FAILED}
      </CodeBlock>
      <Paragraph>{t('article.failed.retry')}</Paragraph>
    </Section>
  );
};

export { Failed };
