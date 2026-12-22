import React from 'react';

// Components
import { CodeBlock, Text } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Constants
import { SHELL } from './constants';

const Held: React.FunctionComponent = () => {
  const { t } = useTranslation('ai-optimization');

  return (
    <>
      <Text is='span' lookLike='small' variant='secondary'>
        {t('article.got.demo.held')}
      </Text>
      <CodeBlock language='markup'>{SHELL}</CodeBlock>
    </>
  );
};

export { Held };
