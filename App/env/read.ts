const read = <Name extends string>(names: readonly Name[]) => {
  const missing = names.filter((name) => {
    return !process.env[name];
  });

  if (missing.length > 0) {
    throw new Error(
      missing
        .map((name) => {
          return `${name} is not set in .env`;
        })
        .join('\n')
    );
  }

  return Object.fromEntries(
    names.map((name) => {
      return [name, process.env[name]];
    })
  ) as Record<Name, string>;
};

export { read };
