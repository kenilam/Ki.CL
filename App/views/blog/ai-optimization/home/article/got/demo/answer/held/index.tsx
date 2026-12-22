import React from 'react';

// Components
import { CodeBlock } from 'design/components';

// Constants
import { SHELL } from './constants';

const Held: React.FunctionComponent = () => {
  return <CodeBlock language='markup'>{SHELL}</CodeBlock>;
};

export { Held };
