import type { Mark } from './chords';

type Passage = { end: number; start: number };

type Marks = {
  chords: readonly Mark[];
  octaveShifts: readonly (Passage & { octaves: number })[];
  repeats: readonly Passage[];
};

const STAFF = '1';
const NOTES_PER_OCTAVE = 8;
const STEPS_PER_OCTAVE = 7;

const measuresOf = (part: Element): Element[] => {
  return [...part.querySelectorAll(':scope > measure')];
};

const toDirection = (
  document: XMLDocument,
  octaves: number,
  type: 'down' | 'stop' | 'up'
): Element => {
  const direction = document.createElement('direction');
  const directionType = document.createElement('direction-type');
  const shift = document.createElement('octave-shift');
  const staff = document.createElement('staff');

  direction.setAttribute('placement', octaves > 0 ? 'above' : 'below');
  shift.setAttribute('type', type);
  shift.setAttribute(
    'size',
    String(NOTES_PER_OCTAVE + (Math.abs(octaves) - 1) * STEPS_PER_OCTAVE)
  );
  staff.textContent = STAFF;
  directionType.append(shift);
  direction.append(directionType, staff);

  return direction;
};

const shiftOctaves = (
  document: XMLDocument,
  { end, octaves, start }: Marks['octaveShifts'][number]
): void => {
  document.querySelectorAll('score-partwise > part').forEach((part) => {
    const measures = measuresOf(part).slice(start - 1, end);
    const first = measures.at(0);
    const last = measures.at(-1);

    if (!first || !last) {
      return;
    }

    measures.forEach((measure) => {
      measure
        .querySelectorAll(':scope > note > pitch > octave')
        .forEach((octave) => {
          octave.textContent = String(Number(octave.textContent) + octaves);
        });
    });

    const before = first.querySelector(':scope > note, :scope > backup');

    first.insertBefore(
      toDirection(document, octaves, octaves > 0 ? 'down' : 'up'),
      before
    );
    last.append(toDirection(document, octaves, 'stop'));
  });
};

const toOrder = (bars: number, repeats: readonly Passage[]): number[] => {
  return Array.from({ length: bars }, (_, index) => {
    return index + 1;
  }).flatMap((bar) => {
    const again = repeats
      .filter(({ end, start }) => {
        return end === bar && start >= 1 && start <= end;
      })
      .flatMap(({ end, start }) => {
        return Array.from({ length: end - start + 1 }, (_, index) => {
          return start + index;
        });
      });

    return [bar, ...again];
  });
};

const toSigned = (
  repeats: readonly Passage[],
  measures: readonly Element[]
): Passage[] => {
  const signs = measures.flatMap((measure, index) => {
    return measure.querySelector(
      ':scope > barline > repeat[direction="backward"]'
    )
      ? [index + 1]
      : [];
  });

  return repeats.map(({ end, start }) => {
    const [nearest = end] = signs
      .filter((bar) => {
        return bar >= start;
      })
      .sort((one, other) => {
        return Math.abs(one - end) - Math.abs(other - end);
      });

    return { end: nearest, start };
  });
};

const unroll = (document: XMLDocument, order: readonly number[]): void => {
  document.querySelectorAll('score-partwise > part').forEach((part) => {
    const measures = measuresOf(part);
    const placed = new Set<number>();

    order.forEach((bar, index) => {
      const measure = measures[bar - 1];
      const written = placed.has(bar) ? measure.cloneNode(true) : measure;

      placed.add(bar);
      (written as Element).setAttribute('number', String(index + 1));
      part.append(written);
    });
  });

  document
    .querySelectorAll('measure > barline > repeat, measure > barline > ending')
    .forEach((sign) => {
      return sign.remove();
    });
};

const applyMarks = (
  musicxml: string,
  { chords, octaveShifts, repeats }: Marks
): { chords: readonly Mark[]; musicxml: string } => {
  if (!octaveShifts.length && !repeats.length) {
    return { chords, musicxml };
  }

  const document = new DOMParser().parseFromString(musicxml, 'application/xml');
  const part = document.querySelector('score-partwise > part');

  if (document.querySelector('parsererror') || !part) {
    return { chords, musicxml };
  }

  octaveShifts.forEach((shift) => {
    return shiftOctaves(document, shift);
  });

  const order = toOrder(
    measuresOf(part).length,
    toSigned(repeats, measuresOf(part))
  );

  unroll(document, order);

  return {
    chords: order.flatMap((bar, index) => {
      return chords
        .filter((chord) => {
          return chord.bar === bar;
        })
        .map((chord) => {
          return { ...chord, bar: index + 1 };
        });
    }),
    musicxml: new XMLSerializer().serializeToString(document),
  };
};

export { applyMarks, type Marks };
