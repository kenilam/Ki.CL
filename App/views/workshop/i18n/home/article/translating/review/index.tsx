import React from 'react';

// Components
import { Markdown, Text } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import { Loop } from './loop';

const Review: React.FunctionComponent = () => {
  const { t } = useTranslation('internationalisation');

  return (
    <>
      <Text is='p'>{t('article.translating.review')}</Text>
      <Text is='p'>
        <Markdown>{t('article.translating.review_loop')}</Markdown>
      </Text>
      <Loop />
      <Text is='p'>{t('article.translating.review_fixes')}</Text>
      <Text is='p'>{t('article.translating.review_test')}</Text>
    </>
  );
};

export { Review };
