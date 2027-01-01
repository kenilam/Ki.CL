const TEXTURE = `canvas.addEventListener('paint', () => {
  gl.texElementSubImage2D(
    gl.TEXTURE_2D, 0, 0, 0, header
  );

  canvas.updateElementGeometry(header, {
    canvasTransform: new DOMMatrix(),
  });
});`;

const PREMULTIPLY = `gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);`;

export { TEXTURE, PREMULTIPLY };
