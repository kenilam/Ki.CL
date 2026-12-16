import React from 'react';

// Context
import { useDemoContext } from '@/views/blog/css-anchor-positioning/home/article/context/demo';

// Constants
import { CLASS_NAME } from '@/views/blog/css-anchor-positioning/home/article/context/demo/constants';

const Stylesheet: React.FunctionComponent = () => {
  const { name, rules, tries } = useDemoContext();

  const scope = `${CLASS_NAME}__stage--${name}`;

  return (
    <style href={scope} precedence='default'>
      {`${tries ?? ''}\n\n.${scope} {\n${rules.join('\n\n')}\n}`}
    </style>
  );
};

export { Stylesheet };
