import React from 'react';

import { Footer } from '@/views/context';

import { About } from './about';
import { Hero } from './hero';
import { Top } from './top';
import { Workshop } from './workshop';

const Contents: React.FunctionComponent = () => {
  return (
    <>
      <Hero />
      <Workshop />
      <Footer>
        <About />
        <Top />
      </Footer>
    </>
  );
};

export { Contents };
