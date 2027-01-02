import React from 'react';

// Components
import { Animated } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Context
import { useWorkContext } from '@/views/experiments/home/works/work/context';

const Description: React.FunctionComponent = () => {
  const { arrived, experiment, slide } = useWorkContext();
  const { t } = useTranslation(experiment.namespace);

  return (
    <Animated.Text
      duration='fast'
      hold
      in={arrived}
      property={slide}
      stagger={10}
      dense
    >
      {t('description')}
    </Animated.Text>
  );
};

export { Description };
