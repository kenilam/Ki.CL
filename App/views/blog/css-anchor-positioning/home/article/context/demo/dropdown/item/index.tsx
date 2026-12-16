import React from 'react';

// Components
import { Button } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Context
import { useDemoContext } from '@/views/blog/css-anchor-positioning/home/article/context/demo';

// Constants
import type { Choice } from '@/views/blog/css-anchor-positioning/home/article/context/demo/choice-context';

type Props = { item: Choice };

const Item: React.FunctionComponent<Props> = ({ item }) => {
  const { t } = useTranslation('anchor-positioning');
  const { choice, setChoice } = useDemoContext();

  return (
    <Button
      aria-pressed={choice === item}
      className='kicl-inline-size-full'
      justifyContent='start'
      onClick={() => {
        setChoice(item);
      }}
      size='small'
      variant='ghost'
    >
      {t(item)}
    </Button>
  );
};

export { Item };
