import { useEffect, useState } from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

const TITLE = /^# .*\n+/;

/** The repository's README without its title, `null` when it didn't load and `undefined` until it has. */
const useReadme = () => {
  const { t } = useTranslation('mcp');
  const [readme, setReadme] = useState<string | null>();
  const url = t('plugins.url_plan_progress_readme');

  useEffect(() => {
    const controller = new AbortController();

    const load = async () => {
      try {
        const response = await fetch(url, { signal: controller.signal });

        setReadme(
          response.ok ? (await response.text()).replace(TITLE, '') : null
        );
      } catch {
        if (!controller.signal.aborted) {
          setReadme(null);
        }
      }
    };

    void load();

    return () => {
      controller.abort();
    };
  }, [url]);

  return readme;
};

export { useReadme };
