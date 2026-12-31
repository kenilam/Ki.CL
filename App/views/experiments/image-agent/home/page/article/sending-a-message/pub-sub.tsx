import React from 'react';

// Components
import { Heading } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Views
import { Passage } from '@/views/context';

const PubSub: React.FunctionComponent = () => {
  const { t } = useTranslation('image-agent');

  return (
    <>
      <Heading is='h4' lookLike='h2'>
        {t('article.sending.title', { context: 'pub_sub' })}
      </Heading>
      <Passage>{t('article.sending.pub_sub')}</Passage>
      <Passage>{t('article.sending.broker')}</Passage>
    </>
  );
};

export { PubSub };
