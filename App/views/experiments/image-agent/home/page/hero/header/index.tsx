import React from 'react';

// Components
import { BackLink, Heading, Layout, Text } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Constants
import { PATH as EXPERIMENTS } from '@/views/experiments/constants';
import { PATH } from '@/views/experiments/image-agent/constants';

// Context
import { DocumentTitle } from '@/views/context';

/** The start page's title and a line about it. */
const Header: React.FunctionComponent = () => {
  const translations = {
    common: useTranslation(),
    imageAgent: useTranslation('image-agent'),
  };

  return (
    <Layout autoFlow='row' gap='narrow' justifyItems='start'>
      <header>
        <BackLink
          label={translations.common.t('experiments')}
          to={{ pathname: `/${EXPERIMENTS}`, hash: PATH }}
        />
        <DocumentTitle>{translations.imageAgent.t('experiment')}</DocumentTitle>
        <Heading dense is='h1' lookLike='display'>
          {translations.imageAgent.t('experiment')}
        </Heading>
        <Text className='kicl-max-inline-size-columns-8' dense is='p'>
          {translations.imageAgent.t('description')}
        </Text>
      </header>
    </Layout>
  );
};

export { Header };
