import React from 'react';

// Components
import { BackLink } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Constants
import { PATH as EXPERIMENTS } from '@/views/experiments/constants';
import { PATH } from '@/views/experiments/music-visualiser/constants';

type Props = Pick<React.ComponentProps<typeof BackLink>, 'className'>;

const Back: React.FunctionComponent<Props> = ({ className }) => {
  const { t } = useTranslation();

  return (
    <BackLink
      className={className}
      label={t('experiments')}
      to={{ pathname: `/${EXPERIMENTS}`, hash: PATH }}
    />
  );
};

export { Back };
