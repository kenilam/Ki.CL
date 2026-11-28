import React from 'react';

// Components
import { List } from 'design/components';

// Context
import { useFactoryArmContext } from '@/views/experiments/factory-arm/home/context';

// Partials
import { Preset } from './preset';
import { Unsaved } from './unsaved';

/**
 * The presets, the ones that ship with the page and the operator's own.
 * Once the cell is changed, a footer offers to save it as a new one.
 */
const Presets: React.FunctionComponent = () => {
  const { presets } = useFactoryArmContext();

  return (
    <>
      <List gap='narrow'>
        {presets.map(({ id }) => {
          return <Preset id={id} key={id} />;
        })}
      </List>

      <Unsaved />
    </>
  );
};

export { Presets };
