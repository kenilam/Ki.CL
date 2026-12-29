import React from 'react';

// Libraries
import Highlighter from 'react-highlight-words';

// Hooks
import { useFilter } from '@/views/blog/context';

type Props = { children: string };

const Highlight: React.FunctionComponent<Props> = ({ children }) => {
  const { q } = useFilter();

  return (
    <Highlighter
      autoEscape
      searchWords={q.split(/\s+/)}
      textToHighlight={children}
    />
  );
};

export { Highlight };
