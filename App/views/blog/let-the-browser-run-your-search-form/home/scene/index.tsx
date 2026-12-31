import React from 'react';

// Views
import { Place } from '@/views/blog/context';

// Partials
import { Field } from './field';
import { Rows } from './rows';
import { Sheet } from './sheet';

// Constants
import { LOOK } from '@/views/blog/let-the-browser-run-your-search-form/constants';

const SIZE = { height: 3.6, width: 4 };

const Scene: React.FunctionComponent = () => {
  return (
    <Place look={LOOK} size={SIZE}>
      <Sheet />
      <Field />
      <Rows />
    </Place>
  );
};

export { Scene };
