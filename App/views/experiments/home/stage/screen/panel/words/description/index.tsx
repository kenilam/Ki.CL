import React from 'react';

// Components
import { Text } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Context
import { useScreenContext } from '@/views/experiments/home/stage/screen/context';

const Description: React.FunctionComponent = () => {
  const { experiment } = useScreenContext();
  const { t } = useTranslation(experiment.namespace);

  return (
    <Text className='kicl-max-inline-size-columns-8' dense is='p'>
      {t('description')}
    </Text>
  );
};

export { Description };
