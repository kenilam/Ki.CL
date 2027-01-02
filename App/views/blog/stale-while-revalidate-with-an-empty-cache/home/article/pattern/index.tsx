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

const Pattern: React.FunctionComponent = () => {
  const { t } = useTranslation('empty-cache');

  return (
    <Section id='pattern'>
      <Paragraph>{t('article.pattern.cache')}</Paragraph>
      <CodeBlock className='kicl-scroll-reveal' language='javascript'>
        {snippets.GET}
      </CodeBlock>
      <Paragraph>{t('article.pattern.fallback')}</Paragraph>
    </Section>
  );
};

export { Pattern };
