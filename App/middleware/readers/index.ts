import type { RequestHandler } from 'express';

import { named } from './agents';

type Form = 'document' | 'page' | 'twin';

const MAX_TEXT = 512;

/**
 * Records an answer to a reader that isn't a person, which runs no script and
 * so never sends a batch to `/collect`. The line holds the reader's name, the
 * path, the form and the status, and nothing about where the request came
 * from. It goes to the logs in the shape of an analytics event, so the same
 * sink moves it to BigQuery.
 */
const noted = (form: Form): RequestHandler => {
  return (request, response, next) => {
    const reader = named(request.get('user-agent'));

    if (reader) {
      response.on('finish', () => {
        console.log(
          JSON.stringify({
            severity: 'INFO',
            message: 'analytics read',
            analytics: {
              type: 'read',
              path: request.path.slice(0, MAX_TEXT),
              reader,
              form,
              status: response.statusCode,
            },
          })
        );
      });
    }

    next();
  };
};

export { noted };
