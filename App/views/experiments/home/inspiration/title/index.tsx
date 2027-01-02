import React from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { Animated } from 'design/components';

// Hooks
import { useResponsive, useTranslation } from 'design/hooks';
import { useEntered } from '@/views/use-entered';
import { useInverse } from '@/views/use-inverse';

// Context
import { useHomeContext } from '@/views/experiments/home/context';

// Widgets
import { Background } from 'design/widgets';

// Constants
import { TITLE_ID } from '@/views/experiments/home/inspiration/constants';

const Title: React.FunctionComponent = () => {
  const { t } = useTranslation('experiments');
  const { isNarrow, isWider } = useResponsive();
  const inverse = useInverse();
  const { ready } = useHomeContext();
  const { entered, ref } = useEntered<HTMLHeadingElement>();

  return (
    <Animated.Heading
      className={classNames(
        'kicl-align-self-center',
        'kicl-overflow-wrap-break-word',
        {
          'kicl-grid-column-2': !isNarrow && !isWider,
          'kicl-hyphens-auto': isNarrow,
        }
      )}
      hold
      id={TITLE_ID}
      in={entered && ready}
      is='h2'
      lookLike='display'
      media={<Background className={inverse} />}
      ref={ref}
      stagger={80}
    >
      {t('title', { context: 'inspiration' })}
    </Animated.Heading>
  );
};

export { Title };
