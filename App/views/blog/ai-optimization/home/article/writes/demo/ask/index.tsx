import React from 'react';

// Icons
import * as Tb from 'react-icons/tb';

// Components
import { Button, Text } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Context
import { useWritesContext } from '@/views/blog/ai-optimization/home/article/writes/demo/context';

const Ask: React.FunctionComponent = () => {
  const { t } = useTranslation('ai-optimization');
  const { ask, asking, failed } = useWritesContext();

  return (
    <>
      <Button
        before={<Tb.TbRobot aria-hidden />}
        busy={asking}
        className='kicl-justify-self-start'
        disabled={asking}
        display={false}
        onClick={() => {
          void ask();
        }}
        size='small'
        variant='secondary'
      >
        {t('article.writes.demo.ask')}
      </Button>
      {failed ? (
        <Text is='p' level='error' role='alert'>
          {t('article.writes.demo.failed')}
        </Text>
      ) : null}
    </>
  );
};

export { Ask };
