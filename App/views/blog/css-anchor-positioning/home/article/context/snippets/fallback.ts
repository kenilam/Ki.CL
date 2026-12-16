const POSITION_TRY = `@position-try --above {
  position-area: block-start span-inline-end;
}`;

const FALLBACKS = `.dropdown {
  position-try-fallbacks:
    flip-block,
    flip-inline,
    flip-block flip-inline;
}`;

const BACK = `.back {
  anchor-name: --back;
}

.dropdown {
  inset-block-end: anchor(--back start, 0px);
  align-self: start;
  position-try-fallbacks:
    --above,
    flip-inline,
    --above flip-inline;
}`;

const ABOVE = `@position-try --above {
  position-area: block-start span-inline-end;
  inset-block-end: auto;
  align-self: end;
}`;

export { ABOVE, BACK, FALLBACKS, POSITION_TRY };
