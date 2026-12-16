import React, { type PropsWithChildren } from 'react';

// Components
import { Layout } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import { Stylesheet } from './stylesheet';

const Figure: React.FunctionComponent<PropsWithChildren> = ({ children }) => {
  const { t } = useTranslation('anchor-positioning');

  return (
    <Layout autoFlow='row' gap='narrow'>
      <figure aria-label={t('demo.label')} className='kicl-scroll-reveal'>
        <Stylesheet />
        {children}
      </figure>
    </Layout>
  );
};

export { Figure };
