import { enqueue, flush } from '@/analytics/queue';
import * as observe from './observe';
import { page } from './page';

/*
 * The collector rounds every value, so layout shift, a score that is usually
 * under 1, travels in thousandths.
 */
const SHIFT_SCALE = 1000;

// The slowest interaction, letting one in fifty go, as Interaction to Next Paint does.
function slowest(): number | undefined {
  const durations = [...page.interactions.values()].sort((a, b) => {
    return b - a;
  });

  return durations[
    Math.min(durations.length - 1, Math.floor(durations.length / 50))
  ];
}

function send() {
  if (
    page.path === null ||
    page.sent ||
    document.visibilityState !== 'hidden'
  ) {
    return;
  }

  page.sent = true;

  const [navigation] = performance.getEntriesByType(
    'navigation'
  ) as PerformanceNavigationTiming[];
  const timings = {
    ttfb: navigation?.responseStart,
    fcp: page.fcp,
    lcp: page.lcp,
    inp: slowest(),
    cls: observe.supported('layout-shift')
      ? page.shift.largest * SHIFT_SCALE
      : undefined,
    mount: page.mount,
  };

  Object.entries(timings).forEach(([target, value]) => {
    if (value === undefined) {
      return;
    }

    enqueue({ type: 'timing', path: page.path ?? '', target, value });
  });

  void flush();
}

/**
 * Starts measuring the first page load, once: `mount` is now, the first time
 * the app renders in place of the HTML spinner. The rest come from the
 * browser's own observers. The largest paint, the slowest interaction and the
 * layout shift keep changing until the page is hidden, so everything is sent
 * then, once, in the batch the page sends anyway.
 */
function start(path: string) {
  if (page.path !== null) {
    return;
  }

  page.path = path;
  page.mount = performance.now();

  observe.paints();
  observe.interactions();
  observe.shifts();

  document.addEventListener('visibilitychange', send);
}

export { start };
