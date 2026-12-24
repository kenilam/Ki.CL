import React from 'react';

// Components
import { CodeBlock } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/ai-translation/home/article/context';

// Constants
import * as snippets from './snippets';

const Backend: React.FunctionComponent = () => {
  const { t } = useTranslation('ai-translation');

  return (
    <Section id='backend'>
      <Paragraph>{t('article.backend.memory')}</Paragraph>
      <Paragraph>{t('article.backend.complete')}</Paragraph>
      <Paragraph>{t('article.backend.live')}</Paragraph>
      <Paragraph>{t('article.backend.errors')}</Paragraph>
      <CodeBlock className='kicl-scroll-reveal' language='tsx'>
        {snippets.REFUSAL}
      </CodeBlock>
      <Paragraph>{t('article.backend.asks')}</Paragraph>
    </Section>
  );
};

export { Backend };
