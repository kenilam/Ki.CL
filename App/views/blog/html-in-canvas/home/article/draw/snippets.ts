const MARKUP = `<canvas content="drawable">
  <header drawable>
    <h1>Hello</h1>
    <a href="/about">About me</a>
  </header>
</canvas>`;

const PAINT = `const context = canvas.getContext('2d');

canvas.addEventListener('paint', () => {
  context.reset();
  context.drawElementImage(header, 0, 0);
});`;

export { MARKUP, PAINT };
