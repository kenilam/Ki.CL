// Libraries
import classNames from 'classnames';

// Hooks
import { useKeys } from './use-keys';
import { usePointer } from './use-pointer';

// Context
import { useDemoContext } from '@/views/blog/css-anchor-positioning/home/article/context/demo';

// Constants
import { CLASS_NAME } from '@/views/blog/css-anchor-positioning/home/article/context/demo/constants';

// Styles
import './styles.scss';

const useDrag = () => {
  const { spot } = useDemoContext();
  const pointer = usePointer();
  const onKeyDown = useKeys();

  return {
    ...pointer,
    className: classNames(`${CLASS_NAME}__drag`, 'kicl-position-absolute', {
      [`${CLASS_NAME}__drag--centered`]: spot.inline === null,
    }),
    onKeyDown,
    style: {
      insetBlockStart: `${spot.block * 100}%`,
      insetInlineStart:
        spot.inline === null ? undefined : `${spot.inline * 100}%`,
    },
  };
};

export { useDrag };
