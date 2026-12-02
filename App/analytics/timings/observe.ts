import { page } from './page';

// Shifts less than a second apart, within five seconds, count as one burst.
const SHIFT_GAP_MS = 1000;
const SHIFT_WINDOW_MS = 5000;

// Layout Instability, and Event Timing's threshold, aren't in the DOM types yet.
type LayoutShift = PerformanceEntry & {
  value: number;
  hadRecentInput: boolean;
};
type Options = PerformanceObserverInit & { durationThreshold?: number };

const supported = (type: string) => {
  return PerformanceObserver.supportedEntryTypes?.includes(type) ?? false;
};

function observe(
  type: string,
  read: (entries: PerformanceEntryList) => void,
  options: Options = {}
) {
  if (!supported(type)) {
    return;
  }

  new PerformanceObserver((list) => {
    read(list.getEntries());
  }).observe({ type, buffered: true, ...options });
}

function paints() {
  observe('paint', (entries) => {
    page.fcp =
      entries.find(({ name }) => {
        return name === 'first-contentful-paint';
      })?.startTime ?? page.fcp;
  });

  observe('largest-contentful-paint', (entries) => {
    page.lcp = entries.at(-1)?.startTime ?? page.lcp;
  });
}

// Each interaction's longest event, by the interaction it belongs to.
function interactions() {
  observe(
    'event',
    (entries) => {
      (entries as PerformanceEventTiming[]).forEach(
        ({ interactionId, duration }) => {
          if (!interactionId) {
            return;
          }

          page.interactions.set(
            interactionId,
            Math.max(page.interactions.get(interactionId) ?? 0, duration)
          );
        }
      );
    },
    { durationThreshold: 16 }
  );
}

// The largest burst of shifts the visitor didn't cause, as Cumulative Layout Shift counts it.
function shifts() {
  observe('layout-shift', (entries) => {
    (entries as LayoutShift[]).forEach(
      ({ value, hadRecentInput, startTime }) => {
        if (hadRecentInput) {
          return;
        }

        const { shift } = page;
        const joins =
          shift.session > 0 &&
          startTime - shift.last < SHIFT_GAP_MS &&
          startTime - shift.first < SHIFT_WINDOW_MS;

        shift.session = joins ? shift.session + value : value;
        shift.first = joins ? shift.first : startTime;
        shift.last = startTime;
        shift.largest = Math.max(shift.largest, shift.session);
      }
    );
  });
}

export { interactions, paints, shifts, supported };
