import React, { useMemo } from 'react';

// Components
import { Diagram } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Diagrams
import { source } from './spec';

const Source: React.FunctionComponent = () => {
  const { t } = useTranslation('login-tokens');

  const spec = useMemo(() => {
    return source(t);
  }, [t]);

  return <Diagram spec={spec} />;
};

export { Source };
