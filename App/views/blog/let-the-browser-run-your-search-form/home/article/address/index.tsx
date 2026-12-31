import React from 'react';

// Components
import { CodeBlock } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/let-the-browser-run-your-search-form/home/article/context';

// Constants
import * as snippets from './snippets';

const Address: React.FunctionComponent = () => {
  const { t } = useTranslation('search-form');

  return (
    <Section id='address'>
      <Paragraph>{t('article.address.defaults')}</Paragraph>
      <CodeBlock className='kicl-scroll-reveal' language='tsx'>
        {snippets.FORM}
      </CodeBlock>
      <Paragraph>{t('article.address.back')}</Paragraph>
      <Paragraph>{t('article.address.typing')}</Paragraph>
      <Paragraph>{t('article.address.checked')}</Paragraph>
    </Section>
  );
};

export { Address };
