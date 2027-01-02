// Partials
import { SIZE, toFloats, type Air } from './air';
import { createRods } from './rods';
import { createSolver, type Body } from './solver';

type Options = {
  body: Body;
  device: GPUDevice;
  fineness: number;
  format: GPUTextureFormat;
};

/** The rods and the fluid that moves them. The finer they are, the more there are and the smaller each one is. */
const createBody = ({ body, device, fineness, format }: Options) => {
  const air = device.createBuffer({
    size: SIZE * 4,
    usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST,
  });
  const solver = createSolver({ air, body, device, fineness });
  const rods = createRods({ air, device, format, solver });
  const size = fineness ** (-1 / 3);
  let time = 0;

  const step = (page: Air, aspect: number, commands: GPUCommandEncoder) => {
    time += page.passed;
    device.queue.writeBuffer(
      air,
      0,
      toFloats(page, { aspect, grid: body.grid, size, time })
    );
    solver.step(commands);
  };

  return {
    destroy: () => {
      air.destroy();
      solver.destroy();
      rods.destroy();
    },
    draw: (page: Air, target: GPUTexture) => {
      const commands = device.createCommandEncoder();

      step(page, target.width / target.height, commands);
      rods.draw(commands, target, page.tones.paper);
      device.queue.submit([commands.finish()]);
    },
    settle: (page: Air, aspect: number, steps: number) => {
      for (let taken = 0; taken < steps; taken += 1) {
        const commands = device.createCommandEncoder();

        step(page, aspect, commands);
        device.queue.submit([commands.finish()]);
      }
    },
  };
};

export { createBody };
