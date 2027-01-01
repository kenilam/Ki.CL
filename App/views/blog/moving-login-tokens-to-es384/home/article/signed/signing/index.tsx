import React, { useMemo } from 'react';

// Components
import { Diagram } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Diagrams
import { signing } from './spec';

const Signing: React.FunctionComponent = () => {
  const { t } = useTranslation('login-tokens');

  const spec = useMemo(() => {
    return signing(t);
  }, [t]);

  return <Diagram spec={spec} />;
};

export { Signing };
