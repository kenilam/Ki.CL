import { useMemo } from 'react';

// Readers
import {
  prepareSong,
  readScore,
  readSong,
} from '@/views/experiments/kinetic-light/context';
import type { Piece } from '@/views/experiments/kinetic-light/context';

// Song
import type { useReadingContext } from '@/views/experiments/kinetic-light/song/context';

const EMPTY: Pick<
  NonNullable<ReturnType<typeof useReadingContext>['song']>,
  | 'beatsPerBar'
  | 'chords'
  | 'midi'
  | 'musicxml'
  | 'octaveShifts'
  | 'repeats'
  | 'source'
  | 'status'
  | 'tempo'
  | 'title'
> = {
  beatsPerBar: null,
  chords: [],
  midi: null,
  musicxml: null,
  octaveShifts: [],
  repeats: [],
  source: 'FILE',
  status: 'READING',
  tempo: null,
  title: '',
};

const SILENCE: Piece = {
  beatsPerBar: 4,
  notes: [],
  source: 'notes',
  tempo: 120,
  title: '',
};

function usePieceContext({
  song,
}: Pick<ReturnType<typeof useReadingContext>, 'song'>) {
  const {
    beatsPerBar,
    chords,
    midi,
    musicxml,
    octaveShifts,
    repeats,
    source,
    status,
    tempo,
    title,
  } = song ?? EMPTY;
  const { piece, score } = useMemo(() => {
    if (status !== 'READY') {
      return { piece: null, score: null };
    }

    const read = prepareSong({
      beatsPerBar,
      chords,
      midi,
      musicxml,
      octaveShifts,
      repeats,
      source,
      tempo,
      title,
    });

    return { piece: readSong(read), score: readScore(read) };
  }, [
    beatsPerBar,
    chords,
    midi,
    musicxml,
    octaveShifts,
    repeats,
    source,
    status,
    tempo,
    title,
  ]);

  return useMemo(() => {
    return { piece: piece ?? SILENCE, playable: Boolean(piece), score };
  }, [piece, score]);
}

export { usePieceContext };
