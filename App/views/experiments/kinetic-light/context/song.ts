// API
import type { Kicl_KineticLightReadingQuery } from 'api/client';

// Readers
import { applyMarks } from './marks';
import { readMidi } from './midi';
import { readMusicXml } from './musicxml';
import type { Piece } from './piece';
import { repairMusicXml } from './repair';
import { readSheet } from './sheet';

const fromBase64 = (data: string): ArrayBuffer => {
  return Uint8Array.from(atob(data), (character) => {
    return character.charCodeAt(0);
  }).buffer;
};

type Song = Pick<
  NonNullable<Kicl_KineticLightReadingQuery['kineticLightReading']>,
  | 'beatsPerBar'
  | 'chords'
  | 'midi'
  | 'musicxml'
  | 'octaveShifts'
  | 'repeats'
  | 'source'
  | 'tempo'
  | 'title'
>;

const prepareSong = (song: Song): Song => {
  if (!song.musicxml) {
    return song;
  }

  const { chords, musicxml } = applyMarks(repairMusicXml(song.musicxml), song);

  return {
    ...song,
    chords: [...chords],
    musicxml,
    octaveShifts: [],
    repeats: [],
  };
};

const readSong = (song: Song): Piece | null => {
  if (song.midi) {
    return readMidi(fromBase64(song.midi), song.title);
  }

  if (song.source === 'FILE') {
    return song.musicxml ? readMusicXml(song.musicxml, song.title) : null;
  }

  return readSheet(song);
};

export { fromBase64, prepareSong, readSong, type Song };
