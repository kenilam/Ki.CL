import { useEffect, useMemo } from 'react';

// Three
import { Fiber, THREE } from '@/three';

// Helpers
import { element } from './element';
import { written } from './written';

// Constants
import { PICTURE } from './constants';

const isDrawable = () => {
  const canvas = document.createElement('canvas');

  canvas.setAttribute('content', 'drawable');

  return (
    canvas.content === 'drawable' &&
    'texElementSubImage2D' in WebGL2RenderingContext.prototype
  );
};

/** The words as a picture: the browser's own of a real element, or one written by hand where it can't draw elements. */
const useWords = () => {
  const { gl, invalidate } = Fiber.useThree();
  const texture = useMemo(() => {
    const picture = document.createElement('canvas');

    picture.width = PICTURE.width;
    picture.height = PICTURE.height;

    const texture = new THREE.CanvasTexture(picture);

    texture.anisotropy = 16;

    return texture;
  }, []);

  useEffect(() => {
    const draw = isDrawable() ? element : written;

    return draw({ gl, invalidate, texture });
  }, [gl, invalidate, texture]);

  useEffect(() => {
    return () => {
      texture.dispose();
    };
  }, [texture]);

  return texture;
};

export { useWords };
