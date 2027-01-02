import React from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { Layout } from 'design/components';

// Views
import { Back, Links, Published, Tags } from '@/views/blog/context';

// Partials
import {
  Lead,
  Title,
} from '@/views/blog/why-the-first-request-came-back-in-english/home/intro/context';

// Constants
import {
  LOOK,
  TO,
} from '@/views/blog/why-the-first-request-came-back-in-english/constants';

const Default: React.FunctionComponent = () => {
  return (
    <Layout autoFlow='column' frames='1fr--5fr--6fr' gap='wide'>
      <div
        className={classNames(
          'kicl-grid-template-rows-1fr-auto',
          'kicl-text-align-end'
        )}
      >
        <Layout autoFlow='row' gap='normal' justifyItems='end'>
          <div
            className={classNames(
              'kicl-align-self-center',
              'kicl-grid-column-2',
              'kicl-min-inline-size-0',
              'kicl-scroll-leave-far'
            )}
          >
            <Back />
            <Title />
          </div>
        </Layout>
        <Layout autoFlow='row' gap='narrower' justifyItems='start'>
          <div
            className={classNames(
              'kicl-grid-column-3',
              'kicl-grid-row-2',
              'kicl-scroll-leave-near',
              'kicl-text-align-start'
            )}
          >
            <Published to={TO} />
            <Lead />
            <Tags to={TO} />
            <Links to={TO} />
          </div>
        </Layout>
        <div
          aria-hidden
          className={classNames('kicl-grid-column-3', 'kicl-grid-row-1')}
          data-look={LOOK}
        />
      </div>
    </Layout>
  );
};

export { Default };
