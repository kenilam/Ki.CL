import React from 'react';

// Components
import { Text } from 'design/components';

// Partials
import { Version } from './version';

// Constants
import type { Change } from '@/views/blog/ai-translation/home/article/changed/changes/constants';

type Props = { change: Change };

const Row: React.FunctionComponent<Props> = ({ change }) => {
  return (
    <tr>
      <th scope='row'>
        <Text is='span' lang='en'>
          {change.english}
        </Text>
      </th>
      <td>
        <Version change={change} side='before' />
      </td>
      <td>
        <Version change={change} side='after' />
      </td>
    </tr>
  );
};

export { Row };
