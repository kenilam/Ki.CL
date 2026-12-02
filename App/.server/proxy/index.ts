import * as http from 'node:http';
import * as https from 'node:https';

import type { Express } from 'express';
import { createProxyMiddleware, type Options } from 'http-proxy-middleware';

import * as targets from '@/.server/proxy/targets';
import * as upgrade from '@/.server/proxy/upgrade';

// The browser reaches the services through here, and this server adds the client key.

type ProxyResponse = Parameters<
  NonNullable<NonNullable<Options['on']>['proxyRes']>
>[0];

type Route = ReturnType<typeof targets.routes>[number];

// A service redirects within its own root, so its address on the site goes back in front.
const restore = ({ address }: Route) => {
  return (proxyResponse: ProxyResponse) => {
    const { location } = proxyResponse.headers;

    if (address && location?.startsWith('/')) {
      proxyResponse.headers.location = `${address}${location}`;
    }
  };
};

export function apply({
  app,
  routes,
  key,
}: {
  app: Express;
  routes: Route[];
  key: string;
}): void {
  routes.forEach((route) => {
    const { address, path, target, ws } = route;

    // `pathFilter`, not a mount path: mounting strips the prefix before a rewrite can see it.
    const middleware = createProxyMiddleware({
      pathFilter: `${path}/**`,
      target,
      changeOrigin: true,
      headers: { 'x-client-key': key },
      // Without an agent, http-proxy opens and closes a connection for every request; Node's own agents keep them open a few seconds for the next.
      agent: target.startsWith('https:') ? https.globalAgent : http.globalAgent,
      ws: ws ?? false,
      ...(address ? { pathRewrite: { [`^${address}`]: '' } } : {}),
      on: {
        proxyRes: restore(route),
      },
    });

    if (ws) {
      upgrade.use(middleware);
    }

    app.use(middleware);
  });
}

export { routes } from '@/.server/proxy/targets';
