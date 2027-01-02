const WRITTEN = `import { setTimeout } from 'node:timers/promises';

const written = async (accept, write) => {
  const page = write(accept);

  if (answered(accept)) {
    return page;
  }

  // Waits for the translations, for at most three seconds.
  await Promise.race([load(accept), setTimeout(3000)]);

  return write(accept);
};`;

export { WRITTEN };
