import React from 'react';

// Components
import { BackLink, Heading, HyperLink, Text } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Constants
import { PATH as EXPERIMENTS } from '@/views/experiments/constants';
import {
  PATH,
  ROOT_NODE_ID,
  toPath,
} from '@/views/experiments/tree-of-life/constants';
import { TITLE_CLASS_NAME } from '@/views/experiments/tree-of-life/context';

// Context
import { DocumentTitle } from '@/views/context';

const Intro: React.FunctionComponent = () => {
  const translations = {
    common: useTranslation(),
    treeOfLife: useTranslation('tree-of-life'),
  };

  return (
    <>
      <BackLink
        label={translations.common.t('experiments')}
        to={{ pathname: `/${EXPERIMENTS}`, hash: PATH }}
      />
      <DocumentTitle>{translations.treeOfLife.t('experiment')}</DocumentTitle>
      <Heading className={TITLE_CLASS_NAME} dense is='h1' lookLike='display'>
        {translations.treeOfLife.t('experiment')}
      </Heading>
      <Text className='kicl-max-inline-size-columns-8' is='p'>
        {translations.treeOfLife.t('description')}
      </Text>
      <HyperLink
        className='kicl-margin-block-start-narrow'
        level='confirm'
        lookLikeButton
        to={toPath(ROOT_NODE_ID)}
        size='small'
      >
        {translations.common.t('action', { context: 'see_experience' })}
      </HyperLink>
    </>
  );
};

export { Intro };
