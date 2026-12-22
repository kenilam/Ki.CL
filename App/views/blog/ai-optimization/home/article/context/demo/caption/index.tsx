import React from 'react';

// Components
import { Text } from 'design/components';

type Props = { children: string };

const Caption: React.FunctionComponent<Props> = ({ children }) => {
  return (
    <figcaption>
      <Text is='p' lookLike='small' variant='secondary'>
        {children}
      </Text>
    </figcaption>
  );
};

export { Caption };
