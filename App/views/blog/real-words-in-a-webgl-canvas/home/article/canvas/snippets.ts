const MARKUP = `<canvas content="drawable">
  <header drawable>
    <h1>Gargantua</h1>
  </header>
</canvas>`;

const PAINT = `canvas.addEventListener('paint', () => {
  gl.texElementSubImage2D(
    gl.TEXTURE_2D, 0, 0, 0, header
  );

  canvas.updateElementGeometry(header, {
    canvasTransform: new DOMMatrix(),
  });
});`;

export { MARKUP, PAINT };
