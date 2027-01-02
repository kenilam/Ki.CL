// Partials
import { GATHER, MOVE, PRESS, SCATTER, CLEAR } from './shaders';

type Body = {
  /** Rods, when they are not any finer. */
  amount: number;
  /** How many rods may take the place of one at most. As fine as the graphics card can draw when left out. */
  finest?: number;
  /** Cells across, up and deep. */
  grid: number[];
  /** A place in the grid for a rod to start in. */
  toStart: () => number[];
};

type Options = {
  air: GPUBuffer;
  body: Body;
  device: GPUDevice;
  /** How many rods take the place of one. */
  fineness: number;
};

/** Floats that hold one rod, and whole numbers that hold one cell. */
const ROD = 24;

const CELL = 4;

const GROUP = 64;

const createSolver = ({ air, body, device, fineness }: Options) => {
  const { amount, grid, toStart } = body;
  const [columns, rows, depth] = grid;
  const count = Math.round(amount * fineness);
  const cells = columns * rows * depth;
  const start = new Float32Array(count * ROD);

  for (let index = 0; index < count; index += 1) {
    start.set([...toStart(), 1], index * ROD);
    // Which way it points, until it has moved.
    start.set(
      [Math.random() - 0.5, Math.random() - 0.5, 0.1],
      index * ROD + 20
    );
  }

  const rods = device.createBuffer({
    size: start.byteLength,
    usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST,
  });
  const field = device.createBuffer({
    size: cells * CELL * 4,
    usage: GPUBufferUsage.STORAGE,
  });

  device.queue.writeBuffer(rods, 0, start);

  const passes = [
    { code: CLEAR, size: cells },
    { code: SCATTER, size: count },
    { code: PRESS, size: count },
    { code: MOVE, size: cells },
    { code: GATHER, size: count },
  ].map(({ code, size }) => {
    const pipeline = device.createComputePipeline({
      compute: { module: device.createShaderModule({ code }) },
      layout: 'auto',
    });

    return {
      bindings: device.createBindGroup({
        entries: [air, rods, field].map((buffer, binding) => {
          return { binding, resource: { buffer } };
        }),
        layout: pipeline.getBindGroupLayout(0),
      }),
      pipeline,
      size,
    };
  });

  return {
    count,
    destroy: () => {
      [rods, field].forEach((buffer) => {
        buffer.destroy();
      });
    },
    rods,
    step: (commands: GPUCommandEncoder) => {
      const pass = commands.beginComputePass();

      passes.forEach(({ bindings, pipeline, size }) => {
        pass.setPipeline(pipeline);
        pass.setBindGroup(0, bindings);
        pass.dispatchWorkgroups(Math.ceil(size / GROUP));
      });
      pass.end();
    },
  };
};

type Solver = ReturnType<typeof createSolver>;

export { createSolver, type Body, type Solver };
