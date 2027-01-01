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

const Checked: React.FunctionComponent = () => {
  const { t } = useTranslation('login-tokens');

  return (
    <Section id='checked'>
      <Paragraph>{t('article.checked.deadline')}</Paragraph>
      <Paragraph>{t('article.checked.look')}</Paragraph>
      <CodeBlock className='kicl-scroll-reveal' language='text'>
        {snippets.CHECK}
      </CodeBlock>
      <Paragraph>{t('article.checked.safe')}</Paragraph>
    </Section>
  );
};

export { Checked };
