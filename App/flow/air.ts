/** What the page is doing in this frame. Lengths are in cells, from the middle of the window. */
type Air = {
  focus: {
    side: { height: number; width: number; x: number; y: number };
    stir: number;
  };
  passed: number;
  pointer: {
    dragX: number;
    dragY: number;
    glow: number;
    x: number;
    y: number;
  };
  /** How large the body is drawn, for a canvas that isn't as tall as the window. */
  scale?: number;
  scroll: number;
  tones: { paper: number[]; palette: number[] };
};

/** The same, as every shader reads it. */
const AIR = /* wgsl */ `
  struct Air {
    grid: vec3f,
    time: f32,
    pointer: vec4f,
    stir: f32,
    scroll: f32,
    step: f32,
    glow: f32,
    aspect: f32,
    /* Of a rod, next to the one it is drawn as. */
    size: f32,
    scale: f32,
    paper: vec4f,
    /* Each with how strong the highlights are. */
    rims: array<vec4f, 3>,
    /* Each with how pale its stone is. */
    tints: array<vec4f, 2>,
    /* The middle of the empty side, then its width and height. */
    side: vec4f,
  }
`;

const SIZE = 20 + 24;

/** The solver counts time six times faster than the clock, as Flow does. */
const PACE = 6;

const toFloats = (
  { focus, passed, pointer, scale = 1, scroll, tones }: Air,
  {
    aspect,
    grid,
    size,
    time,
  }: { aspect: number; grid: number[]; size: number; time: number }
) => {
  const floats = new Float32Array(SIZE);

  floats.set([...grid, time]);
  floats.set([pointer.x, pointer.y, pointer.dragX, pointer.dragY], 4);
  floats.set([focus.stir, scroll, passed * PACE, pointer.glow], 8);
  floats.set([aspect, size, scale], 12);
  floats.set(tones.paper, 16);
  floats.set(tones.palette, 20);
  floats.set(
    [focus.side.x, focus.side.y, focus.side.width, focus.side.height],
    40
  );

  return floats;
};

export { AIR, SIZE, toFloats, type Air };
