import React from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { Animation, Spinner } from 'design/components';

// Styles
import './styles.scss';

const CLASS_NAME = 'kicl--views--reveal';

type Props = Pick<React.ComponentProps<typeof Animation>, 'in'> & {
  children: React.ReactElement;
};

/** A spinner until the page's graphic is drawn. The graphic fades in first, then the page rises into place. */
const Reveal: React.FunctionComponent<Props> = ({ children, in: isIn }) => {
  return (
    <>
      <Spinner
        className={classNames(
          'kicl-inset-0',
          'kicl-pointer-events-none',
          'kicl-position-fixed',
          'kicl-print-hidden'
        )}
        in={!isIn}
        position='inline'
      />
      <Animation
        className={CLASS_NAME}
        delay={400}
        duration='slowest'
        easing='ease-expo-out'
        hold
        in={isIn}
        property='slide-from-bottom'
      >
        {children}
      </Animation>
    </>
  );
};

export { Reveal };
