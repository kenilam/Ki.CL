import React from 'react';

import { List } from 'design/components';

import { useResumeHomeContext } from '@/views/resume/home/context';

import { Role } from './role';

const Roles: React.FunctionComponent = () => {
  const { experience } = useResumeHomeContext();

  return (
    <List className='kicl-max-inline-size-columns-8' gap='none' is='ol'>
      {experience.map(({ id }) => {
        return <Role id={id} key={id} />;
      })}
    </List>
  );
};

export { Roles };
