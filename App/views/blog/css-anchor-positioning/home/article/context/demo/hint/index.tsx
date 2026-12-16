import React from 'react';

// Components
import { Text } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Context
import { useDemoContext } from '@/views/blog/css-anchor-positioning/home/article/context/demo';

const Hint: React.FunctionComponent = () => {
  const { t } = useTranslation('anchor-positioning');
  const { hint } = useDemoContext();

  return (
    <Text id={hint} is='p' lookLike='small' variant='secondary'>
      {t('demo.hint')}
    </Text>
  );
};

export { Hint };
