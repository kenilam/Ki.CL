import React from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { Heading, Layout } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';
import { useInverse } from '@/views/use-inverse';

// Widgets
import { Background } from 'design/widgets';

// Constants
import { CLASS_NAME as ROOT } from '@/views/blog/gradient-text-over-a-canvas/home/article/blend/demo/constants';

// Styles
import './styles.scss';

const CLASS_NAME = `${ROOT}__stage`;

const Stage: React.FunctionComponent = () => {
  const { t } = useTranslation('gradient-text');
  const inverse = useInverse();

  return (
    <Layout justifyItems='center'>
      <div
        className={classNames(
          CLASS_NAME,
          'kicl-background-color-body',
          'kicl-inline-size-full',
          'kicl-overflow-hidden',
          'kicl-padding-block-extreme',
          'kicl-position-relative'
        )}
      >
        <Heading
          is='h3'
          lookLike='display'
          media={<Background className={inverse} />}
        >
          {t('demo.title')}
        </Heading>
      </div>
    </Layout>
  );
};

export { Stage };
