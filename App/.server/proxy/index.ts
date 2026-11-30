import type { Express, NextFunction, Request, Response } from 'express';
import { createProxyMiddleware, type Options } from 'http-proxy-middleware';

import * as idToken from '@/.server/proxy/id-token';
import * as targets from '@/.server/proxy/targets';
import * as upgrade from '@/.server/proxy/upgrade';

// The services are private on Cloud Run, so the browser reaches them through here, with this server's identity token and the client key.

type ProxyRequest = Parameters<
  NonNullable<NonNullable<Options['on']>['proxyReq']>
>[0];

type ProxyResponse = Parameters<
  NonNullable<NonNullable<Options['on']>['proxyRes']>
>[0];

type Route = ReturnType<typeof targets.routes>[number];

const authorize = ({ target }: Route) => {
  return (proxyRequest: ProxyRequest) => {
    const token = idToken.current(new URL(target).origin);

    if (token) {
      proxyRequest.setHeader('Authorization', `Bearer ${token}`);
    }
  };
};

// A service redirects within its own root, so its address on the site goes back in front.
const restore = ({ address }: Route) => {
  return (proxyResponse: ProxyResponse) => {
    const { location } = proxyResponse.headers;

    if (address && location?.startsWith('/')) {
      proxyResponse.headers.location = `${address}${location}`;
    }
  };
};

export async function warm(routes: Route[]): Promise<void> {
  await idToken.warm(targets.audiences(routes));
}

export function apply({
  app,
  routes,
  key,
}: {
  app: Express;
  routes: Route[];
  key: string;
}): void {
  const audiences = targets.audiences(routes);

  // Fetched before the proxy, whose hooks can't await.
  app.use(
    async (_request: Request, _response: Response, next: NextFunction) => {
      await Promise.all(audiences.map(idToken.get));
      next();
    }
  );

  routes.forEach((route) => {
    const { address, path, target, ws } = route;

    // `pathFilter`, not a mount path: mounting strips the prefix before a rewrite can see it.
    const middleware = createProxyMiddleware({
      pathFilter: `${path}/**`,
      target,
      changeOrigin: true,
      headers: { 'x-client-key': key },
      ws: ws ?? false,
      ...(address ? { pathRewrite: { [`^${address}`]: '' } } : {}),
      on: {
        proxyReq: authorize(route),
        proxyReqWs: authorize(route),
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
