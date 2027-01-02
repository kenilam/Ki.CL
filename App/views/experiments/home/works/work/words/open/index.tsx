import React from 'react';

// Components
import { HyperLink, Text } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Context
import { useWorkContext } from '@/views/experiments/home/works/work/context';

const Open: React.FunctionComponent = () => {
  const { experiment } = useWorkContext();
  const translations = {
    common: useTranslation(),
    experiment: useTranslation(experiment.namespace),
    experiments: useTranslation('experiments'),
  };

  return (
    <HyperLink className='kicl-scroll-reveal' to={experiment.to}>
      {translations.common.t('action', { context: 'see_experience' })}
      <Text is='span' className='kicl-hidden'>
        {translations.experiments.t('action', {
          context: 'open_title',
          title: translations.experiment.t('experiment'),
        })}
      </Text>
    </HyperLink>
  );
};

export { Open };
