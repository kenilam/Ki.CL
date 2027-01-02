import React from 'react';

import classNames from 'classnames';

import { Animated, Layout } from 'design/components';
import { useTranslation } from 'design/hooks';
import { Background } from 'design/widgets';

import { TITLE_ID } from '@/views/home/hero/constants';
import { useInverse } from '@/views/use-inverse';

import { useHeroContext } from '@/views/home/hero/context';

import { useAdvance } from './use-advance';

// Context
import { DocumentTitle } from '@/views/context';

const Title: React.FunctionComponent = () => {
  const { t } = useTranslation('home');
  const { ready } = useHeroContext();
  const { header, heading } = useAdvance({ ready });
  const inverse = useInverse();

  return (
    <Layout alignContent='center' justifyItems='center'>
      <header
        className={classNames(
          'kicl-block-size-screen',
          'kicl-scroll-exit',
          'kicl-text-align-center'
        )}
        ref={header}
      >
        <DocumentTitle>{t('title', { context: 'document' })}</DocumentTitle>
        <Animated.Heading
          className={classNames(
            'kicl-margin-inline-auto',
            'kicl-max-inline-size-columns-10',
            'kicl-padding-block-extreme',
            'kicl-scroll-exit-trail'
          )}
          hold
          id={TITLE_ID}
          in={ready}
          is='h1'
          lookLike='display'
          media={<Background className={inverse} />}
          ref={heading}
          stagger={60}
        >
          {t('title')}
        </Animated.Heading>
      </header>
    </Layout>
  );
};

export { Title };
