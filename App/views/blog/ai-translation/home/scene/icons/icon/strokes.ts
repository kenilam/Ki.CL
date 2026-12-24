import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js';

// Three
import { THREE } from '@/three';

// Constants
import {
  GRID,
  ICONS,
  UNIT,
  type Name,
} from '@/views/blog/ai-translation/home/scene/constants';

/** Tabler's lines are two steps of the grid wide. */
const RADIUS = UNIT;

const SEGMENTS = { along: 48, around: 20 };

/** An icon's flat curve, centred and the right way up, since SVG counts down from the top. */
class Stroke extends THREE.Curve<THREE.Vector3> {
  constructor(private readonly flat: THREE.Curve<THREE.Vector2>) {
    super();
  }

  getPoint(at: number, target = new THREE.Vector3()) {
    const { x, y } = this.flat.getPoint(at);

    return target.set((x - GRID / 2) * UNIT, (GRID / 2 - y) * UNIT, 0);
  }
}

const ball = (at: THREE.Vector3) => {
  return new THREE.SphereGeometry(
    RADIUS,
    SEGMENTS.around,
    SEGMENTS.around
  ).translate(at.x, at.y, at.z);
};

/** Each curve is a tube with a ball at both ends, which rounds the ends and fills the corners. */
const tube = (flat: THREE.Curve<THREE.Vector2>) => {
  const stroke = new Stroke(flat);

  return [
    new THREE.TubeGeometry(stroke, SEGMENTS.along, RADIUS, SEGMENTS.around),
    ball(stroke.getPoint(0)),
    ball(stroke.getPoint(1)),
  ];
};

const geometry = (name: Name) => {
  const paths = ICONS[name].strokes.map((d) => {
    return `<path d="${d}"/>`;
  });
  const parts = new SVGLoader()
    .parse(`<svg xmlns="http://www.w3.org/2000/svg">${paths.join('')}</svg>`)
    .paths.flatMap(({ subPaths }) => {
      return subPaths.flatMap(({ curves }) => {
        return curves.flatMap(tube);
      });
    });
  const merged = mergeGeometries(parts);

  parts.forEach((part) => {
    part.dispose();
  });

  return merged;
};

export { geometry };
