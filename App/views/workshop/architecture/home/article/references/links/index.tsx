import React from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { List } from 'design/components';

// Partials
import { Link } from './link';

// Constants
import { LINKS } from './constants';

const Links: React.FunctionComponent = () => {
  return (
    <List
      className={classNames(
        'kicl-max-inline-size-columns-6',
        'kicl-scroll-reveal'
      )}
      gap='narrower'
      listStyleType='disc'
    >
      {LINKS.map((link) => {
        return <Link link={link} key={link} />;
      })}
    </List>
  );
};

export { Links };
