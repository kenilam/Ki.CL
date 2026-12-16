import React from 'react';

// Libraries
import classNames from 'classnames';

// Hooks
import { useResponsive } from 'design/hooks';

// Constants
import { CLASS_NAME as ROOT } from '@/views/blog/constants';

// Styles
import './styles.scss';

const CLASS_NAME = `${ROOT}__slot`;

type Props = { look: string };

const Slot: React.FunctionComponent<Props> = ({ look }) => {
  const { isWider } = useResponsive();

  if (!isWider) {
    return null;
  }

  return (
    <div
      aria-hidden
      className={classNames(CLASS_NAME, 'kicl-justify-self-stretch')}
      data-look={look}
    />
  );
};

export { Slot };
