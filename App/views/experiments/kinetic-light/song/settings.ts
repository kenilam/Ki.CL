// Context
import type { useSongContext } from './context';

// Stage
import { DEFAULT_SETTINGS } from '@/views/experiments/kinetic-light/context';
import type { Settings } from '@/views/experiments/kinetic-light/context';

const settingsOf = (
  arrangement:
    | NonNullable<ReturnType<typeof useSongContext>['song']>['arrangement']
    | undefined
): Settings => {
  return {
    ...DEFAULT_SETTINGS,
    ...arrangement,
    glow: arrangement?.glow ?? DEFAULT_SETTINGS.glow,
    hue: arrangement?.hue ?? DEFAULT_SETTINGS.hue,
    zoom: arrangement?.zoom ?? DEFAULT_SETTINGS.zoom,
  };
};

export { settingsOf };
