import React from 'react';

// Components
import { CodeBlock } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/gradient-text-over-a-canvas/home/article/context';

// Constants
import * as snippets from './snippets';

const Wrapper: React.FunctionComponent = () => {
  const { t } = useTranslation('gradient-text');

  return (
    <Section id='wrapper'>
      <Paragraph>{t('article.wrapper.nothing')}</Paragraph>
      <CodeBlock className='kicl-scroll-reveal' language='css'>
        {snippets.WRAPPER}
      </CodeBlock>
      <Paragraph>{t('article.wrapper.has')}</Paragraph>
      <Paragraph>{t('article.wrapper.other')}</Paragraph>
    </Section>
  );
};

export { Wrapper };
