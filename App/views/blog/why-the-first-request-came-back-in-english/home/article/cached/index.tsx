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

const Cached: React.FunctionComponent = () => {
  const { t } = useTranslation('first-request');

  return (
    <Section id='cached'>
      <Paragraph>{t('article.cached.html')}</Paragraph>
      <Paragraph>{t('article.cached.markdown')}</Paragraph>
      <CodeBlock className='kicl-scroll-reveal' language='text'>
        {snippets.HEADERS}
      </CodeBlock>
      <Paragraph>{t('article.cached.vary')}</Paragraph>
    </Section>
  );
};

export { Cached };
