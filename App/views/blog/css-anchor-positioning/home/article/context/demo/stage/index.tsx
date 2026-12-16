import React, { type PropsWithChildren } from 'react';

// Libraries
import classNames from 'classnames';

// Context
import { useDemoContext } from '@/views/blog/css-anchor-positioning/home/article/context/demo';

// Constants
import { CLASS_NAME } from '@/views/blog/css-anchor-positioning/home/article/context/demo/constants';

// Styles
import './styles.scss';

const Stage: React.FunctionComponent<PropsWithChildren> = ({ children }) => {
  const { name, stage } = useDemoContext();

  return (
    <div
      className={classNames(
        `${CLASS_NAME}__stage`,
        `${CLASS_NAME}__stage--${name}`,
        'kicl-border-radius-md',
        'kicl-overflow-hidden',
        'kicl-position-relative'
      )}
      ref={stage}
    >
      {children}
    </div>
  );
};

export { Stage };
