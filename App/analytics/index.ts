import { useClicks } from './use-clicks';
import { usePage } from './use-page';
import { useTimings } from './use-timings';

/*
 * Global Privacy Control is how a browser says "do not track me". It is not
 * in the DOM types yet.
 */
const optedOut = () => {
  return (
    (navigator as Navigator & { globalPrivacyControl?: boolean })
      .globalPrivacyControl === true
  );
};

/**
 * Page views, engaged time, scroll depth, clicks and the first load's timings,
 * sent to `/collect`. No cookies and nothing stored in the browser.
 */
function useAnalytics(path: string) {
  const enabled = !optedOut();

  usePage(enabled ? path : null);
  useTimings(enabled ? path : null);
  useClicks(enabled);
}

export { useAnalytics };
