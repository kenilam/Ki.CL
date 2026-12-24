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
import { Examples } from './examples';

// Constants
import * as snippets from './snippets';

const Browser: React.FunctionComponent = () => {
  const { t } = useTranslation('ai-translation');

  return (
    <Section id='browser'>
      <Paragraph>{t('article.browser.header')}</Paragraph>
      <CodeBlock className='kicl-scroll-reveal' language='text'>
        {snippets.HEADER}
      </CodeBlock>
      <Paragraph>{t('article.browser.address')}</Paragraph>
      <Paragraph>{t('article.browser.likely')}</Paragraph>
      <CodeBlock className='kicl-scroll-reveal' language='javascript'>
        {snippets.LOCALE}
      </CodeBlock>
      <Paragraph>{t('article.browser.matching')}</Paragraph>
      <Examples />
      <Paragraph>{t('article.browser.choice')}</Paragraph>
    </Section>
  );
};

export { Browser };
