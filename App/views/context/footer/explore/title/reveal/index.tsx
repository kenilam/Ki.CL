import React from 'react';

import * as Tb from 'react-icons/tb';

import { Animated, Animation } from 'design/components';

import './styles.scss';

import { CLASS_NAME as EXPLORE } from '@/views/context/footer/explore/constants';

const CLASS_NAME = `${EXPLORE}__title__reveal`;

type Props = { children: string };

const Reveal: React.FunctionComponent<Props> = ({ children }) => {
  return (
    <>
      <Animated.Text
        className={CLASS_NAME}
        easing='ease-expo-out'
        is='span'
        property='slide-from-left'
        unstyled
      >
        {children}
      </Animated.Text>
      <Animation
        className={CLASS_NAME}
        delay={300}
        duration='slower'
        easing='ease-expo-out'
        property='slide-from-left'
      >
        <Tb.TbArrowRight aria-hidden className='kicl-rtl-mirror' />
      </Animation>
    </>
  );
};

export { Reveal };
