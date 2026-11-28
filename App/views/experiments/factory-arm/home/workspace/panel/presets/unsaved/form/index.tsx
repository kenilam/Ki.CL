import React from 'react';

// Components
import { Button, Input } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Context
import { useWorkspaceContext } from '@/views/experiments/factory-arm/home/workspace/context';

// Partials
import { useName } from './use-name';

const Form: React.FunctionComponent = () => {
  const { t } = useTranslation('factory-arm');
  const { next } = useWorkspaceContext();
  const { name, setName, submit } = useName();

  return (
    <form
      aria-label={t('label', { context: 'unsaved' })}
      className='kicl-inline-size-full'
      onSubmit={submit}
    >
      <Input
        aria-label={t('label', { context: 'preset_name' })}
        onChange={(event) => {
          return setName(event.currentTarget.value);
        }}
        placeholder={next}
        value={name}
      />
      <Button type='submit' size='small'>
        {t('action', { context: 'save' })}
      </Button>
    </form>
  );
};

export { Form };
