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
import { Source } from './source';

// Constants
import * as snippets from './snippets';

const Shared: React.FunctionComponent = () => {
  const { t } = useTranslation('login-tokens');

  return (
    <Section id='shared'>
      <Paragraph>{t('article.shared.secret')}</Paragraph>
      <Paragraph>{t('article.shared.published')}</Paragraph>
      <CodeBlock className='kicl-scroll-reveal' language='javascript'>
        {snippets.PUBLISHED}
      </CodeBlock>
      <Paragraph>{t('article.shared.matches')}</Paragraph>
      <CodeBlock className='kicl-scroll-reveal' language='javascript'>
        {snippets.VERIFY}
      </CodeBlock>
      <Source />
      <Paragraph>{t('article.shared.refused')}</Paragraph>
      <Paragraph>{t('article.shared.switched')}</Paragraph>
      <Paragraph>{t('article.shared.depends')}</Paragraph>
    </Section>
  );
};

export { Shared };
