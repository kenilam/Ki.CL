import React from 'react';

// Components
import { Button, ListItem } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Context
import { useFactoryArmContext } from '@/views/experiments/factory-arm/home/context';

const Cancel: React.FunctionComponent = () => {
  const { t } = useTranslation('factory-arm');
  const { cancel } = useFactoryArmContext();

  return (
    <ListItem>
      <Button onClick={cancel} size='small' variant='secondary'>
        {t('start_over', { context: 'cancel' })}
      </Button>
    </ListItem>
  );
};

export { Cancel };
