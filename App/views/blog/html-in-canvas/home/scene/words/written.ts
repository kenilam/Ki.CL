// Three
import type { Fiber, THREE } from '@/three';

// Constants
import { BOX, PICTURE, SIZE, WORDS } from './constants';

type Props = Pick<Fiber.RootState, 'invalidate'> & {
  texture: THREE.CanvasTexture<HTMLCanvasElement>;
};

/** Writes the words on a canvas, for a browser that can't draw elements. */
const written = ({ invalidate, texture }: Props) => {
  const context = texture.image.getContext('2d');
  const scale = PICTURE.width / BOX.width;
  const family = getComputedStyle(document.documentElement).getPropertyValue(
    '--kicl-font-family-special'
  );
  const font = `700 ${SIZE * scale}px ${family}`;
  const height = BOX.height * scale;
  let stopped = false;

  void document.fonts.load(font).then(() => {
    if (!context || stopped) {
      return;
    }

    context.fillStyle = '#000000';
    context.fillRect(0, 0, PICTURE.width, PICTURE.height);
    context.fillStyle = '#ffffff';
    context.font = font;
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.fillText(WORDS, PICTURE.width / 2, height / 2);
    texture.repeat.set(1, height / PICTURE.height);
    texture.offset.set(0, 1 - height / PICTURE.height);
    texture.needsUpdate = true;
    invalidate();
  });

  return () => {
    stopped = true;
  };
};

export { written };
