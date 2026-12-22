import { CLASS_NAME as ROOT } from '@/views/blog/ai-optimization/constants';

const CLASS_NAME = `${ROOT}__why`;

const STEPS = ['script', 'check', 'words'] as const;

const READERS = ['person', 'headless', 'plain'] as const;

/** How many of the steps each reader gets through. */
const PASSED = { headless: 1, person: 3, plain: 0 };

export { CLASS_NAME, PASSED, READERS, STEPS };
