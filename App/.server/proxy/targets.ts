import { UNITS } from '@/units';

// Only the API's image segments: the built site serves its own bundles under `/assets` too.
const ASSET_SEGMENTS = ['taxon-visual', 'static'];

type Route = {
  address: string;
  path: string;
  target: string;
  ws?: boolean;
};

const routes = (
  targets: Record<
    | 'KICL_API_URL'
    | 'KICL_CORE_URL'
    | (typeof UNITS)[keyof typeof UNITS]['env'],
    string
  >
): Route[] => {
  return [
    ...Object.values(UNITS).flatMap(({ address, env, paths }) => {
      return paths.map((path) => {
        return {
          address,
          path: `${address}${path}`,
          target: targets[env],
        };
      });
    }),
    // After the API's client, which shares its prefix.
    { address: '/api', path: '/api', target: targets.KICL_API_URL, ws: true },
    ...ASSET_SEGMENTS.map((segment) => {
      return {
        address: '',
        path: `/assets/${segment}`,
        target: targets.KICL_CORE_URL,
      };
    }),
  ];
};

const audiences = (list: Route[]) => {
  return [
    ...new Set(
      list.map(({ target }) => {
        return new URL(target).origin;
      })
    ),
  ];
};

export { audiences, routes };
