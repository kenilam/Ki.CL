import React from 'react';

import classNames from 'classnames';

import { List } from 'design/components';

import { useResumeHomeContext } from '@/views/resume/home/context';

import { Line } from '@/views/resume/home/page/article/timeline/context';

const Lines: React.FunctionComponent = () => {
  const { earlier } = useResumeHomeContext();

  return (
    <List
      className={classNames(
        'kicl-max-inline-size-columns-5',
        'kicl-scroll-focus-color-a80'
      )}
      gap='narrow'
      listStyleType='disc'
    >
      {earlier.map((line) => {
        return <Line key={line} line={line} />;
      })}
    </List>
  );
};

export { Lines };
