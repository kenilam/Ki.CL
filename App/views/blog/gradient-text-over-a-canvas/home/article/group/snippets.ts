const GROUP = `<h1 class="title">
  <canvas class="title__canvas" aria-hidden="true"></canvas>
  <span class="title__text">Gradient text</span>
</h1>

<style>
  .title {
    display: grid;
    isolation: isolate;
  }

  .title__canvas,
  .title__text {
    grid-area: 1 / 1;
  }

  /* Dark mode. In light mode the blend is screen. */
  .title__text {
    background: var(--page);
    color: white;
    mix-blend-mode: multiply;
  }
</style>`;

export { GROUP };
