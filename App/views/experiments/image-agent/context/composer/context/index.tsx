import React, { PropsWithChildren, createContext, useContext } from 'react';

// Hooks
import { useComposer } from './use-composer';

type Props = PropsWithChildren<
  Parameters<typeof useComposer>[0] & {
    /** A turn is running, so sending is off. */
    busy: boolean;
    loading: boolean;
  }
>;

type ContextValue = ReturnType<typeof useComposer> &
  Pick<Props, 'busy' | 'loading'>;

const Context = createContext<ContextValue | null>(null);

/** The message field's form and the send of the page using it: the start page or a chat. */
const ComposerProvider: React.FunctionComponent<Props> = ({
  busy,
  children,
  error,
  loading,
  send,
}) => {
  const { form, submit } = useComposer({ error, send });

  return (
    <Context.Provider value={{ busy, form, loading, submit }}>
      {children}
    </Context.Provider>
  );
};

const useComposerContext = () => {
  const value = useContext(Context);

  if (!value) {
    throw new Error('useComposerContext needs the ComposerProvider around it.');
  }

  return value;
};

export { ComposerProvider, useComposerContext };
