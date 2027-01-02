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

const Wait: React.FunctionComponent = () => {
  const { t } = useTranslation('empty-cache');

  return (
    <Section id='wait'>
      <Paragraph>{t('article.wait.missing')}</Paragraph>
      <CodeBlock className='kicl-scroll-reveal' language='javascript'>
        {snippets.WAIT}
      </CodeBlock>
      <Paragraph>{t('article.wait.load')}</Paragraph>
      <Paragraph>{t('article.wait.measured')}</Paragraph>
      <Paragraph>{t('article.wait.together')}</Paragraph>
    </Section>
  );
};

export { Wait };
