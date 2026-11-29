import type { IncomingMessage, ServerResponse } from 'node:http';

import { PATH } from './client/constants';
import type { Env } from './client/spec';

// Only what the browser may know. The Turnstile widget puts its site key in the page anyway.
const expose = (env: Env) => {
  const body = JSON.stringify(env);

  return (
    request: IncomingMessage,
    response: ServerResponse,
    next: () => void
  ): void => {
    if (request.url?.split('?')[0] !== PATH) {
      next();

      return;
    }

    response.setHeader('Content-Type', 'application/json;charset=utf-8');
    response.end(body);
  };
};

export { expose };
