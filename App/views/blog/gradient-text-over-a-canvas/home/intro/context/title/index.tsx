import React from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { Animated } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';
import { useInverse } from '@/views/use-inverse';

// Widgets
import { Background } from 'design/widgets';

// Constants
import { TITLE_ID } from '@/views/blog/gradient-text-over-a-canvas/constants';

// Context
import { DocumentTitle } from '@/views/context';

const Title: React.FunctionComponent = () => {
  const { t } = useTranslation('blog');
  const inverse = useInverse();

  return (
    <>
      <DocumentTitle>{t('title', { context: 'gradient_text' })}</DocumentTitle>
      <Animated.Heading
        className={classNames(
          'kicl-hyphens-auto',
          'kicl-overflow-wrap-break-word',
          'kicl-position-relative'
        )}
        easing='ease-expo-out'
        hold
        id={TITLE_ID}
        in
        is='h1'
        lookLike='display'
        media={<Background className={inverse} />}
        stagger={60}
      >
        {t('title', { context: 'gradient_text' })}
      </Animated.Heading>
    </>
  );
};

export { Title };
