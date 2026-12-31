import React from 'react';

import classNames from 'classnames';

import { Animated } from 'design/components';
import { useTranslation } from 'design/hooks';

import { useSeen } from '@/views/use-seen';
import { TITLE_ID } from '@/views/home/blog/constants';

const Title: React.FunctionComponent = () => {
  const { t } = useTranslation();
  const { ref, seen } = useSeen<HTMLHeadingElement>();

  return (
    <div className='kicl-scroll-focus'>
      <Animated.Heading
        className={classNames(
          'kicl-max-inline-size-columns-8',
          'kicl-scroll-shift-narrow',
          'kicl-text-wrap-balance'
        )}
        dense
        easing='ease-expo-out'
        hold
        id={TITLE_ID}
        in={seen}
        is='h2'
        lookLike='display'
        property='slide-from-left'
        ref={ref}
        stagger={60}
      >
        {t('blog')}
      </Animated.Heading>
    </div>
  );
};

export { Title };
