import { useEffect, useMemo, useState } from 'react';

// Song
import type { useSongContext } from '@/views/experiments/kinetic-light/song/context';

type Arranger = { arranging: boolean; error: Error | null };

const useArrangerContext = ({
  arrange,
  piece,
  song,
}: Pick<
  ReturnType<typeof useSongContext>,
  'arrange' | 'piece' | 'song'
>): Arranger => {
  const [error, setError] = useState<Error | null>(null);
  const [source, setSource] = useState(song);

  if (source !== song) {
    setSource(song);
    setError(null);
  }

  const due = Boolean(song?.mine && !song.arrangement);

  useEffect(() => {
    if (!song || !due) {
      return;
    }

    arrange(song, piece).catch((caught: Error) => {
      return setError(caught);
    });
  }, [arrange, due, piece, song]);

  return useMemo(() => {
    return { arranging: due && !error, error };
  }, [due, error]);
};

export { useArrangerContext, type Arranger };
