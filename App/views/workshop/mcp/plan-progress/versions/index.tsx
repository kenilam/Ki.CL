import React from 'react';

// Components
import { Heading, Layout, Markdown } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Words
import WORDS from '@/locales/en-US/plan-progress.json';

const VERSIONS = Object.keys(WORDS.versions) as (keyof typeof WORDS.versions)[];

const Versions: React.FunctionComponent = () => {
  const translations = {
    mcp: useTranslation('mcp'),
    planProgress: useTranslation('plan-progress'),
  };

  return (
    <Layout gap='normal'>
      <section className='kicl-max-inline-size-columns-8'>
        <Heading is='h2'>{translations.mcp.t('plugins.versions')}</Heading>
        {VERSIONS.map((version) => {
          return (
            <Markdown key={version}>
              {translations.planProgress.t(`versions.${version}`)}
            </Markdown>
          );
        })}
      </section>
    </Layout>
  );
};

export { Versions };
