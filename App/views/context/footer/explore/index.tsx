import React from 'react';

import classNames from 'classnames';

import { HyperLink, Layout, Text } from 'design/components';
import { useTranslation } from 'design/hooks';

import { PAGES } from '@/views/routes';

import { useInverse } from '@/views/use-inverse';

import { Title } from './title';

import { CLASS_NAME } from './constants';

type Lead = {
  label: string;
  title: string;
  to: string;
};

type Props = { lead?: Lead };

const Explore: React.FunctionComponent<Props> = ({ lead }) => {
  const translations = {
    common: useTranslation(),
    home: useTranslation('home'),
  };
  const { label, title, to } = lead ?? {
    label: translations.common.t('experiments'),
    title: translations.home.t('explore'),
    to: PAGES.experiments,
  };
  const inverse = useInverse();

  return (
    <section
      className={classNames(
        CLASS_NAME,
        inverse,
        'kicl-background-color-body',
        'kicl-inline-size-full',
        'kicl-padding-block-extreme',
        'kicl-padding-inline-frame-columns-12'
      )}
    >
      <Layout autoFlow='row' gap='normal'>
        <HyperLink
          className={classNames('kicl-display-grid', 'kicl-inline-size-full')}
          to={to}
          unstyled
        >
          <Text
            className={classNames(
              'kicl-font-family-mono',
              'kicl-scroll-enter-near'
            )}
            is='span'
            lookLike='small'
            variant='secondary'
          >
            {label}
          </Text>
          <Title>{title}</Title>
        </HyperLink>
      </Layout>
    </section>
  );
};

export { Explore, type Lead };
