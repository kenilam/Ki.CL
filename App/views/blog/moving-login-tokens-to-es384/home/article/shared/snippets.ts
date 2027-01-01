const PUBLISHED = `{
  "kty": "EC",
  "crv": "P-384",
  "alg": "ES384",
  "use": "sig"
}`;

const VERIFY = `await jwtVerify(token, keys, {
  typ: 'at+jwt',
});`;

export { PUBLISHED, VERIFY };
