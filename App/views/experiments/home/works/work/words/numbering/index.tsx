import React from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { Animated } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Context
import { useWorkContext } from '@/views/experiments/home/works/work/context';

const Numbering: React.FunctionComponent = () => {
  const { t } = useTranslation('experiments');
  const { arrived, number, slide } = useWorkContext();

  return (
    <Animated.Text
      duration='fast'
      hold
      in={arrived}
      property={slide}
      stagger={40}
      is='p'
      dense
      lookLike='small'
      variant='secondary'
      className={classNames(
        'kicl-letter-spacing',
        'kicl-text-transform-uppercase'
      )}
    >
      {t('number', { number })}
    </Animated.Text>
  );
};

export { Numbering };
