import { useCallback, useRef } from 'react';

// Hooks
import { useResponsive } from 'design/hooks';

// Constants
import { PAGE, type Palette } from './palette';

/** Any CSS colour as red, green and blue from 0 to 1. */
const toChannels = (color: string) => {
  const context = new OffscreenCanvas(1, 1).getContext('2d');

  if (!context) {
    return [0, 0, 0];
  }

  context.fillStyle = color;
  context.fillRect(0, 0, 1, 1);

  return Array.from(
    context.getImageData(0, 0, 1, 1).data.slice(0, 3),
    (channel) => {
      return channel / 255;
    }
  );
};

/** Every number of a palette in the order the shaders read them: the three edges, each with the shine, then each tint with its stone. */
const toNumbers = ({ rims, shine, stones, tints }: Palette) => {
  const root = getComputedStyle(document.documentElement);
  const read = (name: string) => {
    return toChannels(root.getPropertyValue(`--kicl-color-${name}`).trim());
  };

  return [
    ...rims.flatMap((name) => {
      return [...read(name), shine];
    }),
    ...tints.flatMap((name, index) => {
      return [...read(name), stones[index]];
    }),
  ];
};

/** The page's own tones, or those of another palette, which fade into each other. */
const useTones = () => {
  const { theme } = useResponsive();
  const page = useRef({ color: '', paper: [0, 0, 0] });
  const numbers = useRef(new Map<Palette, number[]>());
  const shown = useRef<number[]>(null);

  const toTarget = useCallback((palette: Palette) => {
    const known = numbers.current.get(palette) ?? toNumbers(palette);

    numbers.current.set(palette, known);

    return known;
  }, []);

  return (passed: number, palette: Palette = PAGE[theme]) => {
    // Read every frame, since the page fades from one theme to the other.
    const { backgroundColor: color } = getComputedStyle(document.body);
    const target = toTarget(palette);
    const { current: last } = shown;
    const ease = passed ? 1 - Math.exp(-passed * 3.5) : 1;

    if (color !== page.current.color) {
      page.current = { color, paper: toChannels(color) };
    }

    shown.current = target.map((number, index) => {
      const from = last?.[index] ?? number;

      return from + (number - from) * ease;
    });

    return { paper: page.current.paper, palette: shown.current };
  };
};

export { useTones };
