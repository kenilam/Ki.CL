import React, { PropsWithChildren } from 'react';

// Routes
import { useNavigate } from 'design/router';

// Context
import { useDaylightHomeContext } from '@/views/experiments/daylight/home/context';

// Partials
import { OrbProvider } from '@/views/experiments/daylight/context';

// Utilities
import { toNearestTo } from '@/views/experiments/daylight/nearest';
import { setGradient } from '@/views/experiments/daylight/home/article/globe/gradient';

// Constants
import { PLACES, toPath } from '@/views/experiments/daylight/constants';

const GlobeProvider: React.FunctionComponent<PropsWithChildren> = ({
  children,
}) => {
  const { active, article, now } = useDaylightHomeContext();
  const navigate = useNavigate();

  return (
    <OrbProvider
      active={active}
      centre={PLACES[active]}
      date={now}
      /* Let go of the globe and it settles on the nearest place. */
      onDrop={(facing) => {
        const place = toNearestTo(facing);

        navigate(toPath(place));

        return place;
      }}
      /* The title's colour follows the globe as it turns, not the place open. */
      onFace={(facing) => {
        return article.current && setGradient(article.current, facing, now);
      }}
      onPick={(place) => {
        return navigate(toPath(PLACES[place]));
      }}
      places={PLACES}
    >
      {children}
    </OrbProvider>
  );
};

export { GlobeProvider };
