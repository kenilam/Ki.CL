import React from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { List } from 'design/components';

// Hooks
import { useHashScroll } from '@/views/use-hash-scroll';
import { useClear } from './use-clear';
import { useSpeed } from './use-speed';

// Partials
import { Work } from './work';

// Constants
import { EXPERIMENTS } from '@/views/routes';
import { CLASS_NAME } from './constants';

/** Newest first; the number shown keeps the order they were made in. */
const Works: React.FunctionComponent = () => {
  const ref = useSpeed<HTMLOListElement>();

  useClear(ref);
  useHashScroll();

  return (
    <List
      className={classNames(CLASS_NAME, 'kicl-padding-inline-frame-columns-12')}
      gap='none'
      is='ol'
      ref={ref}
      reversed
    >
      {[...EXPERIMENTS].reverse().map(({ plate }) => {
        return <Work key={plate} plate={plate} />;
      })}
    </List>
  );
};

export { Works };
