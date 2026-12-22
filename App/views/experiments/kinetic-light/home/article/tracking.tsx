import React from 'react';

// Components
import { Details, Markdown, Text } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

const Tracking: React.FunctionComponent = () => {
  const { t } = useTranslation('kinetic-light');

  return (
    <Details heading='h3' summary={t('article.tracking.title')}>
      <Text is='p'>
        <Markdown>{t('article.tracking.session')}</Markdown>
      </Text>
      <Text is='p'>{t('article.tracking.allowance')}</Text>
    </Details>
  );
};

export { Tracking };
