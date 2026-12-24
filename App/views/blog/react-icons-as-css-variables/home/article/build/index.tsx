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

// Constants
import * as snippets from './snippets';

const Build: React.FunctionComponent = () => {
  const { t } = useTranslation('icon-variables');

  return (
    <Section id='build'>
      <Paragraph>{t('article.build.asked')}</Paragraph>
      <Paragraph>{t('article.build.same')}</Paragraph>
      <Paragraph>{t('article.build.markup')}</Paragraph>
      <CodeBlock className='kicl-scroll-reveal' language='tsx'>
        {snippets.ICONS}
      </CodeBlock>
      <Paragraph>{t('article.build.plugin')}</Paragraph>
      <CodeBlock className='kicl-scroll-reveal' language='tsx'>
        {snippets.PLUGIN}
      </CodeBlock>
      <Paragraph>{t('article.build.virtual')}</Paragraph>
      <Paragraph>{t('article.build.output')}</Paragraph>
      <CodeBlock className='kicl-scroll-reveal' language='css'>
        {snippets.OUTPUT}
      </CodeBlock>
      <Paragraph>{t('article.build.import')}</Paragraph>
      <CodeBlock className='kicl-scroll-reveal' language='tsx'>
        {snippets.IMPORT}
      </CodeBlock>
      <Paragraph>{t('article.build.gone')}</Paragraph>
    </Section>
  );
};

export { Build };
