import type { Outline } from '@/views/outline';

import { ASKING } from './asking';
import { DRAWING } from './drawing';
import { FAILOVER } from './failover';
import { GOVERNING } from './governing';
import { HOW_IT_WORKS } from './how-it-works';
import { LIMITS } from './limits';
import { RETRIEVAL } from './retrieval';
import { SENDING } from './sending';
import { WHAT_THIS_IS } from './what-this-is';

const OUTLINE: Outline<'image-agent'> = [
  ...WHAT_THIS_IS,
  ...HOW_IT_WORKS,
  ...SENDING,
  ...GOVERNING,
  ...ASKING,
  ...RETRIEVAL,
  ...DRAWING,
  ...FAILOVER,
  ...LIMITS,
];

export { OUTLINE };
