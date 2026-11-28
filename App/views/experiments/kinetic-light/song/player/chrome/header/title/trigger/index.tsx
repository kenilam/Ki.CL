import React from 'react';

// Icons
import * as Tb from 'react-icons/tb';

// Components
import { Button, Heading, PopoverTrigger, Spinner } from 'design/components';

// Context
import { useKineticLightContext } from '@/views/experiments/kinetic-light/context';
import { usePieceContext } from '@/views/experiments/kinetic-light/song/context';

const Trigger: React.FunctionComponent = () => {
  const { piece } = usePieceContext();
  const generate = useKineticLightContext();

  return (
    <Heading dense is='h1'>
      <PopoverTrigger asChild>
        <Button
          after={
            generate.busy ? (
              <Spinner className='kicl-font-size' position='inline' />
            ) : (
              <Tb.TbChevronDown aria-hidden className='kicl-font-size' />
            )
          }
          unstyled
        >
          {piece.title}
        </Button>
      </PopoverTrigger>
    </Heading>
  );
};

export { Trigger };
