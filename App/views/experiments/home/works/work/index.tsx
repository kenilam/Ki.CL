import React from 'react';

// Partials
import { Contents } from './contents';
import { WorkProvider } from './context';

// Constants
import type { Experiment } from '@/views/routes';

type Props = Pick<Experiment, 'plate'>;

const Work: React.FunctionComponent<Props> = ({ plate }) => {
  return (
    <WorkProvider plate={plate}>
      <Contents />
    </WorkProvider>
  );
};

export { Work };
