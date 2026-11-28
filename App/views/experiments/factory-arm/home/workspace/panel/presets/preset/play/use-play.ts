// Context
import { useWorkspaceContext } from '@/views/experiments/factory-arm/home/workspace/context';

/** Whether the running cell came from the preset, and building the cell from it. */
const usePlay = (id: string) => {
  const { active, presets, start } = useWorkspaceContext();

  const play = () => {
    const preset = presets.find((each) => {
      return each.id === id;
    });

    if (!preset) {
      return;
    }

    start(preset);
  };

  return { current: id === active, play };
};

export { usePlay };
