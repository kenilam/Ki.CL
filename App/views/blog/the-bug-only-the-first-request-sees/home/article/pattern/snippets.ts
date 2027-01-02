const GET = `const get = (key) => {
  // Not awaited: the answer is for the next request.
  refresh(key);

  return cache.get(key) ?? fallback;
};`;

export { GET };
