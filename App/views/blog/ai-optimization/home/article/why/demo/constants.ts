import { CLASS_NAME as ROOT } from '@/views/blog/ai-optimization/constants';

const CLASS_NAME = `${ROOT}__why`;

const STEPS = ['script', 'check', 'words'] as const;

/** How many of the steps each reader gets through. */
const READERS = { person: 3, headless: 1, plain: 0 } as const;

export { CLASS_NAME, READERS, STEPS };
