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

const Clip: React.FunctionComponent = () => {
  const { t } = useTranslation('gradient-text');

  return (
    <Section id='clip'>
      <Paragraph>{t('article.clip.usual')}</Paragraph>
      <CodeBlock className='kicl-scroll-reveal' language='css'>
        {snippets.CLIP}
      </CodeBlock>
      <Paragraph>{t('article.clip.image')}</Paragraph>
      <Paragraph>{t('article.clip.svg')}</Paragraph>
    </Section>
  );
};

export { Clip };
