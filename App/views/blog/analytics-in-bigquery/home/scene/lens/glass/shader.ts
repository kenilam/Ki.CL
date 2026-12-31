const UNIFORMS = `
uniform sampler2D uPicture;
uniform vec2 uCentre;
uniform float uReach;
`;

/**
 * The picture is what lies behind the middle of the glass, drawn larger. Towards the rim it bends, as it does in a
 * thick lens, and the edge of the glass is a little darker.
 */
const GLASS = `
vec2 off = (gl_FragCoord.xy - uCentre) / uReach;
float away = min(length(off), 1.0);
vec4 behind = texture2D(uPicture, 0.5 + off * (0.4 + 0.1 * pow(away, 5.0)));
float edge = smoothstep(0.7, 1.0, away);
float shine = max(outgoingLight.r, max(outgoingLight.g, outgoingLight.b));
gl_FragColor = vec4(
  behind.rgb * (1.0 - 0.35 * edge) + outgoingLight,
  clamp(max(behind.a, shine + 0.08 + 0.2 * edge), 0.0, 1.0)
);
`;

const patch = (shader: { fragmentShader: string }) => {
  shader.fragmentShader = shader.fragmentShader
    .replace('#include <common>', `#include <common>${UNIFORMS}`)
    .replace('#include <dithering_fragment>', GLASS);
};

export { patch };
