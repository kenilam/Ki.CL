import React from 'react';

// Components
import { CodeBlock } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/react-icons-as-css-variables/home/article/context';
import { Demo } from './demo';

// Constants
import * as snippets from './snippets';

const Mask: React.FunctionComponent = () => {
  const { t } = useTranslation('icon-variables');

  return (
    <Section id='mask'>
      <Paragraph>{t('article.mask.stencil')}</Paragraph>
      <CodeBlock className='kicl-scroll-reveal' language='css'>
        {snippets.MASK}
      </CodeBlock>
      <Paragraph>{t('article.mask.color')}</Paragraph>
      <Demo />
      <Paragraph>{t('article.mask.variable')}</Paragraph>
    </Section>
  );
};

export { Mask };
