import React from 'react';

// Components
import { List } from 'design/components';

// Hooks
import { useResponsive } from 'design/hooks';

// Partials
import { Placeholders } from './placeholders';
import { Topic } from './topic';

// Constants
import { TOPICS } from '@/views/routes';

const FILLS = {
  true: 6,
  false: 4,
} as const;

/** A card for each topic, then the ones still to come. Three a row, two on tablets and one on phones. */
const Topics: React.FunctionComponent = () => {
  const { isNarrow } = useResponsive();

  return (
    <List fill={FILLS[String(isNarrow)]} gap='normal'>
      {TOPICS.map(({ to }) => {
        return <Topic key={to} to={to} />;
      })}
      <Placeholders />
    </List>
  );
};

export { Topics };
