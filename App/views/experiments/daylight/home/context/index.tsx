import React, {
  PropsWithChildren,
  createContext,
  useContext,
  useMemo,
  useRef,
} from 'react';

// Routes
import { Navigate, useNavigate, useParams } from 'design/router';

// Hooks
import { useNow } from 'design/hooks';
import { useArrows } from '@/views/experiments/daylight/home/use-arrows';

// Utilities
import { toNearestHere } from '@/views/experiments/daylight/nearest';

// Constants
import {
  PARAM,
  PLACES,
  TICK_MS,
  toPath,
  toSlug,
} from '@/views/experiments/daylight/constants';

type ContextValue = {
  /** Index of the place the address names. */
  active: number;
  article: React.RefObject<HTMLElement | null>;
  now: Date;
};

const Context = createContext<ContextValue | null>(null);

/**
 * The address names the place the globe faces. With no place, or one it
 * does not know, it goes to the place nearest the visitor.
 */
const DaylightHomeProvider: React.FunctionComponent<PropsWithChildren> = ({
  children,
}) => {
  const time = useNow(TICK_MS);
  const now = useMemo(() => {
    return new Date(time);
  }, [time]);
  const navigate = useNavigate();
  const { [PARAM]: slug } = useParams();
  const active = PLACES.findIndex((place) => {
    return toSlug(place) === slug;
  });

  const article = useRef<HTMLElement>(null);

  useArrows((place) => {
    return navigate(toPath(place));
  });

  if (active < 0) {
    return <Navigate replace to={toPath(toNearestHere(now))} />;
  }

  return (
    <Context.Provider value={{ active, article, now }}>
      {children}
    </Context.Provider>
  );
};

const useDaylightHomeContext = (): ContextValue => {
  const value = useContext(Context);

  if (!value) {
    throw new Error(
      'useDaylightHomeContext needs the DaylightHomeProvider around it.'
    );
  }

  return value;
};

export { DaylightHomeProvider, useDaylightHomeContext };
