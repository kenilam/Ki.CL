// Context
import { useFactoryArmContext } from '@/views/experiments/factory-arm/home/context';

// Partials
import { useCurrent } from '@/views/experiments/factory-arm/home/workspace/panel/use-current';

/** Saves the cell as it stands as a preset, and shows it among the presets. */
const useSave = () => {
  const { setTab } = useFactoryArmContext();
  const { save } = useFactoryArmContext();
  const current = useCurrent();

  return () => {
    save(current());
    setTab('preset');
  };
};

export { useSave };
