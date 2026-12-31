// Three
import { THREE } from '@/three';

const toPoints = (corners: [number, number][]) => {
  return corners.map(([x, y]) => {
    return new THREE.Vector2(x, y);
  });
};

const upper = () => {
  const shape = new THREE.Shape(
    toPoints([
      [-0.3, 1.1],
      [0.3, 1.1],
      [1.08, -1.1],
      [0.54, -1.1],
      [0.38, -0.6],
      [-0.38, -0.6],
      [-0.54, -1.1],
      [-1.08, -1.1],
    ])
  );

  // Wound against the outline, or its walls face into the letter and aren't drawn.
  shape.holes.push(
    new THREE.Path(
      toPoints([
        [0, 0.5],
        [-0.23, -0.2],
        [0.23, -0.2],
      ])
    )
  );

  return shape;
};

/** A round bowl with a straight stem on its right, sharing the upper letter's baseline. */
const lower = () => {
  const radius = 0.75;
  const middle = -1.1 + radius;
  const shape = new THREE.Shape();

  shape.absarc(0, middle, radius, Math.PI / 2, (Math.PI * 3) / 2, false);
  shape.lineTo(radius, middle - radius);
  shape.lineTo(radius, middle + radius);
  shape.closePath();
  shape.holes.push(
    new THREE.Path().absarc(-0.02, middle, 0.31, 0, Math.PI * 2, true)
  );

  return shape;
};

const SHAPES = { lower, upper };

export { SHAPES };
