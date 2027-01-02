type Options = {
  device: GPUDevice;
  /** Hands the graphics card one frame's work. */
  draw: () => void;
  /** How fine the rods in that frame are. */
  tried: number;
};

/** Milliseconds of a frame the rods may take, which leaves room for the experiments at 120 frames a second. */
const BUDGET = 3.5;

const FINEST = 24;

const COARSEST = 0.5;

/** Frames timed together, since one alone is too short to time well. */
const FRAMES = 2;

/** Rounds without a quicker one before the timing is believed. */
const STEADY = 12;

/** No visitor waits longer than about this, in milliseconds, for the timing. */
const PATIENCE = 700;

/** Waits for a quiet moment, though not for long. Safari has no idle callback. */
const toQuiet = () => {
  return new Promise<unknown>((resolve) => {
    if ('requestIdleCallback' in window) {
      requestIdleCallback(resolve, { timeout: 100 });
    } else {
      setTimeout(resolve);
    }
  });
};

/** A browser doesn't say how fast the graphics card is, so it is timed on the real work. */
const toFineness = async ({ device, draw, tried }: Options) => {
  const time = async () => {
    await toQuiet();

    const from = performance.now();

    for (let frame = 0; frame < FRAMES; frame += 1) {
      draw();
    }

    await device.queue.onSubmittedWorkDone();

    return (performance.now() - from) / FRAMES;
  };

  // The first round also builds the shaders, so it doesn't count.
  await time();

  const start = performance.now();
  let quickest = Infinity;
  let steady = 0;

  // The quickest counts: the page is still loading, and other work only ever adds time.
  while (steady < STEADY && performance.now() - start < PATIENCE) {
    const taken = await time();

    steady = taken < quickest * 0.95 ? 0 : steady + 1;
    quickest = Math.min(quickest, taken);
  }

  return Math.min(Math.max((tried * BUDGET) / quickest, COARSEST), FINEST);
};

export { toFineness };
