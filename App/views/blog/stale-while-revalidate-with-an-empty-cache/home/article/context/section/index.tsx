import React, { type PropsWithChildren } from 'react';

// Components
import { Layout } from 'design/components';

// Partials
import { Title } from './title';

// Constants
import type { Id } from '@/views/blog/stale-while-revalidate-with-an-empty-cache/home/article/context';

type Props = PropsWithChildren<{ id: Id }>;

const Section: React.FunctionComponent<Props> = ({ children, id }) => {
  return (
    <Layout autoFlow='row' gap='normal'>
      <section className='kicl-padding-block-wider'>
        <Title id={id} />
        {children}
      </section>
    </Layout>
  );
};

export { Section };
