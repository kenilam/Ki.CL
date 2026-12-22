import type { Outline } from '@/views/outline';

import { KEEPING } from './keeping';
import { PICTURE } from './picture';
import { READING } from './reading';
import { SOUND } from './sound';
import { TRACKING } from './tracking';
import { WHAT_THIS_IS } from './what-this-is';

const OUTLINE: Outline<'kinetic-light'> = [
  ...WHAT_THIS_IS,
  ...READING,
  ...PICTURE,
  ...SOUND,
  ...KEEPING,
  ...TRACKING,
];

export { OUTLINE };
