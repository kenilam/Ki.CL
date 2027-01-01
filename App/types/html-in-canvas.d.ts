import 'react';

// HTML-in-Canvas, in Chrome since 157 and not in TypeScript's DOM types: https://github.com/WICG/html-in-canvas
declare global {
  interface HTMLCanvasElement {
    content: 'drawable' | 'fallback';
    requestPaint(): void;
    updateElementGeometry(
      element: Element,
      options: { canvasTransform: DOMMatrix }
    ): void;
  }

  interface WebGL2RenderingContext {
    texElementSubImage2D(
      target: GLenum,
      level: GLint,
      x: GLint,
      y: GLint,
      element: Element
    ): void;
  }
}

declare module 'react' {
  interface HTMLAttributes<T> {
    drawable?: '';
  }
}
