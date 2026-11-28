import React from 'react';

// Icons
import * as Tb from 'react-icons/tb';

// Components
import {
  ListItem,
  Select,
  SelectContent,
  SelectTrigger,
  SelectValue,
} from 'design/components';

// API
import type { KineticLightVoice } from 'api/client';

// Hooks
import { useTranslation } from 'design/hooks';

// Context
import { usePlayerContext } from '@/views/experiments/kinetic-light/song/player/context';

// Hooks
import { useSave } from '@/views/experiments/kinetic-light/song/player/use-save';

// Partials
import { Option } from './option';

// Constants
import { VOICES } from '@/views/experiments/kinetic-light/constants';

const Sound: React.FunctionComponent = () => {
  const save = useSave();
  const player = usePlayerContext();
  const { t } = useTranslation('kinetic-light');

  return (
    <ListItem>
      <Select
        aria-label={t('label', { context: 'voice' })}
        inline
        onValueChange={(value) => {
          return save('voice', value.toUpperCase() as KineticLightVoice);
        }}
        value={player.voice}
      >
        <SelectTrigger>
          <Tb.TbMusic aria-hidden />
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {VOICES.map((voice) => {
            return <Option key={voice} voice={voice} />;
          })}
        </SelectContent>
      </Select>
    </ListItem>
  );
};

export { Sound };
