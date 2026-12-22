import React from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { Spinner, Status } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Context
import { useWrongContext } from '@/views/blog/ai-optimization/home/article/wrong/demo/context';

// Partials
import { Page } from './page';
import { Words } from './words';

// Constants
import { CLASS_NAME } from '@/views/blog/ai-optimization/home/article/wrong/demo/constants';

// Styles
import './styles.scss';

const Window: React.FunctionComponent = () => {
  const { t } = useTranslation('ai-optimization');
  const { choice, run } = useWrongContext();

  return (
    <div
      aria-hidden
      className={classNames(
        `${CLASS_NAME}__window`,
        `${CLASS_NAME}__window--${choice}`,
        'kicl-border-radius-md',
        'kicl-overflow-hidden'
      )}
      key={`${choice}-${run}`}
    >
      <div className={`${CLASS_NAME}__wait`} />
      <div className={`${CLASS_NAME}__busy`}>
        <Spinner position='inline' />
      </div>
      <Page />
      <div className={`${CLASS_NAME}__fault`}>
        <Status level='error' title={t('article.wrong.demo.error')} />
      </div>
      <Words />
    </div>
  );
};

export { Window };
