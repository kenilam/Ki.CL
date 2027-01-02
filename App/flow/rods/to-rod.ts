type Corner = [number, number, number];

const SIGNS = [-1, 1];

const CORNERS = SIGNS.flatMap((x) => {
  return SIGNS.flatMap((y) => {
    return SIGNS.map((z): Corner => {
      return [x, y, z];
    });
  });
});

/** Across, across and along, in cells, with how round its edges are. */
const HALF: Corner = [0.42, 0.42, 1.5];

const ROUND = 0.17;

/** A box with its edges cut. Each corner has three points, one for each side it touches, so light bends over the cut. */
const toRod = () => {
  const points = CORNERS.flatMap((corner) => {
    return [0, 1, 2].map((side) => {
      const normal = corner.map((sign, axis) => {
        return axis === side ? sign : 0;
      });
      const place = corner.map((sign, axis) => {
        return sign * (HALF[axis] - (axis === side ? 0 : ROUND));
      });

      return [...place, ...normal];
    });
  });

  const find = (corner: Corner, side: number) => {
    return (
      CORNERS.findIndex((other) => {
        return other.every((sign, axis) => {
          return sign === corner[axis];
        });
      }) *
        3 +
      side
    );
  };

  const flip = (corner: Corner, axis: number) => {
    return corner.with(axis, -corner[axis]) as Corner;
  };

  const faces = [0, 1, 2].flatMap((side) => {
    const [next, last] = [(side + 1) % 3, (side + 2) % 3];

    return CORNERS.flatMap((corner) => {
      const across = find(flip(flip(corner, next), last), side);

      // Each side from two opposite corners, each cut edge from its two ends, and every corner once.
      return [
        ...(corner[next] === corner[last]
          ? [[find(corner, side), find(flip(corner, next), side), across]]
          : []),
        [
          find(corner, side),
          find(corner, next),
          find(flip(corner, last), corner[last] > 0 ? side : next),
        ],
        ...(side === 0
          ? [[find(corner, 0), find(corner, 1), find(corner, 2)]]
          : []),
      ];
    });
  });

  return {
    indices: new Uint16Array(faces.flat()),
    points: new Float32Array(points.flat()),
  };
};

export { toRod };
