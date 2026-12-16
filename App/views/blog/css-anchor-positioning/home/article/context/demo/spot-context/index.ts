import { useState } from 'react';

type Spot = { block: number; inline: number | null };

const START: Spot = { block: 0.1, inline: null };

const useSpotContext = (start = START) => {
  const [spot, setSpot] = useState(start);

  return { setSpot, spot };
};

export { useSpotContext, type Spot };
