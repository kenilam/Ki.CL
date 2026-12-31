import React from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { CodeBlock } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Views
import { Passage } from '@/views/context';

// Constants
import { SOURCE } from './constants';

const Design: React.FunctionComponent = () => {
  const { t } = useTranslation('architecture');

  return (
    <>
      <Passage>{t('article.config.design_intro')}</Passage>
      <CodeBlock
        className={classNames(
          'kicl-max-inline-size-columns-6',
          'kicl-scroll-reveal'
        )}
      >
        {SOURCE}
      </CodeBlock>
    </>
  );
};

export { Design };
