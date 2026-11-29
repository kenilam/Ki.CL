import { PATH as COLOR_SWATCHES } from './views/experiments/color-swatches/constants';
import { PATH as EXPERIMENTS } from './views/experiments/constants';
import { PATH as DAYLIGHT } from './views/experiments/daylight/constants';
import { PATH as MUSIC_VISUALISER } from './views/experiments/music-visualiser/constants';

// Where Ki.CL places each unit: everything under `address` goes to the service at the URL in `env` (or `local`) without
// it, so each service answers at its own root, on `paths`. `types` names the type files beside its remote entry. The
// graph itself is the gateway's own `/api`, so the API's client shares that prefix.
const UNITS = {
  api: {
    address: '/api',
    paths: ['/client'],
    env: 'KICL_BACKEND_URL',
    local: 'http://localhost:3100',
    types: 'types',
  },
  'color-swatches': {
    address: `/${EXPERIMENTS}/${COLOR_SWATCHES}`,
    paths: ['/client', '/files'],
    env: 'KICL_COLOR_SWATCHES_URL',
    local: 'http://localhost:3601',
    types: '@mf-types',
  },
  daylight: {
    address: `/${EXPERIMENTS}/${DAYLIGHT}`,
    paths: ['/client'],
    env: 'KICL_DAYLIGHT_URL',
    local: 'http://localhost:3701',
    types: '@mf-types',
  },
  design: {
    address: '/design',
    paths: ['/client'],
    env: 'KICL_DESIGN_URL',
    local: 'http://localhost:3200',
    types: 'types',
  },
  i18n: {
    address: '/i18n',
    paths: ['/client'],
    env: 'KICL_I18N_URL',
    local: 'http://localhost:3501',
    types: '@mf-types',
  },
  'music-visualiser': {
    address: `/${EXPERIMENTS}/${MUSIC_VISUALISER}`,
    paths: ['/client', '/files'],
    env: 'KICL_MUSIC_VISUALISER_URL',
    local: 'http://localhost:3801',
    types: '@mf-types',
  },
  moonshot: {
    address: '/moonshot',
    paths: ['/api', '/client'],
    env: 'KICL_MOONSHOT_URL',
    local: 'http://localhost:3301',
    types: '@mf-types',
  },
  notification: {
    address: '/notification',
    paths: ['/client'],
    env: 'KICL_NOTIFICATION_URL',
    local: 'http://localhost:3401',
    types: '@mf-types',
  },
} as const;

export { UNITS };
