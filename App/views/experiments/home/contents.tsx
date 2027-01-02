import React, { useId } from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { Heading, Layout, ScrollIndicator } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import { Background } from './background';
import { Inspiration } from './inspiration';
import { Works } from './works';

// Styles
import './styles.scss';

// Constants
import { PAGES } from '@/views/routes';
import { CLASS_NAME } from './constants';

// Context
import { HomeProvider } from './context';
import { DocumentTitle, Footer, Menu } from '@/views/context';

/** The experiments index, in normal flow: where the ideas come from, every experiment, then who made them. */
const Contents: React.FunctionComponent = () => {
  const translations = {
    common: useTranslation(),
    experiments: useTranslation('experiments'),
  };
  const titleId = useId();

  return (
    <HomeProvider>
      <ScrollIndicator />
      <Background>
        <Layout gap='none' justifyItems='stretch'>
          <section
            aria-labelledby={titleId}
            className={classNames(CLASS_NAME, 'kicl-inline-size-full')}
          >
            <DocumentTitle>
              {translations.common.t('experiments')}
            </DocumentTitle>
            <Heading className='kicl-hidden' id={titleId}>
              {translations.common.t('experiments')}
            </Heading>
            <Inspiration />
            <Works />
          </section>
        </Layout>
      </Background>
      <Footer
        lead={{
          label: translations.common.t('about'),
          title: translations.experiments.t('title', { context: 'about' }),
          to: PAGES.about,
        }}
      >
        <Menu />
      </Footer>
    </HomeProvider>
  );
};

export { Contents };
