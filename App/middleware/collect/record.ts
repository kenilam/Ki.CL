import { createHash } from 'node:crypto';

/** Where the browser sends its batches. */
export const COLLECT_PATH = '/collect';

/** Anything larger is not a batch this site's client would send. */
export const BODY_LIMIT_BYTES = 16 * 1024;

const TYPES = ['pageview', 'click', 'scroll', 'duration', 'timing'] as const;

const MAX_EVENTS = 50;
const MAX_TEXT = 512;

type Event = {
  type: (typeof TYPES)[number];
  path: string;
  referrer?: string;
  source?: string;
  target?: string;
  href?: string;
  value?: number;
};

type Visitor = {
  address?: string;
  city?: string;
  region?: string;
  userAgent?: string;
};

type Batch = { body: unknown; salt: string; visitor: Visitor };

/**
 * A visitor id that needs no cookie. The date is part of the hash, so the same
 * person is a new visitor each day and nothing links one day to the next.
 */
function session({
  salt,
  visitor: { address = '', userAgent = '' },
}: Pick<Batch, 'salt' | 'visitor'>): string {
  const day = new Date().toISOString().slice(0, 10);

  return createHash('sha256')
    .update(`${salt}|${day}|${address}|${userAgent}`)
    .digest('hex')
    .slice(0, 16);
}

function text(value: unknown): string | undefined {
  return typeof value === 'string' ? value.slice(0, MAX_TEXT) : undefined;
}

function parse(value: unknown): Event | null {
  if (!value || typeof value !== 'object') {
    return null;
  }

  const {
    type,
    path,
    referrer,
    source,
    target,
    href,
    value: amount,
  } = value as Record<string, unknown>;

  if (!TYPES.includes(type as Event['type']) || typeof path !== 'string') {
    return null;
  }

  return {
    type: type as Event['type'],
    path: path.slice(0, MAX_TEXT),
    referrer: text(referrer),
    source: text(source),
    target: text(target),
    href: text(href),
    value:
      typeof amount === 'number' && Number.isFinite(amount)
        ? Math.round(amount)
        : undefined,
  };
}

/**
 * Writes each valid event as one JSON line on stdout. Cloud Run hands those to
 * Cloud Logging as `jsonPayload`, and a log sink moves them to BigQuery.
 * Returns how many were kept.
 */
export function record({ body, salt, visitor }: Batch): number {
  const events = (body as { events?: unknown })?.events;

  if (!Array.isArray(events)) {
    return 0;
  }

  const id = session({ salt, visitor });
  const kept = events.slice(0, MAX_EVENTS).map(parse).filter(Boolean);

  kept.forEach((event) => {
    console.log(
      JSON.stringify({
        severity: 'INFO',
        message: `analytics ${event?.type}`,
        analytics: {
          ...event,
          city: text(visitor.city),
          region: text(visitor.region),
          session: id,
        },
      })
    );
  });

  return kept.length;
}
