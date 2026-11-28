import { useMemo, useState } from 'react';

// Readers
import {
  lengthOf,
  type Piece,
} from '@/views/experiments/kinetic-light/context/piece';
import {
  readNotesScore,
  type Score,
} from '@/views/experiments/kinetic-light/context/score';

// Stage
import { LENGTH, PIECE } from './interstellar';
import { ease, unwrap } from './playhead';
import { DEFAULT_SETTINGS, type Settings } from './settings';
import { useClock } from './use-clock';
import { useSheet } from './use-sheet';

// Constants
import {
  END_HOLD_SECONDS,
  REPLAY_LEAD_SECONDS,
} from '@/views/experiments/kinetic-light/constants';

// What a page puts on the stage in place of the Interstellar backdrop: its song, on its own clock.
type Song = {
  clock: () => number;
  piece: Piece;
  playing: () => boolean;
  score: Score;
  sections: number[];
  settings: Settings;
};

const SCORE = readNotesScore(PIECE);

const useStageContext = () => {
  const backdrop = useClock();
  const [song, setStage] = useState<Song | null>(null);
  const piece = song?.piece ?? PIECE;
  const sheet = useSheet(song?.score ?? SCORE, piece);

  const timing = useMemo(() => {
    return {
      descent: REPLAY_LEAD_SECONDS,
      hold: END_HOLD_SECONDS,
      length: song ? lengthOf(song.piece) : LENGTH,
    };
  }, [song]);

  const stage = useMemo(() => {
    if (!sheet) {
      return null;
    }

    if (!song) {
      return {
        clock: backdrop,
        piece,
        sections: [],
        settings: DEFAULT_SETTINGS,
        sheet,
        timing,
      };
    }

    return {
      clock: ease(unwrap(song.clock, timing), song.playing),
      piece,
      sections: song.sections,
      settings: song.settings,
      sheet,
      timing,
    };
  }, [backdrop, piece, sheet, song, timing]);

  return { setStage, stage };
};

export { useStageContext };
