import React from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { CodeBlock, Heading, Layout, Markdown, Text } from 'design/components';

type Props = {
  children: string;
  code: string;
  name: string;
  syntax: string;
};

const Concept: React.FunctionComponent<Props> = ({
  children,
  code,
  name,
  syntax,
}) => {
  return (
    <Layout alignContent='start' autoFlow='row' gap='narrow'>
      <div className='kicl-min-inline-size-0'>
        <Heading className='kicl-scroll-reveal' dir='ltr' is='h3' lookLike='h4'>
          <code className='kicl-font-family-mono'>{name}</code>
        </Heading>
        <Text
          className={classNames('kicl-font-family-mono', 'kicl-scroll-reveal')}
          dense
          dir='ltr'
          is='p'
          lookLike='small'
          variant='secondary'
        >
          <code>{syntax}</code>
        </Text>
        <Text className='kicl-scroll-reveal' is='p'>
          <Markdown>{children}</Markdown>
        </Text>
        <CodeBlock className='kicl-scroll-reveal' language='css'>
          {code}
        </CodeBlock>
      </div>
    </Layout>
  );
};

export { Concept };
