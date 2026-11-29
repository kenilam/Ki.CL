import React from 'react';

// Components
import { Heading } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Context
import { useScreenContext } from '@/views/experiments/home/stage/screen/context';

// Previews
import { TREE_OF_LIFE_TITLE_CLASS_NAME } from '@/views/previews';

const Title: React.FunctionComponent = () => {
  const { experiment } = useScreenContext();
  const { t } = useTranslation(experiment.namespace);

  return (
    <Heading
      className={
        experiment.plate === 'tree-of-life'
          ? TREE_OF_LIFE_TITLE_CLASS_NAME
          : undefined
      }
      dense
      is='h2'
      lookLike='display'
    >
      {t('experiment')}
    </Heading>
  );
};

export { Title };
