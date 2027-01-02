// Constants
import { AWAY, ROWS } from '@/flow/constants';

// Partials
import { AIR } from '@/flow/air';
import { ROD } from '@/flow/rod';

/*
 * A fluid in five passes, the MLS-MPM method: the rods hand their speed to a grid, the grid evens out the pressure, and the
 * rods take the result back.
 *
 * Adapted from two projects under the MIT License:
 * https://github.com/matsuoka-601/WebGPU-Ocean, Copyright (c) 2025 matsuoka-601
 * https://github.com/holtsetio/flow, Copyright (c) 2025 Holtsetio
 *
 * Ours has no box. A pull towards a place that moves holds the body together.
 */
const toShared = (number: 'i32' | 'atomic<i32>') => {
  return /* wgsl */ `
    ${AIR}
    ${ROD}

    struct Cell { x: ${number}, y: ${number}, z: ${number}, mass: ${number} }

    @group(0) @binding(0) var<uniform> air: Air;
    @group(0) @binding(1) var<storage, read_write> rods: array<Rod>;
    @group(0) @binding(2) var<storage, read_write> cells: array<Cell>;

    /* A grid that many rods add to at once has to hold whole numbers. */
    const FIXED = 1000000.0;
    const REST = 0.5;
    const STIFFNESS = 3.0;
    const THICK = 0.02;

    /* A smaller rod weighs less, so more of them fill the same body. */
    fn toMass() -> f32 {
      return air.size * air.size * air.size;
    }

    fn toIndex(cell: vec3i) -> i32 {
      let grid = vec3i(air.grid);
      let held = clamp(cell, vec3i(0), grid - 1);

      return (held.x * grid.y + held.y) * grid.z + held.z;
    }

    /* Where a place in the grid shows in the window. */
    fn toSeen(place: vec3f) -> vec2f {
      let middle = place - air.grid * 0.5;

      return middle.xy * ${AWAY}.0 / (${AWAY}.0 - middle.z);
    }

    fn toWeights(place: vec3f) -> array<vec3f, 3> {
      let off = fract(place) - 0.5;

      return array<vec3f, 3>(
        0.5 * (0.5 - off) * (0.5 - off),
        0.75 - off * off,
        0.5 * (0.5 + off) * (0.5 + off)
      );
    }

  `;
};

/** Runs the body once for each of the 27 cells around a rod. */
const around = (body: string) => {
  return /* wgsl */ `
    for (var i = 0; i < 27; i += 1) {
      let step = vec3i(i / 9, (i / 3) % 3, i % 3);
      let weight = weights[step.x].x * weights[step.y].y * weights[step.z].z;
      let cell = vec3i(floor(rod.place)) + step - 1;
      let off = vec3f(cell) + 0.5 - rod.place;
      let index = toIndex(cell);

      ${body}
    }
  `;
};

const ENTRY = /* wgsl */ `
  @compute @workgroup_size(64)
  fn main(@builtin(global_invocation_id) id: vec3u)`;

const CLEAR = /* wgsl */ `
  ${toShared('i32')}

  ${ENTRY} {
    _ = air.time;
    _ = rods[0].density;

    if (id.x < arrayLength(&cells)) {
      cells[id.x] = Cell(0, 0, 0, 0);
    }
  }
`;

const SCATTER = /* wgsl */ `
  ${toShared('atomic<i32>')}

  ${ENTRY} {
    if (id.x >= arrayLength(&rods)) { return; }

    let rod = rods[id.x];
    let weights = toWeights(rod.place);
    let mass = toMass();

    ${around(/* wgsl */ `
      let speed = vec3i(weight * mass * (rod.velocity + rod.spin * off) * FIXED);

      atomicAdd(&cells[index].x, speed.x);
      atomicAdd(&cells[index].y, speed.y);
      atomicAdd(&cells[index].z, speed.z);
      atomicAdd(&cells[index].mass, i32(weight * mass * FIXED));
    `)}
  }
`;

const PRESS = /* wgsl */ `
  ${toShared('atomic<i32>')}

  ${ENTRY} {
    if (id.x >= arrayLength(&rods)) { return; }

    let rod = rods[id.x];
    let weights = toWeights(rod.place);
    var density = 0.0;

    ${around(/* wgsl */ `
      density += f32(atomicLoad(&cells[index].mass)) / FIXED * weight;
    `)}

    density = max(density, 0.001);
    rods[id.x].density = mix(rod.density, density, 0.05);

    let pressure = max(0.0, STIFFNESS * (pow(density / REST, 5.0) - 1.0));
    let strain = (rod.spin + transpose(rod.spin)) * THICK;
    let stress = mat3x3f(
      strain[0] - vec3f(pressure, 0.0, 0.0),
      strain[1] - vec3f(0.0, pressure, 0.0),
      strain[2] - vec3f(0.0, 0.0, pressure)
    );
    let force = stress * (-4.0 * toMass() / density * air.step);

    ${around(/* wgsl */ `
      let speed = vec3i(force * off * weight * FIXED);

      atomicAdd(&cells[index].x, speed.x);
      atomicAdd(&cells[index].y, speed.y);
      atomicAdd(&cells[index].z, speed.z);
    `)}
  }
`;

const MOVE = /* wgsl */ `
  ${toShared('i32')}

  ${ENTRY} {
    _ = rods[0].density;

    if (id.x >= arrayLength(&cells)) { return; }

    let cell = cells[id.x];

    if (cell.mass <= 0) { return; }

    let index = vec3i(vec3u(
      id.x / u32(air.grid.z) / u32(air.grid.y),
      id.x / u32(air.grid.z) % u32(air.grid.y),
      id.x % u32(air.grid.z)
    ));
    let isEdge = (index < vec3i(2)) | (index > vec3i(air.grid) - 3);
    var speed = vec3f(vec3i(cell.x, cell.y, cell.z)) / f32(cell.mass);

    speed = select(speed, vec3f(0.0), isEdge);

    let held = vec3i(speed * FIXED);

    cells[id.x] = Cell(held.x, held.y, held.z, cell.mass);
  }
`;

const GATHER = /* wgsl */ `
  ${toShared('i32')}

  fn zigzag(at: vec3f) -> vec3f {
    return abs(fract(at) - 0.5);
  }

  /* A cheap noise with a direction, which wanders with time. */
  fn toWind(place: vec3f) -> vec3f {
    var at = place * 0.015;
    var base = at;
    var wind = vec3f(0.0);
    var scale = 1.4;

    for (var i = 0; i < 4; i += 1) {
      let bend = base * 2.0;

      at += vec3f(
        zigzag(vec3f(bend.z + zigzag(bend).y)).x,
        zigzag(vec3f(bend.z + zigzag(bend).x)).x,
        zigzag(vec3f(bend.y + zigzag(bend).x)).x
      ) + air.time * 0.011;
      base = base * 1.8;
      scale *= 1.5;
      at *= 1.2;
      wind += zigzag(at.zxy + zigzag(at + zigzag(at.yzx))) / scale;
      base += 0.14;
    }

    return normalize(wind - 0.285);
  }

  /* Long waves that bend one another and roll along. */
  fn toSwell(place: vec3f) -> f32 {
    let bent = sin(place.x * 0.13 + air.time * 0.35) * 1.6;
    let leant = cos(place.y * 0.12 - air.time * 0.25) * 1.5;

    return sin(place.y * 0.19 + place.z * 0.09 + bent + air.time * 0.6) + 0.7 * sin(place.x * 0.21 - place.z * 0.07 + leant - air.time * 0.45);
  }

  /* Along the waves, never into one another, so neighbours turn together and no place empties. Crests come forward. */
  fn toCurrent(place: vec3f) -> vec3f {
    let here = toSwell(place);
    let across = toSwell(place + vec3f(0.5, 0.0, 0.0)) - here;
    let up = toSwell(place + vec3f(0.0, 0.5, 0.0)) - here;

    return vec3f(up, -across, 0.0) * 20.0 + vec3f(0.0, 0.0, here * 0.8);
  }

  ${ENTRY} {
    if (id.x >= arrayLength(&rods)) { return; }

    let rod = rods[id.x];
    let weights = toWeights(rod.place);
    var velocity = vec3f(0.0);
    var spin = mat3x3f();

    ${around(/* wgsl */ `
      let cell_ = cells[index];
      let speed = vec3f(vec3i(cell_.x, cell_.y, cell_.z)) / FIXED * weight;

      velocity += speed;
      spin += mat3x3f(speed * off.x, speed * off.y, speed * off.z);
    `)}

    /* Keeping some of its own speed lets a rod slip past the others, where the grid alone would glue them together. */
    velocity = mix(velocity, rod.velocity, 0.45);

    let seen = toSeen(rod.place);
    let chance = fract(vec3f(f32(id.x)) * vec3f(0.7549, 0.5698, 0.3247));

    /* No rod has a place of its own: the body is only held in on the empty side. */
    let extent = max(air.side.zw * 0.5, vec2f(1.0));
    let off = (seen - air.side.xy) / extent;
    let held = seen - off * max(0.0, 1.0 - 0.75 / max(length(off), 0.001)) * extent;
    /* The waves would carry a small body off whole, so a small side holds harder. */
    let hold = pow(max(1.0, 12.0 / min(extent.x, extent.y)), 2.0);
    let pull = (held - seen) * 0.08 * hold;
    let depth = rod.place.z - air.grid.z * (0.5 + (chance.z - 0.5) * 0.6);

    velocity += (vec3f(pull * min(1.0, 1.8 * hold / max(length(pull), 0.001)), depth * -0.04) - toWind(rod.place) * 0.2) * air.step;
    velocity += (toCurrent(rod.place) - velocity) * 0.3 * (1.0 - air.stir) * air.step;

    /* The mouse drags along what lies near it, and lifts it a little. */
    let mouse = air.pointer.xy / air.scale;
    let reach = pow(max(0.0, 1.0 - distance(seen, mouse) * 0.1), 2.0);
    let drag = air.pointer.zw / air.scale * reach;

    velocity += vec3f(drag, length(drag) * 0.25);

    /* The page carries the body with it, some columns faster than others. */
    velocity.y += air.scroll * (0.5 + 0.3 * sin(rod.place.x * 0.3)) * air.step;

    /* An experiment that arrives blows it apart, each rod its own way. */
    let blast = normalize(chance - 0.5) + vec3f(seen / ${ROWS / 2}.0, 0.0);

    velocity += blast * air.stir * (1.0 + chance.y * 2.0) * 1.6 * air.step;

    /* With no water around it to slow it, something has to. */
    velocity *= exp(-air.step * 0.2);
    velocity *= min(1.0, 6.0 / max(length(velocity), 0.001));

    let place = clamp(rod.place + velocity * air.step, vec3f(2.0), air.grid - 3.0);

    rods[id.x].place = place;
    /* No two weigh quite the same, or they would line up. */
    rods[id.x].velocity = velocity * (1.0 - fract(f32(id.x) * 0.618) * 0.002);
    rods[id.x].spin = spin * 4.0;
    rods[id.x].facing = mix(rod.facing, velocity, 0.1);
  }
`;

export { CLEAR, GATHER, MOVE, PRESS, SCATTER };
