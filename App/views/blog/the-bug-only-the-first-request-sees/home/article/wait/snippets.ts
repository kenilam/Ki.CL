const WAIT = `import { setTimeout } from 'node:timers/promises';

const get = async (key) => {
  if (cache.has(key)) {
    refresh(key);

    return cache.get(key);
  }

  // Waits for the first answer, for at most three seconds.
  await Promise.race([load(key), setTimeout(3000)]);

  return cache.get(key) ?? fallback;
};`;

export { WAIT };
