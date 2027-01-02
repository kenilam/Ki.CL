import React from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { Layout } from 'design/components';

// Views
import { Back, Links, Published, Slot, Tags } from '@/views/blog/context';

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

const Narrow: React.FunctionComponent = () => {
  return (
    <Layout autoFlow='row' gap='wide'>
      <div
        className={classNames(
          'kicl-grid-template-columns-shrink',
          'kicl-grid-template-rows-1fr-auto'
        )}
      >
        <Layout autoFlow='row' gap='normal' justifyItems='start'>
          <div
            className={classNames(
              'kicl-align-self-center',
              'kicl-grid-column-1',
              'kicl-scroll-leave-far'
            )}
          >
            <Slot look={LOOK} />
            <Back />
            <Title />
          </div>
        </Layout>
        <Layout autoFlow='row' gap='narrower' justifyItems='start'>
          <div
            className={classNames(
              'kicl-padding-inline-end-extreme',
              'kicl-scroll-leave-near'
            )}
          >
            <Published to={TO} />
            <Lead />
            <Tags to={TO} />
            <Links to={TO} />
          </div>
        </Layout>
      </div>
    </Layout>
  );
};

export { Narrow };
