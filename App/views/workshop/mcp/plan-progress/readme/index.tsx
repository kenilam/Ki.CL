import React from 'react';

// Components
import { Layout, Markdown } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Words
import WORDS from '@/locales/en-US/plan-progress.json';

const SECTIONS = Object.keys(WORDS.readme) as (keyof typeof WORDS.readme)[];

/** The repository's README, a section at a time in the order the English file has them. */
const Readme: React.FunctionComponent = () => {
  const { t } = useTranslation('plan-progress');

  return (
    <Layout gap='normal'>
      <section className='kicl-max-inline-size-columns-8'>
        {SECTIONS.map((section) => {
          return <Markdown key={section}>{t(`readme.${section}`)}</Markdown>;
        })}
      </section>
    </Layout>
  );
};

export { Readme };
