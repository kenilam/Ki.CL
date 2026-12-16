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

const Model: React.FunctionComponent = () => {
  const { t } = useTranslation('spatial-css');
  const ref = useSection<HTMLElement>('model');

  return (
    <Layout autoFlow='row' gap='normal'>
      <section
        className={classNames(
          'kicl-max-inline-size-columns-6',
          'kicl-padding-block-wider'
        )}
        ref={ref}
      >
        <Term id='model' />
        <Title id='model' />
        <Slot look={LOOKS.model} />
        <Text className='kicl-scroll-reveal' is='p'>
          <Markdown>{t('article.model.element')}</Markdown>
        </Text>
        <Text className='kicl-scroll-reveal' is='p'>
          <Markdown>{t('article.model.behind')}</Markdown>
        </Text>
        <CodeBlock className='kicl-scroll-reveal' language='markup'>
          {SOURCE}
        </CodeBlock>
        <Text className='kicl-scroll-reveal' is='p'>
          <Markdown>{t('article.model.attributes')}</Markdown>
        </Text>
        <Text className='kicl-scroll-reveal' is='p'>
          <Markdown>{t('article.model.alone')}</Markdown>
        </Text>
      </section>
    </Layout>
  );
};

export { Model };
