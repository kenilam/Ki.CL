import React from 'react';

// Components
import { BackLink } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Constants
import { toPath as toExperimentsPath } from '@/views/experiments/constants';
import { PATH } from '@/views/experiments/color-swatches/constants';

type Props = Pick<React.ComponentProps<typeof BackLink>, 'className'>;

const Back: React.FunctionComponent<Props> = ({ className }) => {
  const { t } = useTranslation();

  return (
    <BackLink
      className={className}
      label={t('experiments')}
      to={toExperimentsPath(PATH)}
    />
  );
};

export { Back };
