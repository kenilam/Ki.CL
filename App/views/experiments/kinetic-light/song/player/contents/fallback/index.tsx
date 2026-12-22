import React from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { Heading, HyperLink, Text } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Context
import { useSongContext } from '@/views/experiments/kinetic-light/song/context';

// Constants
import {
  CLASS_NAME as VIEW,
  toPath,
} from '@/views/experiments/kinetic-light/constants';

// Context
import { DocumentTitle, NotFound } from '@/views/context';

const CLASS_NAME = `${VIEW}__player__fallback`;

const Fallback: React.FunctionComponent = () => {
  const { song } = useSongContext();
  const { t } = useTranslation('kinetic-light');

  if (!song) {
    return <NotFound />;
  }

  return (
    <article
      className={classNames(
        CLASS_NAME,
        'kicl-margin-inline-auto',
        'kicl-max-inline-size-columns-6',
        'kicl-padding-block-end-frame',
        'kicl-padding-block-start-header',
        'kicl-padding-inline-frame'
      )}
    >
      <DocumentTitle>{t('experiment')}</DocumentTitle>
      <Heading dense is='h1' lookLike='display'>
        {t('experiment')}
      </Heading>
      <Text is='p' variant='secondary' className='kicl-margin-block-end'>
        {song.failure ?? t('status', { context: 'waiting' })}
      </Text>
      <HyperLink lookLikeButton to={toPath()}>
        {t('action', { context: 'choose' })}
      </HyperLink>
    </article>
  );
};

export { Fallback };
