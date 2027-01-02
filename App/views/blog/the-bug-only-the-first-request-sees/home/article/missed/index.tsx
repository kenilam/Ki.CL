import React from 'react';

// Components
import { CodeBlock } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/the-bug-only-the-first-request-sees/home/article/context';

// Constants
import * as snippets from './snippets';

const Missed: React.FunctionComponent = () => {
  const { t } = useTranslation('first-request');

  return (
    <Section id='missed'>
      <Paragraph>{t('article.missed.again')}</Paragraph>
      <CodeBlock className='kicl-scroll-reveal' language='javascript'>
        {snippets.SAVED}
      </CodeBlock>
      <Paragraph>{t('article.missed.mine')}</Paragraph>
      <Paragraph>{t('article.missed.separate')}</Paragraph>
      <CodeBlock className='kicl-scroll-reveal' language='javascript'>
        {snippets.MISSED}
      </CodeBlock>
      <Paragraph>{t('article.missed.later')}</Paragraph>
    </Section>
  );
};

export { Missed };
