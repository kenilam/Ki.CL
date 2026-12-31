import React from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { List } from 'design/components';

// Partials
import { File } from './file';

// Constants
import { FILES } from './constants';

const Files: React.FunctionComponent = () => {
  return (
    <List
      className={classNames(
        'kicl-max-inline-size-columns-6',
        'kicl-scroll-reveal'
      )}
      gap='narrower'
      listStyleType='disc'
    >
      {FILES.map((file) => {
        return <File file={file} key={file} />;
      })}
    </List>
  );
};

export { Files };
