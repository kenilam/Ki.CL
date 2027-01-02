const GET = `const get = (key) => {
  // Not awaited, so this request doesn't wait for it.
  refresh(key);

  return cache.get(key) ?? fallback;
};`;

export { GET };
