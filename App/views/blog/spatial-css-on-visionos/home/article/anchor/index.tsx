import React from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { CodeBlock, Layout, Markdown, Text } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';
import { useSection } from '@/views/blog/spatial-css-on-visionos/home/use-section';

// Partials
import { Slot } from '@/views/blog/context';
import { LOOKS } from '@/views/blog/spatial-css-on-visionos/home/context';
import {
  Term,
  Title,
} from '@/views/blog/spatial-css-on-visionos/home/article/context';

// Constants
import { SOURCE } from './constants';

const Anchor: React.FunctionComponent = () => {
  const { t } = useTranslation('spatial-css');
  const ref = useSection<HTMLElement>('anchor');

  return (
    <Layout autoFlow='row' gap='normal'>
      <section
        className={classNames(
          'kicl-max-inline-size-columns-6',
          'kicl-padding-block-wider'
        )}
        ref={ref}
      >
        <Term id='anchor' />
        <Title id='anchor' />
        <Slot look={LOOKS.anchor} />
        <Text className='kicl-scroll-reveal' is='p'>
          <Markdown>{t('article.anchor.nesting')}</Markdown>
        </Text>
        <CodeBlock className='kicl-scroll-reveal' language='css'>
          {SOURCE}
        </CodeBlock>
        <Text className='kicl-scroll-reveal' is='p'>
          <Markdown>{t('article.anchor.point')}</Markdown>
        </Text>
        <Text className='kicl-scroll-reveal' is='p'>
          <Markdown>{t('article.anchor.context')}</Markdown>
        </Text>
      </section>
    </Layout>
  );
};

export { Anchor };
