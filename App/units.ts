import { PATH as COLOR_SWATCHES } from './views/experiments/color-swatches/constants';
import { PATH as EXPERIMENTS } from './views/experiments/constants';
import { PATH as DAYLIGHT } from './views/experiments/daylight/constants';
import { PATH as MUSIC_VISUALISER } from './views/experiments/music-visualiser/constants';

// Where Ki.CL places each unit: everything under `address` goes to the service at the URL in `env` (dev.ki-cl.com's by default, `url`) without
// it, so each service answers at its own root, on `paths`. `types` names the type files beside its remote entry. The
// graph itself is the api's own `/api`, so the API's client shares that prefix.
const UNITS = {
  api: {
    address: '/api',
    paths: ['/client'],
    env: 'KICL_API_CLIENT_URL',
    url: 'https://dev.ki-cl.com/api',
    types: 'types',
  },
  'color-swatches': {
    address: `/${EXPERIMENTS}/${COLOR_SWATCHES}`,
    paths: ['/client', '/files'],
    env: 'KICL_COLOR_SWATCHES_URL',
    url: 'https://dev.ki-cl.com/experiments/color-swatches',
    types: '@mf-types',
  },
  daylight: {
    address: `/${EXPERIMENTS}/${DAYLIGHT}`,
    paths: ['/client'],
    env: 'KICL_DAYLIGHT_URL',
    url: 'https://dev.ki-cl.com/experiments/daylight',
    types: '@mf-types',
  },
  design: {
    address: '/design',
    paths: ['/client'],
    env: 'KICL_DESIGN_URL',
    url: 'https://dev.ki-cl.com/design',
    types: 'types',
  },
  i18n: {
    address: '/i18n',
    paths: ['/client'],
    env: 'KICL_I18N_URL',
    url: 'https://dev.ki-cl.com/i18n',
    types: '@mf-types',
  },
  'music-visualiser': {
    address: `/${EXPERIMENTS}/${MUSIC_VISUALISER}`,
    paths: ['/client', '/files'],
    env: 'KICL_MUSIC_VISUALISER_URL',
    url: 'https://dev.ki-cl.com/experiments/music-visualiser',
    types: '@mf-types',
  },
  moonshot: {
    address: '/moonshot',
    paths: ['/api', '/client'],
    env: 'KICL_MOONSHOT_URL',
    url: 'https://dev.ki-cl.com/moonshot',
    types: '@mf-types',
  },
  notification: {
    address: '/notification',
    paths: ['/client'],
    env: 'KICL_NOTIFICATION_URL',
    url: 'https://dev.ki-cl.com/notification',
    types: '@mf-types',
  },
} as const;

const DEV = {
  assets: 'https://dev.ki-cl.com',
  api: 'https://dev.ki-cl.com/api',
} as const;

export { DEV, UNITS };
