import React from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { Markdown, Text } from 'design/components';

type Props = { children: string };

/** An article's paragraph, in the narrow column its `Section` leaves open for wider things like diagrams. */
const Passage: React.FunctionComponent<Props> = ({ children }) => {
  return (
    <Text
      className={classNames(
        'kicl-max-inline-size-columns-6',
        'kicl-scroll-reveal'
      )}
      is='p'
    >
      <Markdown>{children}</Markdown>
    </Text>
  );
};

export { Passage };
