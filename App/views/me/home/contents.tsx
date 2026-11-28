import React from 'react';

// Components
import { Card } from 'design/components';

// Views
import { useViewsContext } from '@/views/context';

// Partials
import { Delete } from './delete';
import { Form } from './form';
import { Header } from './header';

const Contents: React.FunctionComponent = () => {
  const { me } = useViewsContext();

  // The gate above only renders this for a signed-in user.
  if (!me) {
    return null;
  }

  return (
    <>
      <Card is='section' size='max' variant='secondary'>
        <Header />
        <Form />
      </Card>
      <Delete />
    </>
  );
};

export { Contents };
