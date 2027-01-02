// Partials
import type { Solver } from '@/flow/solver';
import { SHADER, SHADOW } from './shaders';
import { toRod } from './to-rod';

type Options = {
  air: GPUBuffer;
  device: GPUDevice;
  format: GPUTextureFormat;
  solver: Solver;
};

const SAMPLES = 4;

const SHADE = 2048;

/** One rod in this many is glass. */
const GLASS = 3;

const DEPTH_FORMAT = 'depth32float';

const createRods = ({ air, device, format, solver }: Options) => {
  const { indices, points } = toRod();
  const toBuffer = (
    data: Float32Array<ArrayBuffer> | Uint16Array<ArrayBuffer>,
    usage: number
  ) => {
    const buffer = device.createBuffer({
      size: data.byteLength,
      usage: usage | GPUBufferUsage.COPY_DST,
    });

    device.queue.writeBuffer(buffer, 0, data);

    return buffer;
  };
  const shape = toBuffer(points, GPUBufferUsage.VERTEX);
  const order = toBuffer(indices, GPUBufferUsage.INDEX);
  const shade = device.createTexture({
    format: DEPTH_FORMAT,
    size: [SHADE, SHADE],
    usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.TEXTURE_BINDING,
  });
  const vertex = {
    buffers: [
      {
        arrayStride: 24,
        attributes: [
          { format: 'float32x3', offset: 0, shaderLocation: 0 },
          { format: 'float32x3', offset: 12, shaderLocation: 1 },
        ],
      },
    ],
  } satisfies Partial<GPUVertexState>;
  const depthStencil = {
    depthCompare: 'less',
    depthWriteEnabled: true,
    format: DEPTH_FORMAT,
  } as const;

  const caster = device.createRenderPipeline({
    depthStencil: { ...depthStencil, depthBias: 2, depthBiasSlopeScale: 2 },
    layout: 'auto',
    vertex: { ...vertex, module: device.createShaderModule({ code: SHADOW }) },
  });
  const module = device.createShaderModule({ code: SHADER });
  const drawer = device.createRenderPipeline({
    depthStencil,
    fragment: { entryPoint: 'glaze', module, targets: [{ format }] },
    layout: 'auto',
    multisample: { count: SAMPLES },
    vertex: { ...vertex, module },
  });
  const glazier = device.createRenderPipeline({
    depthStencil,
    fragment: { entryPoint: 'glass', module, targets: [{ format }] },
    layout: 'auto',
    multisample: { count: SAMPLES },
    vertex: { ...vertex, module },
  });
  const buffers = [air, solver.rods].map((buffer, binding) => {
    return { binding, resource: { buffer } };
  });
  const casting = device.createBindGroup({
    entries: buffers,
    layout: caster.getBindGroupLayout(0),
  });
  const lights = [
    ...buffers,
    { binding: 2, resource: shade.createView() },
    {
      binding: 3,
      resource: device.createSampler({
        compare: 'less',
        magFilter: 'linear',
        minFilter: 'linear',
      }),
    },
  ];
  const drawing = device.createBindGroup({
    entries: lights,
    layout: drawer.getBindGroupLayout(0),
  });
  const lens = device.createSampler({
    magFilter: 'linear',
    minFilter: 'linear',
  });
  const stones = Math.round(solver.count * (1 - 1 / GLASS));
  const toLayers = ({ height, width }: GPUTexture) => {
    const size = [width, height];
    const usage = GPUTextureUsage.RENDER_ATTACHMENT;
    const smooth = device.createTexture({
      format,
      sampleCount: SAMPLES,
      size,
      usage,
    });
    const depth = device.createTexture({
      format: DEPTH_FORMAT,
      sampleCount: SAMPLES,
      size,
      usage,
    });
    // The stone rods alone, for the glass ones to bend.
    const behind = device.createTexture({
      format,
      size,
      usage: usage | GPUTextureUsage.TEXTURE_BINDING,
    });

    return {
      behind,
      depth,
      glazing: device.createBindGroup({
        entries: [
          ...lights,
          { binding: 4, resource: behind.createView() },
          { binding: 5, resource: lens },
        ],
        layout: glazier.getBindGroupLayout(0),
      }),
      smooth,
    };
  };
  const fill = (pass: GPURenderPassEncoder, count: number, from = 0) => {
    pass.setVertexBuffer(0, shape);
    pass.setIndexBuffer(order, 'uint16');
    pass.drawIndexed(indices.length, count, 0, 0, from);
    pass.end();
  };

  const toDepth = (texture: GPUTexture, depthLoadOp: GPULoadOp) => {
    return {
      depthClearValue: 1,
      depthLoadOp,
      depthStoreOp: 'store',
      view: texture.createView(),
    } as const;
  };

  let layers: ReturnType<typeof toLayers> | null = null;

  const clear = () => {
    [layers?.smooth, layers?.depth, layers?.behind].forEach((texture) => {
      texture?.destroy();
    });
  };

  return {
    destroy: () => {
      clear();
      shade.destroy();
    },
    draw: (
      commands: GPUCommandEncoder,
      target: GPUTexture,
      paper: number[]
    ) => {
      const { height, width } = target;

      // Made again when the window changes size.
      if (layers?.smooth.width !== width || layers.smooth.height !== height) {
        clear();
        layers = toLayers(target);
      }

      const { behind, depth, glazing, smooth } = layers;
      const view = smooth.createView();
      const cast = commands.beginRenderPass({
        colorAttachments: [],
        depthStencilAttachment: toDepth(shade, 'clear'),
      });

      cast.setPipeline(caster);
      cast.setBindGroup(0, casting);
      fill(cast, solver.count);

      const stone = commands.beginRenderPass({
        colorAttachments: [
          {
            clearValue: [...paper, 1],
            loadOp: 'clear',
            resolveTarget: behind.createView(),
            storeOp: 'store',
            view,
          },
        ],
        depthStencilAttachment: toDepth(depth, 'clear'),
      });

      stone.setPipeline(drawer);
      stone.setBindGroup(0, drawing);
      fill(stone, stones);

      const glass = commands.beginRenderPass({
        colorAttachments: [
          {
            loadOp: 'load',
            resolveTarget: target.createView(),
            storeOp: 'discard',
            view,
          },
        ],
        depthStencilAttachment: toDepth(depth, 'load'),
      });

      glass.setPipeline(glazier);
      glass.setBindGroup(0, glazing);
      fill(glass, solver.count - stones, stones);
    },
  };
};

export { createRods };
