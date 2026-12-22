import React from 'react';

// Libraries
import classNames from 'classnames';

// Icons
import * as Tb from 'react-icons/tb';

// Components
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  HyperLink,
  Layout,
} from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

const PlanProgress: React.FunctionComponent = () => {
  const { t } = useTranslation('mcp');

  return (
    <Card is='li'>
      <Layout alignItems='center' justifyContent='center'>
        <div
          aria-hidden
          className={classNames(
            'kicl-aspect-ratio-video',
            'kicl-background-color-black-pure',
            'kicl-border-radius-sm',
            'kicl-color-white',
            'kicl-font-size-largest'
          )}
        >
          <Tb.TbProgressCheck />
        </div>
      </Layout>
      <CardHeader>
        <CardTitle is='h3'>
          <HyperLink to={t('plugins.url_plan_progress')}>
            {t('plugins.plan_progress')}
          </HyperLink>
        </CardTitle>
        <CardDescription>
          {t('plugins.plan_progress_description')}
        </CardDescription>
      </CardHeader>
    </Card>
  );
};

export { PlanProgress };
