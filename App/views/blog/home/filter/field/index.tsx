import React from 'react';

import * as Tb from 'react-icons/tb';

// Components
import { HyperLink, InputGroup, InputGroupInput } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';
import { useFilter } from '@/views/blog/context';

const Field: React.FunctionComponent = () => {
  const { t } = useTranslation(['blog', 'common']);
  const { q, tags } = useFilter();
  const withoutQ = new URLSearchParams(
    tags.map((tag) => {
      return ['tag', tag];
    })
  );

  return (
    <InputGroup>
      <Tb.TbSearch aria-hidden />
      <InputGroupInput
        aria-label={t('search')}
        autoComplete='off'
        defaultValue={q}
        name='q'
        onInput={(event) => {
          event.currentTarget.form?.requestSubmit();
        }}
        placeholder={t('search')}
        type='search'
      />
      {q ? (
        <HyperLink
          aria-current='false'
          aria-label={t('action', { context: 'reset', ns: 'common' })}
          className='kicl-display-grid'
          preventScrollReset
          replace
          to={{ search: withoutQ.toString() }}
          unstyled
          viewTransition={false}
        >
          <Tb.TbX />
        </HyperLink>
      ) : null}
    </InputGroup>
  );
};

export { Field };
