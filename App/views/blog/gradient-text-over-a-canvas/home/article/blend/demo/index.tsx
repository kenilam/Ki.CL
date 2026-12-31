import React from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { Layout, Switch, Text } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import { Stage } from './stage';

// Constants
import { CLASS_NAME } from './constants';

// Styles
import './styles.scss';

const Demo: React.FunctionComponent = () => {
  const { t } = useTranslation('gradient-text');

  return (
    <Layout autoFlow='row' gap='normal' justifyItems='start'>
      <figure
        aria-label={t('demo.label')}
        className={classNames(
          CLASS_NAME,
          'kicl-border-radius-md',
          'kicl-padding',
          'kicl-scroll-reveal'
        )}
      >
        <Stage />
        <Switch defaultChecked>{t('demo.blend')}</Switch>
        <figcaption>
          <Text is='p' lookLike='small' variant='secondary'>
            {t('demo.caption')}
          </Text>
        </figcaption>
      </figure>
    </Layout>
  );
};

export { Demo };
