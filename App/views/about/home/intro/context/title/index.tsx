import React from 'react';

import classNames from 'classnames';

import { Animated } from 'design/components';
import { useResponsive, useTranslation } from 'design/hooks';
import { Background } from 'design/widgets';

import { DocumentTitle, useStageContext } from '@/views/context';

import { TITLE_ID } from '@/views/about/home/intro/constants';
import { useInverse } from '@/views/use-inverse';

const COLUMNS = {
  true: 'kicl-grid-column-1',
  false: 'kicl-grid-column-2',
};

const Title: React.FunctionComponent = () => {
  const { t } = useTranslation('home');
  const { isNarrow, isWider, prefersReducedMotion } = useResponsive();
  const { ready } = useStageContext();
  const inverse = useInverse();

  return (
    <>
      <DocumentTitle>{t('title', { context: 'about' })}</DocumentTitle>
      <Animated.Heading
        className={classNames(
          COLUMNS[String(isWider)],
          'kicl-align-self-center',
          'kicl-overflow-wrap-break-word',
          'kicl-scroll-leave-far',
          { 'kicl-hyphens-auto': isNarrow }
        )}
        easing='ease-expo-out'
        hold
        id={TITLE_ID}
        in={ready || prefersReducedMotion}
        is='h1'
        lookLike='display'
        media={<Background className={inverse} />}
        stagger={60}
      >
        {t('title', { context: 'about' })}
      </Animated.Heading>
    </>
  );
};

export { Title };
