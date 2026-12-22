import React from 'react';

// Components
import { BackLink, Heading, Layout, Text } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import { Allowance } from '@/views/experiments/kinetic-light/context';

// Constants
import { PATH as EXPERIMENTS } from '@/views/experiments/constants';
import { PATH } from '@/views/experiments/kinetic-light/constants';

// Context
import { DocumentTitle } from '@/views/context';

const Header: React.FunctionComponent = () => {
  const translations = {
    common: useTranslation(),
    kineticLight: useTranslation('kinetic-light'),
  };

  return (
    <Layout autoFlow='row' gap='narrow' justifyItems='start'>
      <header>
        <BackLink
          label={translations.common.t('experiments')}
          to={{ pathname: `/${EXPERIMENTS}`, hash: PATH }}
        />
        <DocumentTitle>
          {translations.kineticLight.t('experiment')}
        </DocumentTitle>
        <Heading dense is='h1' lookLike='display'>
          {translations.kineticLight.t('experiment')}
        </Heading>
        <Text className='kicl-max-inline-size-columns-8' dense is='p'>
          {translations.kineticLight.t('description')}
        </Text>
        <Allowance />
      </header>
    </Layout>
  );
};

export { Header };
