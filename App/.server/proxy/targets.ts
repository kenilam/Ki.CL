import { UNITS } from '@/units';

const BACKEND_URL = process.env[UNITS.api.env] || UNITS.api.local;

const AUDIENCES = Object.values(UNITS).map(({ env, local }) => {
  return process.env[env] || local;
});

// Only the API's image segments: the built site serves its own bundles under `/assets` too.
const ASSET_SEGMENTS = ['taxon-visual', 'static'];

const ROUTES: Array<{
  address: string;
  path: string;
  target: string;
  ws?: boolean;
}> = [
  ...Object.values(UNITS).flatMap(({ address, env, local, paths }) => {
    return paths.map((path) => {
      return {
        address,
        path: `${address}${path}`,
        target: process.env[env] || local,
      };
    });
  }),
  // After the API's client, which shares its prefix.
  { address: '', path: '/api', target: BACKEND_URL, ws: true },
  ...ASSET_SEGMENTS.map((segment) => {
    return {
      address: '',
      path: `/assets/${segment}`,
      target: BACKEND_URL,
    };
  }),
];

export { AUDIENCES, BACKEND_URL, ROUTES };
