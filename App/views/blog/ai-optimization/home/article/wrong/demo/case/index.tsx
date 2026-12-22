import React from 'react';

// Components
import { Text } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';
import { useCycle } from '@/views/blog/ai-optimization/home/article/context';

// Context
import { useWrongContext } from '@/views/blog/ai-optimization/home/article/wrong/demo/context';

// Constants
import { CASES } from '@/views/blog/ai-optimization/home/article/wrong/demo/constants';

/** Long enough for the three-second rule to show the words before the next case. */
const PERIOD = 5500;

const Case: React.FunctionComponent = () => {
  const { t } = useTranslation('ai-optimization');
  const { paused, choice, setChoice } = useWrongContext();
  const { ref } = useCycle<typeof choice, HTMLElement>({
    paused,
    period: PERIOD,
    set: setChoice,
    value: choice,
    values: CASES,
  });

  return (
    <Text is='p' ref={ref} role='status'>
      {t(`article.wrong.demo.story.${choice}`)}
    </Text>
  );
};

export { Case };
