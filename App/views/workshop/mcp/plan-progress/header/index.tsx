import React from 'react';

// Icons
import * as Tb from 'react-icons/tb';

// Components
import { Heading, HyperLink, Layout, Text } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Constants
import { TITLE_ID } from '@/views/workshop/mcp/plan-progress/constants';

// Context
import { DocumentTitle } from '@/views/context';

const Header: React.FunctionComponent = () => {
  const translations = {
    common: useTranslation(),
    mcp: useTranslation('mcp'),
  };

  return (
    <Layout gap='normal'>
      <header>
        <DocumentTitle>
          {translations.mcp.t('plugins.plan_progress')}
        </DocumentTitle>
        <Heading id={TITLE_ID} lookLike='display'>
          {translations.mcp.t('plugins.plan_progress')}
        </Heading>
        <Text>
          <HyperLink
            before={<Tb.TbBrandGithub aria-hidden />}
            lookLikeButton
            to={translations.mcp.t('plugins.url_plan_progress')}
            variant='secondary'
          >
            {translations.common.t('github')}
          </HyperLink>
        </Text>
        <Text className='kicl-max-inline-size-columns-8' lookLike='h3'>
          {translations.mcp.t('plugins.plan_progress_description')}
        </Text>
      </header>
    </Layout>
  );
};

export { Header };
