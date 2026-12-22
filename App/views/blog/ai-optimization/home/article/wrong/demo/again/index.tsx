import React from 'react';

// Icons
import * as Tb from 'react-icons/tb';

// Components
import { Button } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Context
import { useWrongContext } from '@/views/blog/ai-optimization/home/article/wrong/demo/context';

const Again: React.FunctionComponent = () => {
  const { t } = useTranslation('ai-optimization');
  const { again } = useWrongContext();

  return (
    <Button
      before={<Tb.TbReload aria-hidden />}
      className='kicl-justify-self-start'
      display={false}
      onClick={again}
      size='small'
      variant='secondary'
    >
      {t('article.wrong.demo.again')}
    </Button>
  );
};

export { Again };
