import React from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { Badge, Layout, ListItem, Text } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Context
import { useWhyContext } from '@/views/blog/ai-optimization/home/article/why/demo/context';

// Constants
import {
  CLASS_NAME,
  READERS,
  STEPS,
} from '@/views/blog/ai-optimization/home/article/why/demo/constants';

// Styles
import './styles.scss';

type Props = { step: (typeof STEPS)[number] };

const STATES = ['unreached', 'stopped', 'passed'] as const;

const LEVELS = {
  passed: 'confirm',
  stopped: 'error',
  unreached: 'neutral',
} as const;

const Step: React.FunctionComponent<Props> = ({ step }) => {
  const { t } = useTranslation('ai-optimization');
  const { reader } = useWhyContext();
  const state = STATES[Math.sign(READERS[reader] - STEPS.indexOf(step)) + 1];

  return (
    <Layout
      alignItems='center'
      display='flex'
      gap='narrow'
      justifyContent='space-between'
      wrap
    >
      <ListItem
        className={classNames(
          `${CLASS_NAME}__step`,
          `${CLASS_NAME}__step--${state}`,
          'kicl-border-radius-md',
          'kicl-padding-narrow'
        )}
      >
        <Text is='span'>{t(`article.why.demo.steps.${step}`)}</Text>
        <Badge level={LEVELS[state]} size='small'>
          {t(`article.why.demo.states.${state}`)}
        </Badge>
      </ListItem>
    </Layout>
  );
};

export { Step };
