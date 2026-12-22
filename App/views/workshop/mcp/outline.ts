import type { Outline } from '@/views/outline';

const OUTLINE: Outline<'mcp'> = [
  { is: 'p', key: 'intro' },
  { is: 'h2', key: 'plugins.title' },
  { is: 'p', key: 'plugins.intro' },
  { is: 'h3', key: 'plugins.plan_progress' },
  { is: 'p', key: 'plugins.plan_progress_description' },
];

export { OUTLINE };
