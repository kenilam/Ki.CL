import React from 'react';

import { useResumeHomeContext } from '@/views/resume/home/context';

import { Section } from './section';

const Sections: React.FunctionComponent = () => {
  const { order } = useResumeHomeContext();

  return order.map((id) => {
    return <Section id={id} key={id} />;
  });
};

export { Sections };
