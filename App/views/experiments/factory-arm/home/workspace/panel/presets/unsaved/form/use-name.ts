import { useState } from 'react';

// Context
import { useFactoryArmContext } from '@/views/experiments/factory-arm/home/context';

// Partials
import { useCurrent } from '@/views/experiments/factory-arm/home/workspace/panel/use-current';

/** The name typed for the new preset, and saving the cell under it. */
const useName = () => {
  const { save } = useFactoryArmContext();
  const current = useCurrent();
  const [name, setName] = useState('');

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    save(current(), name);
    setName('');
  };

  return { name, setName, submit };
};

export { useName };
