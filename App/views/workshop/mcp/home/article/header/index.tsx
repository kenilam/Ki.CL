import React from 'react';

// Components
import { Heading, Layout, Markdown, Text } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Constants
import { TITLE_ID } from '@/views/workshop/mcp/constants';

// Context
import { DocumentTitle } from '@/views/context';

const Header: React.FunctionComponent = () => {
  const translations = {
    common: useTranslation(),
    mcp: useTranslation('mcp'),
    workshop: useTranslation('workshop'),
  };

  return (
    <Layout gap='normal'>
      <header>
        <DocumentTitle>{translations.common.t('mcp')}</DocumentTitle>
        <Heading id={TITLE_ID} lookLike='display'>
          {translations.common.t('mcp')}
        </Heading>
        <Text className='kicl-max-inline-size-columns-8' lookLike='h3'>
          {translations.workshop.t('description', { context: 'mcp' })}
        </Text>
        <Text className='kicl-max-inline-size-columns-8'>
          <Markdown>{translations.mcp.t('intro')}</Markdown>
        </Text>
      </header>
    </Layout>
  );
};

export { Header };
