import React from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { Checkbox, Layout, Text } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import { Icons } from './icons';

// Constants
import { CLASS_NAME } from './constants';

// Styles
import './styles.scss';

const Demo: React.FunctionComponent = () => {
  const { t } = useTranslation('icon-variables');

  return (
    <Layout autoFlow='row' gap='normal'>
      <figure
        aria-label={t('demo.label')}
        className={classNames(
          CLASS_NAME,
          'kicl-border-radius-md',
          'kicl-padding',
          'kicl-scroll-reveal'
        )}
      >
        <Icons />
        <Checkbox defaultChecked>{t('article.mask.demo.toggle')}</Checkbox>
        <figcaption>
          <Text is='p' lookLike='small' variant='secondary'>
            {t('article.mask.demo.caption')}
          </Text>
        </figcaption>
      </figure>
    </Layout>
  );
};

export { Demo };
