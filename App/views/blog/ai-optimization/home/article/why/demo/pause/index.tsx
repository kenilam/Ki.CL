import React from 'react';

// Libraries
import * as Tb from 'react-icons/tb';

// Components
import { Button } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Context
import { useWhyContext } from '@/views/blog/ai-optimization/home/article/why/demo/context';

const ICONS = {
  pause: <Tb.TbPlayerPauseFilled aria-hidden />,
  play: <Tb.TbPlayerPlayFilled aria-hidden />,
};

const Pause: React.FunctionComponent = () => {
  const { t } = useTranslation();
  const { paused, setPaused } = useWhyContext();
  const action = paused ? 'play' : 'pause';

  return (
    <Button
      aria-label={t('action', { context: action })}
      onClick={() => {
        setPaused(!paused);
      }}
      size='large'
      variant='ghost'
    >
      {ICONS[action]}
    </Button>
  );
};

export { Pause };
