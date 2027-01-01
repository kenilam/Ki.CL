const SPACING = 0.098;

const OUTER = 1.15;
const INNER = 0.66;

/** Whether a place has ink on it: a G, as a ring that's open on the right, with a bar into its middle. */
const hasInk = (x: number, y: number) => {
  const away = Math.hypot(x, y);
  const isOpen = x > 0 && y > -0.02 && y < x * 0.62;
  const isRing = away <= OUTER && away >= INNER && !isOpen;
  const isBar = x >= 0.12 && x <= OUTER && y <= 0.1 && y >= -0.34;

  return isRing || isBar;
};

const PLACES = Array.from(
  { length: Math.ceil(OUTER / SPACING) * 2 + 1 },
  (_, index) => {
    return (index - Math.ceil(OUTER / SPACING)) * SPACING;
  }
);

/** The places the grains start from and go back to. */
const HOMES = PLACES.flatMap((y) => {
  return PLACES.filter((x) => {
    return hasInk(x, y);
  }).map((x) => {
    return { x, y };
  });
});

export { HOMES, OUTER, SPACING };
