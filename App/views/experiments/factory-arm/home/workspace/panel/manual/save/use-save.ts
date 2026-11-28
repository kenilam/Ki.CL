// Context
import { useWorkspaceContext } from '@/views/experiments/factory-arm/home/workspace/context';

// Partials
import { useCurrent } from '@/views/experiments/factory-arm/home/workspace/panel/use-current';

/** Saves the cell as it stands as a preset, and shows it among the presets. */
const useSave = () => {
  const { save, setTab } = useWorkspaceContext();
  const current = useCurrent();

  return () => {
    save(current());
    setTab('preset');
  };
};

export { useSave };
