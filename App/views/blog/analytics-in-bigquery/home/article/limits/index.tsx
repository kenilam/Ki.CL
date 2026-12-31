import React from 'react';

// Partials
import { Section } from '@/views/blog/analytics-in-bigquery/home/article/context';
import { Points } from './points';

const Limits: React.FunctionComponent = () => {
  return (
    <Section id='limits'>
      <Points />
    </Section>
  );
};

export { Limits };
