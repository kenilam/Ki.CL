import React from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { Layout, Markdown, Text } from 'design/components';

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

const Why: React.FunctionComponent = () => {
  // The canvas line names Kinetic Light, nested from its own words.
  const { t } = useTranslation(['spatial-css', 'kinetic-light']);
  const ref = useSection<HTMLElement>('why');

  return (
    <Layout autoFlow='row' gap='normal'>
      <section
        className={classNames(
          'kicl-max-inline-size-columns-6',
          'kicl-padding-block-wider'
        )}
        ref={ref}
      >
        <Term id='why' />
        <Title id='why' />
        <Slot look={LOOKS.why} />
        <Text className='kicl-scroll-reveal' is='p'>
          <Markdown>{t('article.why.rule')}</Markdown>
        </Text>
        <Text className='kicl-scroll-reveal' is='p'>
          <Markdown>{t('article.why.canvas')}</Markdown>
        </Text>
        <Text className='kicl-scroll-reveal' is='p'>
          <Markdown>{t('article.why.fair')}</Markdown>
        </Text>
        <Text className='kicl-scroll-reveal' is='p'>
          <Markdown>{t('article.why.flat')}</Markdown>
        </Text>
        <Text className='kicl-scroll-reveal' is='p'>
          <Markdown>{t('article.why.depth')}</Markdown>
        </Text>
      </section>
    </Layout>
  );
};

export { Why };
