import React from 'react';

// Partials
import { Section } from '@/views/blog/stale-while-revalidate-with-an-empty-cache/home/article/context';
import { Links } from './links';

const References: React.FunctionComponent = () => {
  return (
    <Section id='references'>
      <Links />
    </Section>
  );
};

export { References };
