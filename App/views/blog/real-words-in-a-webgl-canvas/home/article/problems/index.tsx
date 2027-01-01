import React from 'react';

// Components
import { CodeBlock } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/real-words-in-a-webgl-canvas/home/article/context';

// Constants
import * as snippets from './snippets';

const Problems: React.FunctionComponent = () => {
  const { t } = useTranslation('webgl-words');

  return (
    <Section id='problems'>
      <Paragraph>{t('article.problems.edges')}</Paragraph>
      <CodeBlock className='kicl-scroll-reveal' language='javascript'>
        {snippets.PREMULTIPLY}
      </CodeBlock>
      <Paragraph>{t('article.problems.tiny')}</Paragraph>
      <Paragraph>{t('article.problems.late')}</Paragraph>
    </Section>
  );
};

export { Problems };
