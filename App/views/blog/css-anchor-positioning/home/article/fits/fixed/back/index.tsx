import React from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { BackLink } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Constants
import { PATH as EXPERIMENTS } from '@/views/experiments/constants';
import { PATH as ARM } from '@/views/experiments/factory-arm/constants';

const Back: React.FunctionComponent = () => {
  const { t } = useTranslation();

  return (
    <BackLink
      className={classNames(
        'back',
        'kicl-position-absolute',
        'kicl-inset-block-end',
        'kicl-inset-inline-center'
      )}
      label={t('experiments')}
      to={{ pathname: `/${EXPERIMENTS}`, hash: ARM }}
    />
  );
};

export { Back };
