import * as crypto from 'node:crypto';
import type { IncomingMessage } from 'node:http';

import type { Express } from 'express';

/**
 * Lets a trusted client outside this origin, such as a federated module run
 * on a developer's machine, use a dev deployment. The client's own server
 * proxies here and adds a signed token to every request, and a valid token
 * skips the dev gate. The services behind the proxy still check the client's
 * origin themselves (the API's `CORS_ORIGINS`). Without a token nothing
 * changes.
 *
 * The token is an EdDSA JWT. Only the public key lives here, so a leaked
 * environment cannot be used to issue tokens.
 */
const TOKEN_HEADER = 'x-kicl-client-token';

type Claims = {
  sub: string;
  iat: number;
  exp: number;
};

const encode = (value: object) => {
  return Buffer.from(JSON.stringify(value)).toString('base64url');
};

const decode = (value: string): unknown => {
  return JSON.parse(Buffer.from(value, 'base64url').toString());
};

/** One-line base64 DER, so the keys fit in an environment variable. */
const toPublicKey = (value: string) => {
  return crypto.createPublicKey({
    key: Buffer.from(value, 'base64'),
    format: 'der',
    type: 'spki',
  });
};

const toPrivateKey = (value: string) => {
  return crypto.createPrivateKey({
    key: Buffer.from(value, 'base64'),
    format: 'der',
    type: 'pkcs8',
  });
};

function sign(claims: Claims, privateKey: crypto.KeyObject): string {
  const body = `${encode({ alg: 'EdDSA', typ: 'JWT' })}.${encode(claims)}`;
  const signature = crypto.sign(null, Buffer.from(body), privateKey);

  return `${body}.${signature.toString('base64url')}`;
}

function verify(
  token: string,
  publicKey: crypto.KeyObject,
  now = Date.now()
): Claims | null {
  const [header, payload, signature] = token.split('.');

  if (!header || !payload || !signature) {
    return null;
  }

  try {
    const valid = crypto.verify(
      null,
      Buffer.from(`${header}.${payload}`),
      publicKey,
      Buffer.from(signature, 'base64url')
    );
    const { alg } = decode(header) as { alg?: string };
    const claims = decode(payload) as Partial<Claims>;

    if (!valid || alg !== 'EdDSA' || typeof claims.sub !== 'string') {
      return null;
    }

    if (typeof claims.exp !== 'number' || claims.exp * 1000 <= now) {
      return null;
    }

    return claims as Claims;
  } catch {
    return null;
  }
}

/** `deny` lists the subjects cut off before their token expires, comma-separated. */
function trust({
  deny,
  key,
}: {
  deny: string | undefined;
  key: string | undefined;
}) {
  return {
    denied: new Set(
      deny
        ?.split(',')
        .map((sub) => {
          return sub.trim();
        })
        .filter(Boolean)
    ),
    publicKey: key ? toPublicKey(key) : null,
  };
}

type Trust = ReturnType<typeof trust>;

/**
 * Reads the client's token and removes it, so it never reaches the services.
 * Runs on ordinary requests and on WebSocket upgrades, which never pass
 * through Express. `undefined` when no token was sent, `null` when one was
 * sent and failed.
 */
function check(
  request: IncomingMessage,
  { denied, publicKey }: Trust
): Claims | null | undefined {
  const token = request.headers[TOKEN_HEADER];

  delete request.headers[TOKEN_HEADER];

  if (typeof token !== 'string') {
    return undefined;
  }

  const verified = publicKey ? verify(token, publicKey) : null;

  return verified && !denied.has(verified.sub) ? verified : null;
}

function apply(app: Express, trusted: Trust): void {
  app.use((request, response, next) => {
    const claims = check(request, trusted);

    // A token that was sent but does not verify is refused outright, so a
    // client with an expired one sees why instead of a password prompt.
    if (claims === null) {
      response
        .status(401)
        .set('Cache-Control', 'no-store')
        .send('Client token is invalid or expired.');

      return;
    }

    response.locals.client = claims?.sub;

    next();
  });
}

export {
  TOKEN_HEADER,
  apply,
  check,
  sign,
  toPrivateKey,
  toPublicKey,
  trust,
  verify,
};
export type { Claims, Trust };
