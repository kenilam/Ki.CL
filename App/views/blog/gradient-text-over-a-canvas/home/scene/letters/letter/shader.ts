const VERTEX = `#include <common>
uniform float uOffset;
varying vec2 vAt;
`;

const PLACE = `#include <begin_vertex>
vAt = vec2(position.x + uOffset, position.y);
`;

const FRAGMENT = `#include <common>
uniform float uRadius;
uniform vec2 uMiddle;
uniform vec3 uFirst;
uniform vec3 uSecond;
uniform vec3 uThird;
varying vec2 vAt;
`;

/** A blurred ball, drawn only where it crosses the letters. Its colours run across it and it fades out towards its edge. */
const COLOUR = `#include <color_fragment>
vec2 from = (vAt - uMiddle) / uRadius;
float away = length(from);
float facing = sqrt(max(1.0 - away * away, 0.0));
float across = smoothstep(-0.6, 0.6, from.x * 0.8 - from.y * 0.6);
vec3 face = mix(uFirst, uSecond, across);
face = mix(face, uThird, smoothstep(0.1, 1.0, dot(from, vec2(-0.5, 0.85))) * 0.6);
face = mix(face * 0.85, mix(face, vec3(1.0), 0.1), facing);
float inside = 1.0 - smoothstep(0.55, 1.0, away);
diffuseColor.rgb = mix(diffuseColor.rgb, face, inside);
`;

export { COLOUR, FRAGMENT, PLACE, VERTEX };
