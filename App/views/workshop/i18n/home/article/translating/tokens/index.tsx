import React from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { List } from 'design/components';

// Partials
import { Token } from './token';

// Constants
import { TOKENS } from './constants';

const Tokens: React.FunctionComponent = () => {
  return (
    <List
      className={classNames(
        'kicl-max-inline-size-columns-6',
        'kicl-scroll-reveal'
      )}
      gap='narrower'
      listStyleType='disc'
    >
      {TOKENS.map((token) => {
        return <Token token={token} key={token} />;
      })}
    </List>
  );
};

export { Tokens };
