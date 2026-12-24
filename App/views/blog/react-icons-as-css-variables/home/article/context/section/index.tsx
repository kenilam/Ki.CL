import React, { type PropsWithChildren } from 'react';

// Components
import { Layout, Separator } from 'design/components';

// Partials
import { Title } from './title';

// Constants
import type { Id } from '@/views/blog/react-icons-as-css-variables/home/article/context';

type Props = PropsWithChildren<{ id: Id }>;

const Section: React.FunctionComponent<Props> = ({ children, id }) => {
  return (
    <Layout autoFlow='row' gap='normal'>
      <section className='kicl-padding-block-wider'>
        <Title id={id} />
        <Separator />
        {children}
      </section>
    </Layout>
  );
};

export { Section };
