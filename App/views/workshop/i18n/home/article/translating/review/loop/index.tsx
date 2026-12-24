import React, { useMemo } from 'react';

// Components
import { Diagram } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Diagrams
import { loop } from './spec';

const Loop: React.FunctionComponent = () => {
  const { t } = useTranslation('internationalisation');

  const spec = useMemo(() => {
    return loop(t);
  }, [t]);

  return <Diagram spec={spec} />;
};

export { Loop };
