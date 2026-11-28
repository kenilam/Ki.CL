import React from 'react';

// Components
import { Layout, List } from 'design/components';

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

const CLASS_NAME = `${VIEW}__chrome__controls__narrowest`;

/** One root, so the controls' row has one item to fold. */
const Narrowest: React.FunctionComponent = () => {
  return (
    <Layout autoFlow='row' gap='narrow'>
      <div className={CLASS_NAME}>
        <Progress />
        <List alignItems='center' display='flex' gap='narrow' wrap>
          <Pause />
          <Next />
          <Volume />
          <Share />
          <Clip />
        </List>
      </div>
    </Layout>
  );
};

export { Narrowest };
