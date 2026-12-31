/** Each block by where it stands, and how far up its climb it starts, from 0 to 1. */
const BLOCKS = [
  { size: 0.2, start: 0.05, x: -1.85, z: -0.3 },
  { size: 0.13, start: 0.55, x: -1.55, z: 0.1 },
  { size: 0.24, start: 0.8, x: -1.1, z: -0.5 },
  { size: 0.15, start: 0.3, x: -0.75, z: -0.1 },
  { size: 0.18, start: 0.65, x: -0.2, z: 0.15 },
  { size: 0.26, start: 0.15, x: 0.15, z: -0.4 },
  { size: 0.14, start: 0.9, x: 0.45, z: 0 },
  { size: 0.22, start: 0.45, x: 0.85, z: -0.45 },
  { size: 0.16, start: 0.72, x: 1.25, z: 0.1 },
  { size: 0.25, start: 0.95, x: 1.6, z: -0.25 },
  { size: 0.13, start: 0.25, x: 1.95, z: -0.55 },
];

const CLIMB = 3.4;

export { BLOCKS, CLIMB };
