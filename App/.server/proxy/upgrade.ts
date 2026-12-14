import type { Server } from 'node:http';
import type { Socket } from 'node:net';

import type { RequestHandler } from 'http-proxy-middleware';

const sockets: RequestHandler[] = [];

/** A route that carries WebSockets. */
export function use(middleware: RequestHandler): void {
  sockets.push(middleware);
}

// An upgrade skips Express, so every socket route is handed it here, and each takes only its own path.
export function attach(server: Server): void {
  server.on('upgrade', (request, socket, head) => {
    sockets.forEach(({ upgrade }) => {
      // Node types the upgrade's socket as a Duplex; for an HTTP server it is always a net.Socket.
      upgrade(request, socket as Socket, head);
    });
  });
}
