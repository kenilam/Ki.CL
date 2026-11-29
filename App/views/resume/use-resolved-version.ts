import { useMemo } from 'react';

// Content
import { findVersion, resolve } from '@/views/resume/context';

// Hooks
import { useTranslation } from 'design/hooks';

const useResolvedVersion = (slug?: string) => {
  const translations = {
    common: useTranslation(),
    // The projects name experiments, nested from each one's own words.
    resume: useTranslation([
      'resume',
      'factory-arm',
      'image-agent',
      'tree-of-life',
    ]),
  };

  const found = findVersion(slug);

  return useMemo(() => {
    if (!found) {
      return undefined;
    }

    return resolve(
      found,
      // The default is what i18next shows anyway. Naming it tells the types
      // that a line need not have a wording for every version.
      (key, context) => {
        return translations.resume.t(key, { context, defaultValue: key });
      },
      (context) => {
        return translations.common.t('organisation', { context });
      }
    );
  }, [found, translations.common, translations.resume]);
};

export { useResolvedVersion };
