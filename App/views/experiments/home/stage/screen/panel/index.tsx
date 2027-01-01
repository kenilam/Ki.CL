import React from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { ListItem } from 'design/components';

// Hooks
import { useResizeObserver } from 'design/hooks';

// Context
import { useScreenContext } from '@/views/experiments/home/stage/screen/context';

// Partials
import { Plate } from './plate';
import { Words } from './words';

// Styles
import './styles.scss';

// Constants
import { CLASS_NAME } from '@/views/experiments/home/stage/screen/constants';

/**
 * A background and a text block that fade in as the page scrolls to it. All
 * of it is scroll-driven CSS; see styles.scss.
 *
 * The item is the grid and ignores the pointer: stacked above the panel
 * below, it would block that panel's link. Only the text block takes it.
 *
 * It measures the text block, whose height changes with the language and the
 * width, for a background that keeps clear of it.
 */
const Panel: React.FunctionComponent = () => {
  const { experiment, index } = useScreenContext();
  const { node, rect } = useResizeObserver<HTMLElement>();

  return (
    <ListItem
      alignContent='end'
      autoFlow='row'
      gap='none'
      className={classNames(
        CLASS_NAME,
        // These plates are dark in both themes, as on their own pages.
        {
          'kicl--theme--dark':
            experiment.plate === 'gargantua' ||
            experiment.plate === 'image-agent' ||
            experiment.plate === 'kinetic-light',
        },
        'kicl-pointer-events-none',
        'kicl-position-relative'
      )}
      style={
        {
          '--kicl--views--experiments__home--index': index,
          '--kicl--views--experiments__home__screen--words': `${rect?.height ?? 0}px`,
        } as never
      }
    >
      <Plate />
      <Words ref={node} />
    </ListItem>
  );
};

export { Panel };
