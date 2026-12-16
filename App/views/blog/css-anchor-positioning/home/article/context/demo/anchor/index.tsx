import React from 'react';

// Libraries
import classNames from 'classnames';

// Icons
import * as Tb from 'react-icons/tb';

// Components
import { Button } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Hooks
import { useDrag } from './drag';

// Context
import { useDemoContext } from '@/views/blog/css-anchor-positioning/home/article/context/demo';

const Anchor: React.FunctionComponent = () => {
  const { t } = useTranslation('anchor-positioning');
  const { choice, hint } = useDemoContext();
  const drag = useDrag();

  return (
    <Button
      {...drag}
      after={<Tb.TbChevronDown aria-hidden />}
      aria-describedby={hint}
      aria-keyshortcuts='ArrowUp ArrowDown ArrowLeft ArrowRight'
      className={classNames('button', drag.className)}
      size='small'
      variant='secondary'
    >
      {choice ? t('demo.picked', { animal: t(choice) }) : t('demo.button')}
    </Button>
  );
};

export { Anchor };
