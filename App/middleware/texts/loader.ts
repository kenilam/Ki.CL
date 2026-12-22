import { setTimeout as wait } from 'node:timers/promises';

import * as api from './api';
import type { createStore } from './store';

const TTL_MS = 60_000;

/** How long a request waits for words the server doesn't hold yet. */
const WAIT_MS = 3000;

/** How many `Accept-Language` headers are remembered before starting over. */
const HEADERS = 200;

/** Asks the API in the background, so a page is never held up for its words. */
const createLoader = (
  source: api.Source,
  store: ReturnType<typeof createStore>
) => {
  const namespaces = new Set(store.namespaces.keys());
  const asked = new Map<string, number>();

  const load = async (accept = '') => {
    asked.set(accept, Date.now());

    const names = [...namespaces];

    try {
      store.hold({ accept, names, ...(await api.ask(source, names, accept)) });
    } catch (error) {
      console.warn(
        'Texts: the API did not answer, so the last copy stands -',
        error instanceof Error ? error.message : String(error)
      );
      store.assume(accept);
    }
  };

  /**
   * The headers a question is about to go out for. It leaves once the code
   * that is running has finished, so every namespace met in one pass, such as
   * the walk over the pages at startup, goes in one question.
   */
  const due = new Set<string>();

  const refresh = (accept: string) => {
    const now = Date.now();

    if (now - (asked.get(accept) ?? 0) < TTL_MS) {
      return;
    }

    if (now - store.loadedAt(accept) < TTL_MS) {
      return;
    }

    if (asked.size > HEADERS) {
      asked.clear();
      store.forget();
    }

    if (due.has(accept)) {
      return;
    }

    due.add(accept);

    queueMicrotask(() => {
      due.delete(accept);
      void load(accept);
    });
  };

  /** A namespace another repo owns is asked for from the first time a page reads it. */
  const want = (namespace: string) => {
    if (namespaces.has(namespace)) {
      return;
    }

    namespaces.add(namespace);
    asked.clear();
  };

  const settling = new Map<string, Promise<void>>();

  /**
   * Waits for the API's answer to one header, for at most `WAIT_MS`. No header
   * is the API's English, which every language falls back to. Requests that
   * wait for the same header share one question.
   */
  const settle = async (accept = '') => {
    const loading =
      settling.get(accept) ??
      load(accept).finally(() => {
        settling.delete(accept);
      });

    settling.set(accept, loading);

    await Promise.race([loading, wait(WAIT_MS, undefined, { ref: false })]);
  };

  return { load, refresh, settle, want };
};

export { createLoader };
