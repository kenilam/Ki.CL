// Partials
import { AIR } from '@/flow/air';
import { ROD } from '@/flow/rod';

// Constants
import { AWAY, ROWS } from '@/flow/constants';

const SHARED = /* wgsl */ `
  ${AIR}
  ${ROD}

  @group(0) @binding(0) var<uniform> air: Air;
  @group(0) @binding(1) var<storage, read> rods: array<Rod>;

  const HALF_ROWS = ${ROWS / 2}.0;
  const KEY = vec3f(-0.44, 0.66, 0.61);

  /* A rod lies along the way it moves. */
  fn toTurn(facing: vec3f) -> mat3x3f {
    let ahead = normalize(facing + vec3f(0.0, 0.0001, 0.0));
    let across = normalize(cross(vec3f(0.0, 0.0, 1.0), ahead));

    return mat3x3f(across, cross(ahead, across), ahead);
  }

  fn toPlace(rod: Rod, point: vec3f) -> vec3f {
    let size = clamp(rod.density * 0.3 + 0.65, 0.0, 1.0);
    let middle = rod.place - air.grid * 0.5;

    return (middle + toTurn(rod.facing) * point * size * air.size) * air.scale;
  }

  /* The window as the light sees it, from 0 to 1. */
  fn toShade(place: vec3f) -> vec3f {
    let across = normalize(cross(vec3f(0.0, 1.0, 0.0), KEY));
    let up = cross(KEY, across);
    let reach = HALF_ROWS * length(vec2f(air.aspect, 1.0)) * 1.25;

    return vec3f(
      dot(place, across) / reach,
      dot(place, up) / reach,
      0.5 - dot(place, KEY) / reach * 0.4
    );
  }
`;

const SHADOW = /* wgsl */ `
  ${SHARED}

  @vertex
  fn main(
    @builtin(instance_index) index: u32,
    @location(0) point: vec3f,
    @location(1) normal: vec3f
  ) -> @builtin(position) vec4f {
    return vec4f(toShade(toPlace(rods[index], point)), 1.0);
  }
`;

const SHADER = /* wgsl */ `
  ${SHARED}

  @group(0) @binding(2) var shade: texture_depth_2d;
  @group(0) @binding(3) var compare: sampler_comparison;
  @group(0) @binding(4) var behind: texture_2d<f32>;
  @group(0) @binding(5) var lens: sampler;

  const AWAY = ${AWAY}.0;
  const LENS = AWAY / HALF_ROWS;

  struct Seen {
    @builtin(position) clip: vec4f,
    @location(0) place: vec3f,
    @location(1) normal: vec3f,
    @location(2) @interpolate(flat) kind: u32,
  }

  @vertex
  fn draw(
    @builtin(instance_index) index: u32,
    @location(0) point: vec3f,
    @location(1) normal: vec3f
  ) -> Seen {
    let rod = rods[index];
    let place = toPlace(rod, point);
    let gap = AWAY - place.z;

    /* Seen from 60 cells away to 180, which leaves room in front of the body and behind it. */
    return Seen(
      vec4f(place.x * LENS / air.aspect, place.y * LENS, (gap - 60.0) * 1.5, gap),
      place,
      toTurn(rod.facing) * normal,
      u32(fract(f32(index) * 0.618) > 0.5)
    );
  }

  /* Past 1 the stone is nearly white, and so are its shaded sides and the glass. */
  fn toPale(stone: f32) -> f32 {
    return clamp(stone - 1.0, 0.0, 1.0);
  }

  fn toLit(place: vec3f) -> f32 {
    let at = toShade(place);
    let spot = vec2f(at.x, -at.y) * 0.5 + 0.5;
    var lit = 0.0;

    for (var i = 0; i < 4; i += 1) {
      let off = (vec2f(f32(i % 2), f32(i / 2)) - 0.5) * 1.5 / 2048.0;

      lit += textureSampleCompareLevel(shade, compare, spot + off, at.z - 0.002);
    }

    return lit * 0.25;
  }

  /* A lamp as it shows in a mirror that looks this way: 1 inside it, 0 past its soft edge. */
  fn toLamp(way: vec3f, middle: vec3f, across: vec3f, half: vec2f) -> f32 {
    let front = normalize(-middle);
    let right = normalize(across - front * dot(across, front));
    let up = cross(front, right);
    let gap = dot(middle, front) / min(dot(way, front), -0.0001);
    let at = way * gap - middle;
    let edge = (half - abs(vec2f(dot(at, right), dot(at, up)))) / 0.5;

    return select(0.0, 1.0, dot(way, front) < 0.0) * smoothstep(-0.6, 1.0, min(edge.x, edge.y));
  }

  /* The lamps of the blog's studio, in the same places. */
  fn toStudio(way: vec3f) -> f32 {
    let x = vec3f(1.0, 0.0, 0.0);
    let z = vec3f(0.0, 0.0, 1.0);

    return 0.12
      + 6.0 * toLamp(way, vec3f(0.0, 6.0, 2.0), x, vec2f(4.0, 1.0))
      + 3.0 * toLamp(way, vec3f(-6.0, 1.0, 2.0), z, vec2f(1.5, 4.0))
      + 1.5 * toLamp(way, vec3f(6.0, 1.0, 2.0), z, vec2f(1.5, 4.0))
      + 4.0 * toLamp(way, vec3f(0.0, 3.0, -6.0), x, vec2f(5.0, 0.3))
      + 4.0 * toLamp(way, vec3f(-4.0, 1.0, 8.5), x, vec2f(0.4, 6.0))
      + 4.0 * toLamp(way, vec3f(6.0, 1.0, 7.0), x, vec2f(0.5, 6.0))
      + 3.0 * toLamp(way, vec3f(3.0, 3.0, 8.0), x, vec2f(1.0, 1.0));
  }

  /* From light to the screen: film-like, so the brightest parts roll off to white. */
  fn toScreen(light: vec3f) -> vec3f {
    let film = light * (2.51 * light + 0.03) / (light * (2.43 * light + 0.59) + 0.14);

    return pow(clamp(film, vec3f(0.0), vec3f(1.0)), vec3f(1.0 / 2.2));
  }

  struct Face { normal: vec3f, toward: vec3f, lit: f32, edge: f32 }

  fn toFace(seen: Seen) -> Face {
    let normal = normalize(seen.normal);
    let toward = normalize(vec3f(-seen.place.xy, AWAY - seen.place.z));

    return Face(normal, toward, toLit(seen.place), 1.0 - clamp(dot(normal, toward), 0.0, 1.0));
  }

  /* What the glaze mirrors: the studio, the strong light and the one the mouse carries. */
  fn toShine(face: Face, place: vec3f, tint: vec3f) -> vec3f {
    let bounce = reflect(-face.toward, face.normal);
    let mouse = normalize(vec3f(air.pointer.xy, 26.0) - place);
    let studio = toStudio(bounce) * mix(0.2, 1.0, face.lit);

    let light = studio * (0.045 + 0.6 * pow(face.edge, 5.0))
      + pow(max(dot(bounce, KEY), 0.0), 160.0) * face.lit * 2.2
      + pow(max(dot(bounce, mouse), 0.0), 60.0) * air.glow * 0.9;

    return pow(tint, vec3f(2.2)) * light * air.rims[0].a;
  }

  /* Blue from above and red from below. */
  fn toRim(face: Face) -> vec3f {
    return mix(air.rims[1].rgb, air.rims[0].rgb, face.normal.y * 0.5 + 0.5);
  }

  /* The same colours as light, caught on the edges. */
  fn toRims(face: Face) -> vec3f {
    return pow(toRim(face), vec3f(2.2)) * pow(face.edge, 2.4) * 0.5;
  }

  /* Light added to nearly white stone only makes it whiter, so there the colours are a stain. */
  fn toStain(face: Face, stone: f32) -> vec3f {
    return mix(vec3f(1.0), toRim(face), toPale(stone) * (0.04 + 0.34 * smoothstep(0.1, 0.8, face.edge)));
  }

  @fragment
  fn glaze(seen: Seen) -> @location(0) vec4f {
    let face = toFace(seen);
    let deep = smoothstep(-14.0, 6.0, seen.place.z);
    let soft = 0.08 + 0.05 * face.normal.y + 0.04 * face.normal.z;
    let strong = max(dot(face.normal, KEY), 0.0) * face.lit * 0.5;
    let under = pow(air.rims[2].rgb, vec3f(2.2)) * max(-face.normal.y, 0.0) * 0.14;
    let tint = air.tints[seen.kind];
    /* The light takes the tint as well, or only the edges would show it. */
    let light = (soft * 1.3 + strong) * mix(vec3f(1.0), pow(tint.rgb, vec3f(2.2)), 0.6) + under;
    let stone = tint.a * light * mix(mix(0.4, 0.75, toPale(tint.a)), 1.0, deep);

    return vec4f(toScreen(stone + toShine(face, seen.place, tint.rgb) + toRims(face) * deep) * toStain(face, tint.a), 1.0);
  }

  /* Shows the stone behind it, bent, as the lens on the blog does, and darker where the glass is thick. */
  @fragment
  fn glass(seen: Seen) -> @location(0) vec4f {
    let face = toFace(seen);
    let size = vec2f(textureDimensions(behind));
    let bend = vec2f(-face.normal.x, face.normal.y) * (0.012 + 0.03 * face.edge);
    let spot = seen.clip.xy / size + bend * vec2f(1.0 / air.aspect, 1.0);
    let past = textureSampleLevel(behind, lens, spot, 0.0).rgb;
    let tint = air.tints[seen.kind];
    let dim = mix(vec2f(0.18, 0.4), vec2f(0.03, 0.15), toPale(tint.a));
    let thick = 1.0 - dim.x - dim.y * smoothstep(0.35, 1.0, face.edge);
    let body = vec3f(tint.a * 0.012 * (0.5 + face.lit));
    let light = body + toShine(face, seen.place, tint.rgb) * 1.6 + toRims(face);
    let shine = toScreen(light);

    /* Laid over each other like light on light, so white stays white. */
    return vec4f((1.0 - (1.0 - past * thick) * (1.0 - shine * 0.85)) * toStain(face, tint.a), 1.0);
  }
`;

export { SHADER, SHADOW };
