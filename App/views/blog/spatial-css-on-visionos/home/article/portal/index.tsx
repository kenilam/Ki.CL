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

const Portal: React.FunctionComponent = () => {
  const { t } = useTranslation('spatial-css');
  const ref = useSection<HTMLElement>('portal');

  return (
    <Layout autoFlow='row' gap='normal'>
      <section
        className={classNames(
          'kicl-max-inline-size-columns-6',
          'kicl-padding-block-wider'
        )}
        ref={ref}
      >
        <Term id='portal' />
        <Title id='portal' />
        <Slot look={LOOKS.portal} />
        <Text className='kicl-scroll-reveal' is='p'>
          <Markdown>{t('article.portal.property')}</Markdown>
        </Text>
        <CodeBlock className='kicl-scroll-reveal' language='markup'>
          {SOURCE}
        </CodeBlock>
        <Text className='kicl-scroll-reveal' is='p'>
          <Markdown>{t('article.portal.transform')}</Markdown>
        </Text>
        <Text className='kicl-scroll-reveal' is='p'>
          <Markdown>{t('article.portal.perspective')}</Markdown>
        </Text>
      </section>
    </Layout>
  );
};

export { Portal };
