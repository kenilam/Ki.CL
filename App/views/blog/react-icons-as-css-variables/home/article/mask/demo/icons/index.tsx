import React from 'react';

// Components
import { List } from 'design/components';

// Partials
import { Icon } from './icon';

// Constants
import { ICONS } from './constants';

const Icons: React.FunctionComponent = () => {
  return (
    <List aria-hidden display='flex' gap='normal' wrap>
      {ICONS.map((icon) => {
        return <Icon icon={icon} key={icon} />;
      })}
    </List>
  );
};

export { Icons };
