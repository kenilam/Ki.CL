import React, { type PropsWithChildren } from 'react';

// Components
import { Layout } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

const Figure: React.FunctionComponent<PropsWithChildren> = ({ children }) => {
  const { t } = useTranslation('ai-optimization');

  return (
    <Layout autoFlow='row' gap='narrow'>
      <figure aria-label={t('demo.label')} className='kicl-scroll-reveal'>
        {children}
      </figure>
    </Layout>
  );
};

export { Figure };
