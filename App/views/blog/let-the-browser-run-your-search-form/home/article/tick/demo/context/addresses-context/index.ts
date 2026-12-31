import React, { useState } from 'react';

const EMPTY = { onChange: '', onInput: '' };

const toSearch = (form: HTMLFormElement) => {
  return new URLSearchParams(
    Array.from(new FormData(form), ([name, value]) => {
      return [name, String(value)];
    })
  ).toString();
};

/** The address each handler last worked out, so a handler that didn't run shows an old one. */
const useAddressesContext = () => {
  const [addresses, setAddresses] = useState(EMPTY);

  const listen = (handler: keyof typeof EMPTY) => {
    return ({ currentTarget }: React.SyntheticEvent<HTMLFormElement>) => {
      const search = toSearch(currentTarget);

      setAddresses((last) => {
        return { ...last, [handler]: search };
      });
    };
  };

  return {
    addresses,
    form: {
      onChange: listen('onChange'),
      onInput: listen('onInput'),
      onReset: () => {
        setAddresses(EMPTY);
      },
      onSubmit: (event: React.SyntheticEvent<HTMLFormElement>) => {
        event.preventDefault();
      },
    },
  };
};

export { useAddressesContext };
