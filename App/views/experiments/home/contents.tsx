import React, { useId } from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { Heading, Layout, ScrollIndicator } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import { More } from './more';
import { Stage } from './stage';

// Styles
import './styles.scss';

// Constants
import { CLASS_NAME } from './constants';

// Context
import { DocumentTitle } from '@/views/context';

/**
 * The experiments index: a pinned stage of full-screen panels, then a
 * closing section in normal flow.
 */
const Contents: React.FunctionComponent = () => {
  const { t } = useTranslation();
  const titleId = useId();

  return (
    <Layout gap='none' justifyItems='stretch'>
      <section
        aria-labelledby={titleId}
        className={classNames(CLASS_NAME, 'kicl-inline-size-full')}
      >
        <DocumentTitle>{t('experiments')}</DocumentTitle>
        <Heading className='kicl-hidden' id={titleId}>
          {t('experiments')}
        </Heading>
        <ScrollIndicator />
        <Stage />
        <More />
      </section>
    </Layout>
  );
};

export { Contents };
