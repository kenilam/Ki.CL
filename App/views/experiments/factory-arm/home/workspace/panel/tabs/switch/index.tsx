import React from 'react';

// Components
import { Segmented, SegmentedItem } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Context
import { useWorkspaceContext } from '@/views/experiments/factory-arm/home/workspace/context';

// Partials

// Constants
import { TABS } from '@/views/experiments/factory-arm/home/workspace/panel/tabs/constants';

/** Switches the panel between presets and the manual setup. */
const Switch: React.FunctionComponent = () => {
  const { t } = useTranslation('factory-arm');
  const { setTab, tab } = useWorkspaceContext();

  return (
    <Segmented
      aria-label={t('setup')}
      onValueChange={(value) => {
        setTab(value as (typeof TABS)[number]);
      }}
      value={tab}
    >
      {TABS.map((name) => {
        return (
          <SegmentedItem key={name} value={name}>
            {t('tab', { context: name })}
          </SegmentedItem>
        );
      })}
    </Segmented>
  );
};

export { Switch };
