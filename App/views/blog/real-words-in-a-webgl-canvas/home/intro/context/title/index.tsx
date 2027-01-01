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
import { TITLE_ID } from '@/views/blog/real-words-in-a-webgl-canvas/constants';

// Context
import { DocumentTitle } from '@/views/context';

const Title: React.FunctionComponent = () => {
  const { t } = useTranslation('blog');
  const inverse = useInverse();

  return (
    <>
      <DocumentTitle>{t('title', { context: 'webgl_words' })}</DocumentTitle>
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
        {t('title', { context: 'webgl_words' })}
      </Animated.Heading>
    </>
  );
};

export { Title };
