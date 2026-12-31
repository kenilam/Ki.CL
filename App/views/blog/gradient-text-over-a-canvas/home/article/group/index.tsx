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

const Group: React.FunctionComponent = () => {
  const { t } = useTranslation('gradient-text');

  return (
    <Section id='group'>
      <Paragraph>{t('article.group.box')}</Paragraph>
      <CodeBlock className='kicl-scroll-reveal' language='markup'>
        {snippets.GROUP}
      </CodeBlock>
      <Paragraph>{t('article.group.isolate')}</Paragraph>
    </Section>
  );
};

export { Group };
