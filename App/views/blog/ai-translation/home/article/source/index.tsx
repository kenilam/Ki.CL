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

const Source: React.FunctionComponent = () => {
  const { t } = useTranslation('ai-translation');

  return (
    <Section id='source'>
      <Paragraph>{t('article.source.write')}</Paragraph>
      <Paragraph>{t('article.source.work')}</Paragraph>
      <Paragraph>{t('article.source.repositories')}</Paragraph>
      <Paragraph>{t('article.source.service')}</Paragraph>
      <CodeBlock className='kicl-scroll-reveal' language='javascript'>
        {snippets.ROW}
      </CodeBlock>
      <Paragraph>{t('article.source.current')}</Paragraph>
      <Paragraph>{t('article.source.corrections')}</Paragraph>
    </Section>
  );
};

export { Source };
