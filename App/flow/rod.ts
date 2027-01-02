/** One rod, as the solver writes it and the drawing reads it. */
const ROD = /* wgsl */ `
  struct Rod {
    place: vec3f,
    density: f32,
    velocity: vec3f,
    spin: mat3x3f,
    facing: vec3f,
  }
`;

export { ROD };
