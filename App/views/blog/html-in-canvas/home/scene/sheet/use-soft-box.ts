import { useEffect, useMemo } from 'react';

// Libraries
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// Three
import { THREE } from '@/three';

type Size = { depth: number; height: number; radius: number; width: number };

/** Close enough together that a wave bends the sheet smoothly. */
const STEP = 0.05;
const SLICES = 8;
const BEVEL = 0.045;

/** A flat box with round corners and soft edges, cut finely enough to bend. */
const toSoftBox = ({ depth, height, radius, width }: Size) => {
  const box = new THREE.BoxGeometry(
    width,
    height,
    depth,
    Math.ceil(width / STEP),
    Math.ceil(height / STEP),
    SLICES
  );

  box.deleteAttribute('normal');
  box.deleteAttribute('uv');

  const geometry = mergeVertices(box);
  const { position } = geometry.attributes;
  const at = new THREE.Vector3();
  const places: number[] = [];

  for (let index = 0; index < position.count; index++) {
    at.fromBufferAttribute(position, index);

    // Squares off the corner into a quarter of a circle.
    const overX = Math.abs(at.x) - (width / 2 - radius);
    const overY = Math.abs(at.y) - (height / 2 - radius);

    if (overX > 0 && overY > 0) {
      const pull = Math.max(overX, overY) / Math.hypot(overX, overY);

      at.x = Math.sign(at.x) * (width / 2 - radius + overX * pull);
      at.y = Math.sign(at.y) * (height / 2 - radius + overY * pull);
    }

    // Draws the front and back in at the edge, along a quarter of a circle.
    const turn = Math.max(0, Math.abs(at.z) / (depth / 2) - 0.25) / 0.75;
    const inset = BEVEL * (1 - Math.sqrt(Math.max(0, 1 - turn * turn)));

    at.x *= 1 - inset / (width / 2);
    at.y *= 1 - inset / (height / 2);

    position.setXYZ(index, at.x, at.y, at.z);
    places.push(at.x / width + 0.5, at.y / height + 0.5);
  }

  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(places, 2));
  geometry.computeVertexNormals();
  box.dispose();

  return geometry;
};

const useSoftBox = (size: Size) => {
  const geometry = useMemo(() => {
    return toSoftBox(size);
  }, [size]);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  return geometry;
};

export { useSoftBox };
