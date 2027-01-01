const KEY = `generateKeyPairSync('ec', { namedCurve: 'P-384' });`;

const VERIFY = `await jwtVerify(token, keys, {
  algorithms: ['ES384'],
  typ: 'at+jwt',
});`;

export { KEY, VERIFY };
