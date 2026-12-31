import React from 'react';

import classNames from 'classnames';

import * as Tb from 'react-icons/tb';

import { HyperLink } from 'design/components';
import { useTranslation } from 'design/hooks';

import { PAGES } from '@/views/routes';

const Open: React.FunctionComponent = () => {
  const { t } = useTranslation('home');

  return (
    <HyperLink
      after={<Tb.TbArrowRight aria-hidden className='kicl-rtl-mirror' />}
      className={classNames('kicl-font-family-mono', 'kicl-justify-self-start')}
      to={PAGES.blog}
    >
      {t('action', { context: 'blog' })}
    </HyperLink>
  );
};

export { Open };
