import React from 'react';

import classNames from 'classnames';

import * as Tb from 'react-icons/tb';

import { Heading } from 'design/components';

import { useEntered } from '@/views/use-entered';

import { Reveal } from './reveal';

type Props = { children: string };

const Title: React.FunctionComponent<Props> = ({ children }) => {
  const { entered, ref } = useEntered();

  return (
    <Heading
      className={classNames(
        'kicl-font-size-extreme',
        'kicl-line-height-narrower',
        'kicl-scroll-enter-far',
        'kicl-text-hyphenate',
        { 'kicl-opacity-0': !entered }
      )}
      is='h2'
      ref={ref}
    >
      {entered ? (
        <Reveal>{children}</Reveal>
      ) : (
        <>
          {children}
          <Tb.TbArrowRight aria-hidden className='kicl-rtl-mirror' />
        </>
      )}
    </Heading>
  );
};

export { Title };
