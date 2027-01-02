const WORD = `const word = (key, accept) => {
  // Not awaited: the answer is for the next request.
  refresh(accept);

  return translations.get(accept)?.[key] ?? english[key];
};`;

export { WORD };
