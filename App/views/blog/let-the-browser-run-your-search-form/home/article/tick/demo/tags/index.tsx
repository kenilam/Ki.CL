import React from 'react';

// Components
import { List } from 'design/components';

// Partials
import { Tag } from './tag';

// Constants
import { TAGS } from './constants';

const Tags: React.FunctionComponent = () => {
  return (
    <List display='flex' gap='normal' wrap>
      {TAGS.map((tag) => {
        return <Tag key={tag} tag={tag} />;
      })}
    </List>
  );
};

export { Tags };
