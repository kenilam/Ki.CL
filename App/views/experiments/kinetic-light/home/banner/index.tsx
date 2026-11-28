import React from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { Frame, Layout } from 'design/components';

// Context
import { Backdrop } from '@/views/experiments/kinetic-light/context';

// Partials
import { Generate } from './generate';
import { Header } from './header';
import { More } from './more';
import { Privacy } from './privacy';
import { SongsSheet } from './songs-sheet';

// Constants
import { CLASS_NAME as HOME } from '@/views/experiments/kinetic-light/home/constants';

const CLASS_NAME = `${HOME}__banner`;

const Banner: React.FunctionComponent = () => {
  return (
    <Layout alignContent='end' justifyContent='stretch' justifyItems='start'>
      <Frame grow>
        <section
          className={classNames(
            CLASS_NAME,
            'kicl--theme--dark',
            'kicl-position-relative'
          )}
        >
          <Backdrop />
          <Layout autoFlow='row' gap='wide' justifyItems='start'>
            <article
              className={classNames(
                `${CLASS_NAME}__words`,
                'kicl-padding-block-frame',
                'kicl-padding-inline-frame-columns-12',
                'kicl-position-relative',
                'kicl-z-index-raised'
              )}
            >
              <Header />
              <Generate />
              <Layout alignItems='center' autoFlow='column' gap='narrow'>
                <div>
                  <SongsSheet />
                  <Privacy />
                </div>
              </Layout>
              <More />
            </article>
          </Layout>
        </section>
      </Frame>
    </Layout>
  );
};

export { Banner };
