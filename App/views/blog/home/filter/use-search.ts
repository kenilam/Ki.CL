import React, { useEffect, useRef, useState } from 'react';

// Routes
import { useLocation, useNavigate } from 'design/router';

// Hooks
import { useFilter } from '@/views/blog/context';

const toSearch = (form: HTMLFormElement) => {
  const params = new URLSearchParams(
    Array.from(new FormData(form), ([name, value]) => {
      return [name, String(value)];
    })
  );

  if (!params.get('q')) {
    params.delete('q');
  }

  return params.toString();
};

/** The search form, and the address its boxes and text lead to. */
const useSearch = () => {
  const ref = useRef<HTMLFormElement>(null);
  const { key } = useLocation();
  const navigate = useNavigate();
  const { q, tags } = useFilter();
  const applied = new URLSearchParams([
    ...tags.map((tag) => {
      return ['tag', tag];
    }),
    ...(q ? [['q', q]] : []),
  ]).toString();
  const [search, setSearch] = useState(applied);

  // The inputs' defaults come from the address, so a reset puts them back to it. Not while typing, which would move the caret.
  useEffect(() => {
    if (!document.activeElement?.matches('[type=search]')) {
      ref.current?.reset();
    }
  }, [key]);

  return {
    applied: search === applied,
    form: {
      // Not `onChange`: after a reset, React skips the next change to a box it last saw ticked.
      onInput: (event: React.SyntheticEvent<HTMLFormElement>) => {
        setSearch(toSearch(event.currentTarget));
      },
      onReset: () => {
        setSearch(applied);
      },
      onSubmit: (event: React.SyntheticEvent<HTMLFormElement>) => {
        event.preventDefault();
        navigate(
          { search: toSearch(event.currentTarget) },
          { preventScrollReset: true, replace: true }
        );
      },
      ref,
    },
    search,
  };
};

export { useSearch };
