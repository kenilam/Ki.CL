/** TypeScript's DOM library describes WebGPU's objects, but not these names yet. */
declare const GPUBufferUsage: {
  readonly COPY_DST: number;
  readonly INDEX: number;
  readonly STORAGE: number;
  readonly UNIFORM: number;
  readonly VERTEX: number;
};

declare const GPUTextureUsage: {
  readonly RENDER_ATTACHMENT: number;
  readonly TEXTURE_BINDING: number;
};

interface HTMLCanvasElement {
  getContext(contextId: 'webgpu'): GPUCanvasContext | null;
}
