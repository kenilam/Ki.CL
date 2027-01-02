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

const Unanswered: React.FunctionComponent = () => {
  const { t } = useTranslation('first-request');

  return (
    <Section id='unanswered'>
      <Paragraph>{t('article.unanswered.english')}</Paragraph>
      <CodeBlock className='kicl-scroll-reveal' language='javascript'>
        {snippets.ASSUMED}
      </CodeBlock>
      <Paragraph>{t('article.unanswered.mistaken')}</Paragraph>
      <Paragraph>{t('article.unanswered.checked')}</Paragraph>
      <Paragraph>{t('article.unanswered.separate')}</Paragraph>
      <CodeBlock className='kicl-scroll-reveal' language='javascript'>
        {snippets.UNANSWERED}
      </CodeBlock>
      <Paragraph>{t('article.unanswered.again')}</Paragraph>
    </Section>
  );
};

export { Unanswered };
