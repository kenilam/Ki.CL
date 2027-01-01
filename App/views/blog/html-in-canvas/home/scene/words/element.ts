// Three
import type { Fiber, THREE } from '@/three';

// Constants
import { BOX, PICTURE, SIZE, WORDS } from './constants';

type Props = Pick<Fiber.RootState, 'gl' | 'invalidate'> & {
  texture: THREE.Texture;
};

/** Puts the words in the canvas as an element, and copies the browser's picture of it each time it changes. */
const element = ({ gl: renderer, invalidate, texture }: Props) => {
  const canvas = renderer.domElement;
  const gl = renderer.getContext() as WebGL2RenderingContext;
  const words = document.createElement('p');

  words.textContent = WORDS;
  words.setAttribute('drawable', '');
  Object.assign(words.style, {
    blockSize: `${BOX.height}px`,
    color: '#ffffff',
    fontFamily: 'var(--kicl-font-family-special)',
    fontSize: `${SIZE}px`,
    fontWeight: '700',
    inlineSize: `${BOX.width}px`,
    lineHeight: `${BOX.height}px`,
    margin: '0',
    textAlign: 'center',
    whiteSpace: 'nowrap',
  });
  canvas.setAttribute('content', 'drawable');
  canvas.append(words);

  const paint = () => {
    const ratio = canvas.width / canvas.clientWidth;

    renderer.initTexture(texture);

    const { __webglTexture: picture } = renderer.properties.get(texture) as {
      __webglTexture: WebGLTexture;
    };

    renderer.state.activeTexture(gl.TEXTURE0);
    renderer.state.bindTexture(gl.TEXTURE_2D, picture);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.texElementSubImage2D(gl.TEXTURE_2D, 0, 0, 0, words);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    gl.generateMipmap(gl.TEXTURE_2D);
    renderer.state.unbindTexture();

    // The picture counts down from the top, and a texture counts up.
    texture.repeat.set(
      (BOX.width * ratio) / PICTURE.width,
      (-BOX.height * ratio) / PICTURE.height
    );
    texture.offset.set(0, (BOX.height * ratio) / PICTURE.height);
    invalidate();
  };

  canvas.addEventListener('paint', paint);
  canvas.requestPaint();

  return () => {
    canvas.removeEventListener('paint', paint);
    words.remove();
    canvas.removeAttribute('content');
  };
};

export { element };
