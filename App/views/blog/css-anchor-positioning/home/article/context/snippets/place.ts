const QUICK = `.button {
  anchor-name: --button;
}

.dropdown {
  position: absolute;
  position-anchor: --button;
  position-area: block-end span-inline-end;
  position-try-fallbacks: flip-block, flip-inline;
}`;

const ANCHOR_NAME = `.button {
  anchor-name: --button;
}`;

const POSITION_ANCHOR = `.dropdown {
  position: absolute;
  position-anchor: --button;
}`;

const POSITION_AREA = `.dropdown {
  position: absolute;
  position-anchor: --button;
  position-area: block-end span-inline-end;
}`;

const ANCHOR = `.dropdown {
  position: absolute;
  position-anchor: --button;
  inset-block-start: anchor(end);
  inset-inline-start: anchor(start);
}`;

const ANCHOR_SIZE = `.dropdown {
  min-inline-size: anchor-size(inline);
}`;

const SUPPORTS = `.dropdown {
  margin-block-start: 0.5rem;

  @supports (anchor-name: --button) {
    position: absolute;
    position-anchor: --button;
    position-area: block-end span-inline-end;
    margin: 0;
  }
}`;

export {
  ANCHOR,
  ANCHOR_NAME,
  ANCHOR_SIZE,
  POSITION_ANCHOR,
  POSITION_AREA,
  QUICK,
  SUPPORTS,
};
