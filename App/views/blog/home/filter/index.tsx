import React from 'react';

// Components
import { Layout } from 'design/components';

// Hooks
import { useSearch } from './use-search';

// Partials
import { Field } from './field';
import { Status } from './status';
import { Tags } from './tags';

const Filter: React.FunctionComponent = () => {
  const { applied, form, search } = useSearch();

  return (
    <search>
      <Layout
        alignItems='center'
        autoFlow='column'
        frames='max-content--1fr'
        gap='narrow'
      >
        <form {...form}>
          <Tags applied={applied} search={search} />
          <Field />
        </form>
      </Layout>
      <Status />
    </search>
  );
};

export { Filter };
