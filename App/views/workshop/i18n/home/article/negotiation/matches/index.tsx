import React from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { List } from 'design/components';

// Partials
import { Match } from './match';

// Constants
import { MATCHES } from './constants';

const Matches: React.FunctionComponent = () => {
  return (
    <List
      className={classNames(
        'kicl-max-inline-size-columns-6',
        'kicl-scroll-reveal'
      )}
      gap='narrower'
      listStyleType='disc'
    >
      {MATCHES.map((match) => {
        return <Match match={match} key={match} />;
      })}
    </List>
  );
};

export { Matches };
