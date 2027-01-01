import { PATH as COLOR_SWATCHES } from './views/experiments/color-swatches/constants';
import { PATH as EXPERIMENTS } from './views/experiments/constants';
import { PATH as DAYLIGHT } from './views/experiments/daylight/constants';
import { PATH as FACTORY_ARM } from './views/experiments/factory-arm/constants';
import { PATH as GARGANTUA } from './views/experiments/gargantua/constants';
import { PATH as KINETIC_LIGHT } from './views/experiments/kinetic-light/constants';
import { PATH as MUSIC_VISUALISER } from './views/experiments/music-visualiser/constants';

// Where Ki.CL places each unit: everything under `address` goes, without it, to the service whose `paths` it's on, at
// the URL in that service's `env`, so each service answers at its own root; `ws` carries WebSockets there too. The
// remote is at `/client`. The api's root also answers the graph at its own `/api`, which the site places at `/api` too.
const UNITS = {
  api: {
    address: '/api',
    services: [{ env: 'KICL_API_URL', paths: ['/client'] }],
  },
  arm: {
    address: `/${EXPERIMENTS}/${FACTORY_ARM}`,
    services: [
      { env: 'KICL_ARM_URL', paths: ['/client'] },
      { env: 'KICL_ARM_RUNNER_URL', paths: ['/link'], ws: true },
    ],
  },
  'color-swatches': {
    address: `/${EXPERIMENTS}/${COLOR_SWATCHES}`,
    services: [
      { env: 'KICL_COLOR_SWATCHES_URL', paths: ['/client', '/files'] },
    ],
  },
  daylight: {
    address: `/${EXPERIMENTS}/${DAYLIGHT}`,
    services: [{ env: 'KICL_DAYLIGHT_URL', paths: ['/client'] }],
  },
  design: {
    address: '/design',
    services: [{ env: 'KICL_DESIGN_URL', paths: ['/client'] }],
  },
  gargantua: {
    address: `/${EXPERIMENTS}/${GARGANTUA}`,
    services: [{ env: 'KICL_GARGANTUA_URL', paths: ['/client'] }],
  },
  i18n: {
    address: '/i18n',
    services: [{ env: 'KICL_I18N_URL', paths: ['/client'] }],
  },
  'kinetic-light': {
    address: `/${EXPERIMENTS}/${KINETIC_LIGHT}`,
    services: [{ env: 'KICL_KINETIC_LIGHT_URL', paths: ['/client', '/files'] }],
  },
  'music-visualiser': {
    address: `/${EXPERIMENTS}/${MUSIC_VISUALISER}`,
    services: [
      { env: 'KICL_MUSIC_VISUALISER_URL', paths: ['/client', '/files'] },
    ],
  },
  moonshot: {
    address: '/moonshot',
    services: [{ env: 'KICL_MOONSHOT_URL', paths: ['/api', '/client'] }],
  },
  notification: {
    address: '/notification',
    services: [{ env: 'KICL_NOTIFICATION_URL', paths: ['/client'] }],
  },
} as const;

export { UNITS };
