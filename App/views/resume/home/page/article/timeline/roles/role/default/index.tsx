import React from 'react';

import { Layout } from 'design/components';

import {
  Dates,
  Organisation,
  Points,
  Title,
} from '@/views/resume/home/page/article/timeline/roles/role/context';

import type { Props } from '@/views/resume/home/page/article/timeline/roles/role';

const Default: React.FunctionComponent<Props> = ({ id }) => {
  return (
    <Layout alignItems='start' autoFlow='column' frames='3fr--9fr' gap='normal'>
      <article className='kicl-print-break-inside-avoid'>
        <Dates id={id} />
        <Layout autoFlow='row' gap='narrow'>
          <div className='kicl-max-inline-size-columns-5'>
            <Organisation id={id} />
            <Title id={id} />
            <Points id={id} />
          </div>
        </Layout>
      </article>
    </Layout>
  );
};

export { Default };
