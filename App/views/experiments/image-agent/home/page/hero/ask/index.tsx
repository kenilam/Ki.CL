import React from 'react';

// API
import { Kicl_ImageAgentAllowanceDocument, useQuery } from 'api/client';

// Components
import { Layout } from 'design/components';

// Partials
import {
  Allowance,
  Composer,
  useComposerContext,
} from '@/views/experiments/image-agent/context';

// Context

const Ask: React.FunctionComponent = () => {
  const { busy } = useComposerContext();

  // Shares the allowance badge's cached query.
  const { data } = useQuery(Kicl_ImageAgentAllowanceDocument);
  const spent = data?.imageAgentAllowance.remaining === 0;

  return (
    <Layout autoFlow='row' gap='narrow' justifyItems='start'>
      <section className='kicl-inline-size-columns-8'>
        <Allowance />
        {busy || spent ? null : <Composer />}
      </section>
    </Layout>
  );
};

export { Ask };
