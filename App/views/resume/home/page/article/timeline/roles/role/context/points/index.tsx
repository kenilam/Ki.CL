import React from 'react';

import { List } from 'design/components';

import { Line } from '@/views/resume/home/page/article/timeline/context';

import { useResumeHomeContext } from '@/views/resume/home/context';

import type { Props } from '@/views/resume/home/page/article/timeline/roles/role';

const Points: React.FunctionComponent<Props> = ({ id }) => {
  const role = useResumeHomeContext().experience.find((each) => {
    return each.id === id;
  });

  if (!role) {
    return null;
  }

  return (
    <List
      className='kicl-scroll-focus-color-a80'
      gap='narrow'
      listStyleType='disc'
    >
      {role.points.map((line) => {
        return <Line key={line} line={line} />;
      })}
    </List>
  );
};

export { Points };
