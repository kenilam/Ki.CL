import type { Outline } from '@/views/outline';

import { BUILD } from './build';
import { CASCADE } from './cascade';
import { CONFIG } from './config';
import { FAILURE } from './failure';
import { INTRO } from './intro';
import { LIMITS } from './limits';
import { LOAD } from './load';
import { ORIGIN } from './origin';
import { REFERENCES } from './references';
import { TERMS } from './terms';
import { TYPES } from './types';
import { UNDER } from './under';
import { WHY } from './why';
import { WORTH } from './worth';

const OUTLINE: Outline<'architecture'> = [
  ...INTRO,
  ...WHY,
  ...TERMS,
  ...CONFIG,
  ...BUILD,
  ...LOAD,
  ...UNDER,
  ...ORIGIN,
  ...TYPES,
  ...CASCADE,
  ...FAILURE,
  ...WORTH,
  ...LIMITS,
  ...REFERENCES,
];

export { OUTLINE };
