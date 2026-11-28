import React, { useId } from 'react';

// Components
import { ListItem, Switch, Text } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Context
import { useWorkspaceContext } from '@/views/experiments/factory-arm/home/workspace/context';

const SecondStack: React.FunctionComponent = () => {
  const { t } = useTranslation('factory-arm');
  const { draft, setDraft } = useWorkspaceContext();
  const id = useId();

  return (
    <ListItem
      alignItems='center'
      autoFlow='column'
      frames='1fr--max-content'
      gap='narrow'
    >
      <Text id={id} is='span'>
        {t('label', { context: 'second_stack' })}
      </Text>
      <Switch
        aria-labelledby={id}
        checked={draft.stacks === 2}
        onCheckedChange={(checked) => {
          return setDraft({ ...draft, stacks: checked ? 2 : 1 });
        }}
      />
    </ListItem>
  );
};

export { SecondStack };
