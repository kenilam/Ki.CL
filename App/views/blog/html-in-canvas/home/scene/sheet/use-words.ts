import { useEffect, useMemo } from 'react';

// Three
import { THREE } from '@/three';

// Views
import { useColours } from '@/views/blog/context';

// Constants
import { CANVAS } from '@/views/blog/html-in-canvas/home/scene/constants';

/** Pixels for each unit of the scene, enough to keep the letters sharp up close. */
const SCALE = 500;

const LEFT = 0.38;

const LINES = [
  { family: 'mono', is: 'tag', size: 0.36, text: '<h1>', x: LEFT, y: 0.86 },
  {
    family: 'special',
    is: 'words',
    size: 0.66,
    text: 'Hello World',
    x: LEFT + 0.3,
    y: 1.68,
  },
  { family: 'mono', is: 'tag', size: 0.36, text: '</h1>', x: LEFT, y: 2.36 },
] as const;

const WEIGHTS = { mono: 500, special: 700 };

const print = ({
  accent,
  fonts,
  texture,
}: {
  accent: string;
  fonts: string[];
  texture: THREE.CanvasTexture<HTMLCanvasElement>;
}) => {
  const context = texture.image.getContext('2d');

  if (!context) {
    return;
  }

  context.fillStyle = '#ffffff';
  context.fillRect(0, 0, texture.image.width, texture.image.height);

  LINES.forEach(({ is, text, x, y }, index) => {
    context.fillStyle = { tag: accent, words: '#1c1c1e' }[is];
    context.font = fonts[index];
    context.fillText(text, x * SCALE, y * SCALE);
  });

  texture.needsUpdate = true;
};

/** The tag and its words, as a picture to print on the sheet. */
const useWords = () => {
  const { accent } = useColours();
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas');

    canvas.width = CANVAS.width * SCALE;
    canvas.height = CANVAS.height * SCALE;

    const words = new THREE.CanvasTexture(canvas);

    words.anisotropy = 16;
    words.colorSpace = THREE.SRGBColorSpace;

    return words;
  }, []);

  useEffect(() => {
    const root = getComputedStyle(document.documentElement);
    const fonts = LINES.map(({ family, size }) => {
      const name = root.getPropertyValue(`--kicl-font-family-${family}`).trim();

      return `${WEIGHTS[family]} ${size * SCALE}px ${name}`;
    });

    print({ accent, fonts, texture });
    // Drawn again once the site's fonts are here.
    Promise.all(
      fonts.map((font) => {
        return document.fonts.load(font);
      })
    ).then(() => {
      print({ accent, fonts, texture });
    });
  }, [accent, texture]);

  useEffect(() => {
    return () => {
      texture.dispose();
    };
  }, [texture]);

  return texture;
};

export { useWords };
