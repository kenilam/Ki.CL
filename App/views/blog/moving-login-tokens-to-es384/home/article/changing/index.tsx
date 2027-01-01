import React from 'react';

// Components
import { CodeBlock } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/moving-login-tokens-to-es384/home/article/context';

// Constants
import * as snippets from './snippets';

const Changing: React.FunctionComponent = () => {
  const { t } = useTranslation('login-tokens');

  return (
    <Section id='changing'>
      <Paragraph>{t('article.changing.key')}</Paragraph>
      <CodeBlock className='kicl-scroll-reveal' language='javascript'>
        {snippets.KEY}
      </CodeBlock>
      <Paragraph>{t('article.changing.checks')}</Paragraph>
      <CodeBlock className='kicl-scroll-reveal' language='javascript'>
        {snippets.VERIFY}
      </CodeBlock>
      <Paragraph>{t('article.changing.setting')}</Paragraph>
      <Paragraph>{t('article.changing.repeated')}</Paragraph>
    </Section>
  );
};

export { Changing };
