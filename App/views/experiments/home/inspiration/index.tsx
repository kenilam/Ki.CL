import React from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { Layout } from 'design/components';

// Hooks
import { useResponsive } from 'design/hooks';

// Partials
import { Title } from './title';

// Constants
import { CLASS_NAME, TITLE_ID } from './constants';

const FRAMES = {
  true: '6fr--6fr',
  false: '1fr--5fr--6fr',
} as const;

/** The opening screen: the title up to the centre line, as on the about page, and the rods beside it. */
const Inspiration: React.FunctionComponent = () => {
  const { isNarrow, isWider } = useResponsive();

  return (
    <Layout
      autoFlow={isNarrow ? 'row' : 'column'}
      frames={isNarrow ? undefined : FRAMES[String(isWider)]}
      gap='wide'
    >
      <section
        aria-labelledby={TITLE_ID}
        className={classNames(
          CLASS_NAME,
          'kicl-min-block-size-screen',
          'kicl-padding-block-extreme',
          'kicl-padding-inline-frame-columns-12',
          { 'kicl-text-align-end': !isNarrow && !isWider }
        )}
      >
        <Title />
      </section>
    </Layout>
  );
};

export { Inspiration };
