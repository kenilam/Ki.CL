import React from 'react';

// Components
import { Animated, Animation, Heading } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Context
import { useWorkContext } from '@/views/experiments/home/works/work/context';

// Previews
import { TREE_OF_LIFE_TITLE_CLASS_NAME } from '@/views/previews';

const Title: React.FunctionComponent = () => {
  const { arrived, experiment, slide } = useWorkContext();
  const { t } = useTranslation(experiment.namespace);

  if (experiment.plate === 'tree-of-life') {
    // Its letters are cut out of a picture, which Chrome doesn't draw through words that move on their own.
    return (
      <Animation duration='fast' hold in={arrived} property={slide}>
        <Heading className={TREE_OF_LIFE_TITLE_CLASS_NAME} dense is='h2'>
          {t('experiment')}
        </Heading>
      </Animation>
    );
  }

  return (
    <Animated.Heading
      dense
      duration='fast'
      hold
      in={arrived}
      is='h2'
      property={slide}
      stagger={40}
    >
      {t('experiment')}
    </Animated.Heading>
  );
};

export { Title };
