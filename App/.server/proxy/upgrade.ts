import type { Server } from 'node:http';
import type { Socket } from 'node:net';

import type { RequestHandler } from 'http-proxy-middleware';

let subscriptions: RequestHandler | null = null;

/** The one route that carries WebSockets. */
export function use(middleware: RequestHandler): void {
  subscriptions = middleware;
}

// An upgrade skips Express, so the socket route is handed it here.
export function attach(server: Server): void {
  const upgrade = subscriptions?.upgrade;

  if (!upgrade) {
    return;
  }

  server.on('upgrade', (request, socket, head) => {
    // Node types the upgrade's socket as a Duplex; for an HTTP server it is always a net.Socket.
    upgrade(request, socket as Socket, head);
  });
}
