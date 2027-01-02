import React from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { ListItem } from 'design/components';

// Context
import { useWorkContext } from './context';

// Partials
import { Picture } from './picture';
import { Words } from './words';

// Styles
import './styles.scss';

// Constants
import { CLASS_NAME } from './constants';

/**
 * The picture with the words over its lower corner. The space between two experiments is padding, so the items touch and
 * the middle of the window is always in one of them. The id is what `/experiments#<id>` lands on.
 */
const Contents: React.FunctionComponent = () => {
  const { experiment, ref } = useWorkContext();

  return (
    <ListItem
      alignItems='end'
      className={classNames(CLASS_NAME, 'kicl-padding-block-extreme')}
      gap='none'
      id={experiment.plate}
      ref={ref}
    >
      <Picture />
      <Words />
    </ListItem>
  );
};

export { Contents };
