// Partials
import type { Air } from './air';
import { createBody } from './body';
import type { Body } from './solver';
import { toFineness } from './to-fineness';

type Options = {
  body: Body;
  canvas: HTMLCanvasElement;
  page: Air;
  signal: AbortSignal;
};

/** Sharper than this costs more than it shows. */
const DENSEST = 1.5;

/** Rods the graphics card is timed with. Fewer, and the wait for its answer would count for more than the work. */
const TRIED = 30000;

/** Gives nothing where the browser or the graphics card has no WebGPU. */
const createFlow = async ({ body, canvas, page, signal }: Options) => {
  const adapter = await navigator.gpu?.requestAdapter();
  const device = await adapter?.requestDevice();
  const context = canvas.getContext('webgpu');

  // Left already, and timing it would slow the one that took its place.
  if (!device || !context || signal.aborted) {
    device?.destroy();

    return null;
  }

  const format = navigator.gpu.getPreferredCanvasFormat();
  const tried = TRIED / body.amount;

  context.configure({ alphaMode: 'opaque', device, format });

  const resize = () => {
    const scale = Math.min(window.devicePixelRatio, DENSEST);
    const width = Math.round(canvas.clientWidth * scale);
    const height = Math.round(canvas.clientHeight * scale);

    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
  };

  resize();

  const trial = createBody({ body, device, fineness: tried, format });
  const unseen = device.createTexture({
    format,
    size: [canvas.width, canvas.height],
    usage: GPUTextureUsage.RENDER_ATTACHMENT,
  });
  const fineness = await toFineness({
    device,
    draw: () => {
      trial.draw(page, unseen);
    },
    tried,
  });

  trial.destroy();
  unseen.destroy();

  const rods = createBody({
    body,
    device,
    fineness: Math.min(fineness, body.finest ?? Infinity),
    format,
  });

  return {
    destroy: () => {
      device.destroy();
    },
    draw: (latest: Air) => {
      resize();
      rods.draw(latest, context.getCurrentTexture());
    },
    settle: (latest: Air, steps: number) => {
      rods.settle(latest, canvas.width / canvas.height, steps);
    },
  };
};

type Flow = NonNullable<Awaited<ReturnType<typeof createFlow>>>;

export { createFlow, type Air, type Flow };
