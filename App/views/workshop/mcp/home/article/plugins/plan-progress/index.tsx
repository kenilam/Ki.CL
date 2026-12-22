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

// Constants
import { PATH as WORKSHOP } from '@/views/workshop/constants';
import { PATH as MCP } from '@/views/workshop/mcp/constants';
import { PATH } from '@/views/workshop/mcp/plan-progress/constants';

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
          <HyperLink to={`/${WORKSHOP}/${MCP}/${PATH}`}>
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
