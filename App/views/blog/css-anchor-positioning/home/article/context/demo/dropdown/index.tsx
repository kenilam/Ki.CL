import React from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { Menu } from 'design/components';

// Constants
import {
  ANIMALS,
  CLASS_NAME,
} from '@/views/blog/css-anchor-positioning/home/article/context/demo/constants';

// Partials
import { Item } from './item';

// Styles
import './styles.scss';

type Props = Pick<React.ComponentProps<'div'>, 'popover' | 'ref'>;

const Dropdown: React.FunctionComponent<Props> = (props) => {
  return (
    <div
      {...props}
      className={classNames(
        'dropdown',
        `${CLASS_NAME}__dropdown`,
        'kicl-border-radius-md'
      )}
    >
      <Menu autoFlow='row' gap='narrower'>
        {ANIMALS.map((item) => {
          return <Item item={item} key={item} />;
        })}
      </Menu>
    </div>
  );
};

export { Dropdown };
