import { DEV, UNITS } from '@/units';

const API_URL = process.env.KICL_API_URL || DEV.api;
const CORE_URL = process.env.KICL_CORE_URL || DEV.assets;

// Only the API's image segments: the built site serves its own bundles under `/assets` too.
const ASSET_SEGMENTS = ['taxon-visual', 'static'];

const ROUTES: Array<{
  address: string;
  path: string;
  target: string;
  ws?: boolean;
}> = [
  ...Object.values(UNITS).flatMap(({ address, env, url, paths }) => {
    return paths.map((path) => {
      return {
        address,
        path: `${address}${path}`,
        target: process.env[env] || url,
      };
    });
  }),
  // After the API's client, which shares its prefix.
  { address: '/api', path: '/api', target: API_URL, ws: true },
  ...ASSET_SEGMENTS.map((segment) => {
    return {
      address: '',
      path: `/assets/${segment}`,
      target: CORE_URL,
    };
  }),
];

const AUDIENCES = [
  ...new Set(
    ROUTES.map(({ target }) => {
      return new URL(target).origin;
    })
  ),
];

export { AUDIENCES, API_URL, ROUTES };
