import type { Outline } from '@/views/outline';

import { AVAILABILITY } from './availability';
import { HOW } from './how';
import { IMPLEMENTATION } from './implementation';
import { INTRO } from './intro';
import { LIMITS } from './limits';
import { NEGOTIATION } from './negotiation';
import { RTL } from './rtl';
import { SERVING } from './serving';
import { TRANSLATING } from './translating';
import { WHY } from './why';

const OUTLINE: Outline<'internationalisation'> = [
  ...INTRO,
  ...WHY,
  ...HOW,
  ...NEGOTIATION,
  ...SERVING,
  ...TRANSLATING,
  ...AVAILABILITY,
  ...RTL,
  ...IMPLEMENTATION,
  ...LIMITS,
];

export { OUTLINE };
