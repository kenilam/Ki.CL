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

const Kept: React.FunctionComponent = () => {
  const { t } = useTranslation('first-request');

  return (
    <Section id='kept'>
      <Paragraph>{t('article.kept.longer')}</Paragraph>
      <Paragraph>{t('article.kept.markdown')}</Paragraph>
      <CodeBlock className='kicl-scroll-reveal' language='text'>
        {snippets.HEADERS}
      </CodeBlock>
      <Paragraph>{t('article.kept.vary')}</Paragraph>
      <Paragraph>{t('article.kept.store')}</Paragraph>
    </Section>
  );
};

export { Kept };
