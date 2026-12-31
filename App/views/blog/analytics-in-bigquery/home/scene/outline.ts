// Three
import { THREE } from '@/three';

type Props = { corners: THREE.Vector2[]; round: number };

/** A closed shape through the corners, each cut back by `round` and curved. */
const toOutline = ({ corners, round }: Props) => {
  const shape = new THREE.Shape();

  corners.forEach((at, order) => {
    const before = corners.at(order - 1) ?? at;
    const after = corners[(order + 1) % corners.length];
    const start = before.clone().sub(at).setLength(round).add(at);
    const end = after.clone().sub(at).setLength(round).add(at);

    if (order) {
      shape.lineTo(start.x, start.y);
    } else {
      shape.moveTo(start.x, start.y);
    }

    shape.quadraticCurveTo(at.x, at.y, end.x, end.y);
  });

  shape.closePath();

  return shape;
};

export { toOutline };
