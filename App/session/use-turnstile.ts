import { useCallback, useEffect, useRef, useState } from 'react';

import { ACTION, SCRIPT_SRC } from './constants';

type RenderOptions = {
  sitekey: string;
  action: string;
  appearance: 'always' | 'execute' | 'interaction-only';
  callback: (token: string) => void;
  'error-callback': (code: string | number) => boolean;
  'expired-callback': () => void;
  'before-interactive-callback': () => void;
};

declare global {
  interface Window {
    turnstile?: {
      render: (container: HTMLElement, options: RenderOptions) => string;
      reset: (widgetId: string) => void;
      remove: (widgetId: string) => void;
    };
  }
}

/** Codes for a wrong site key or an unlisted domain, which no retry can fix. */
const SETUP_ERRORS = new Set([
  '110100',
  '110110',
  '110200',
  '400020',
  '400021',
  '400070',
]);

let script: Promise<void> | null = null;

/** Loaded on first use, so a visitor with a session never fetches it. */
function loadScript(): Promise<void> {
  script ??= new Promise((resolve, reject) => {
    const element = document.createElement('script');
    element.src = SCRIPT_SRC;
    element.async = true;
    element.onload = () => {
      return resolve();
    };
    element.onerror = () => {
      script = null;
      reject(new Error('Turnstile script failed to load'));
    };
    document.head.append(element);
  });

  return script;
}

/**
 * Renders a Turnstile widget into `container` and returns its token. It stays
 * hidden unless Cloudflare needs the visitor to click or a check fails, which
 * `interactive` reports. Turnstile retries a failed check itself, so only a
 * setup error sets `failed`. A script that won't load, because Cloudflare is
 * down or blocked, sets `unavailable`. No `siteKey` renders nothing.
 */
function useTurnstile(siteKey: string | undefined) {
  const container = useRef<HTMLDivElement>(null);
  const widget = useRef<string | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [interactive, setInteractive] = useState(false);
  const [failed, setFailed] = useState(false);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    const element = container.current;

    if (!siteKey || !element) {
      return;
    }

    let cancelled = false;

    const render = async () => {
      try {
        await loadScript();

        if (cancelled || !window.turnstile) {
          return;
        }

        widget.current = window.turnstile.render(element, {
          sitekey: siteKey,
          action: ACTION,
          appearance: 'interaction-only',
          callback: setToken,
          'error-callback': (code) => {
            console.warn('Session: Turnstile error', code);

            if (SETUP_ERRORS.has(String(code))) {
              setFailed(true);
            } else {
              setInteractive(true);
            }

            return true;
          },
          'expired-callback': () => {
            return setToken(null);
          },
          'before-interactive-callback': () => {
            return setInteractive(true);
          },
        });
      } catch (error) {
        console.error('Session: Turnstile unavailable', error);
        if (!cancelled) {
          setUnavailable(true);
        }
      }
    };

    void render();

    return () => {
      cancelled = true;
      if (widget.current) {
        window.turnstile?.remove(widget.current);
        widget.current = null;
      }
    };
  }, [siteKey]);

  /** Tokens are single-use, so a rejected one needs a new challenge. */
  const reset = useCallback(() => {
    setToken(null);
    if (widget.current) {
      window.turnstile?.reset(widget.current);
    }
  }, []);

  return { container, token, interactive, failed, unavailable, reset };
}

export { useTurnstile };
