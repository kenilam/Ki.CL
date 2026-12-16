import React from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { CodeBlock } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
  Snippets,
} from '@/views/blog/css-anchor-positioning/home/article/context';

const Supports: React.FunctionComponent = () => {
  const { t } = useTranslation('anchor-positioning');

  return (
    <Section id='supports'>
      <Paragraph>{t('article.supports.fallback')}</Paragraph>
      <CodeBlock
        className={classNames(
          'kicl-max-inline-size-columns-6',
          'kicl-scroll-reveal'
        )}
        language='css'
      >
        {Snippets.SUPPORTS}
      </CodeBlock>
      <Paragraph>{t('article.supports.site')}</Paragraph>
    </Section>
  );
};

export { Supports };
