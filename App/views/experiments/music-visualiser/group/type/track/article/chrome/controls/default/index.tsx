import React from 'react';

// Components
import { List, ListItem } from 'design/components';

// Partials
import {
  Clip,
  Next,
  Pause,
  Progress,
  Share,
  Volume,
} from '@/views/experiments/music-visualiser/group/type/track/article/chrome/controls/context';

// Styles
import './styles.scss';

// Constants
import { CLASS_NAME as VIEW } from '@/views/experiments/music-visualiser/constants';

const CLASS_NAME = `${VIEW}__chrome__controls__default`;

const Default: React.FunctionComponent = () => {
  return (
    <List
      alignItems='center'
      className={CLASS_NAME}
      display='flex'
      gap='narrow'
      wrap
    >
      <Pause />
      <Next />
      <ListItem className='kicl-flex-1'>
        <Progress />
      </ListItem>
      <Volume />
      <Share />
      <Clip />
    </List>
  );
};

export { Default };
