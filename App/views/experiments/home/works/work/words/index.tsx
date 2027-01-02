import React from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { Layout } from 'design/components';

// Hooks
import { useResponsive } from 'design/hooks';

// Context
import { useWorkContext } from '@/views/experiments/home/works/work/context';

// Partials
import { Description } from './description';
import { Numbering } from './numbering';
import { Open } from './open';
import { Title } from './title';

// Styles
import './styles.scss';

// Constants
import { CLASS_NAME } from './constants';

/** Over the picture's lower corner. In a narrow window only the top of it is, or it would cover the picture. */
const Words: React.FunctionComponent = () => {
  const { arrived, isOdd } = useWorkContext();
  const { isNarrow } = useResponsive();

  return (
    <Layout autoFlow='row' gap='narrow' justifyItems='start'>
      <article
        className={classNames(
          CLASS_NAME,
          {
            'is-arrived': arrived,
            'kicl-grid-column-1': !isNarrow,
            'kicl-grid-row-1': !isNarrow,
            'kicl-inline-size-columns-5': !isNarrow,
            'kicl-justify-self-end': !isNarrow && !isOdd,
            'is-below': isNarrow,
            'kicl-margin-inline-end-wide': isNarrow && isOdd,
            'kicl-margin-inline-start-wide': isNarrow && !isOdd,
            'kicl-padding': isNarrow,
            'kicl-padding-wide': !isNarrow,
          },
          'kicl-background-color-body',
          'kicl-position-relative'
        )}
      >
        <Numbering />
        <Title />
        <Description />
        <Open />
      </article>
    </Layout>
  );
};

export { Words };
