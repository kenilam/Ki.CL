import React, { type PropsWithChildren } from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { Animated, Layout } from 'design/components';

// Hooks
import { useSeen } from '@/views/use-seen';

type Props = PropsWithChildren<{ is: 'h2' | 'h3'; title: string }>;

/** One part of an article: its title, then what it holds. */
const Section: React.FunctionComponent<Props> = ({ children, is, title }) => {
  const { ref, seen } = useSeen<HTMLHeadingElement>();

  return (
    <Layout autoFlow='row' gap='normal'>
      <section className='kicl-padding-block-wider'>
        <Animated.Heading
          className={classNames(
            'kicl-scroll-shift-narrow',
            'kicl-text-wrap-balance'
          )}
          easing='ease-expo-out'
          hold
          in={seen}
          is={is}
          lookLike='h1'
          property='slide-from-left'
          ref={ref}
          stagger={60}
        >
          {title}
        </Animated.Heading>
        {children}
      </section>
    </Layout>
  );
};

export { Section };
