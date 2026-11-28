// Song
import type { Song } from '@/views/experiments/kinetic-light/song/use-song';

// Stage
import { DEFAULT_SETTINGS } from '@/views/experiments/kinetic-light/context';
import type { Settings } from '@/views/experiments/kinetic-light/context';

const settingsOf = (
  arrangement: Song['arrangement'] | undefined
): Settings => ({
  ...DEFAULT_SETTINGS,
  ...arrangement,
  glow: arrangement?.glow ?? DEFAULT_SETTINGS.glow,
  hue: arrangement?.hue ?? DEFAULT_SETTINGS.hue,
  zoom: arrangement?.zoom ?? DEFAULT_SETTINGS.zoom,
});

export { settingsOf };
