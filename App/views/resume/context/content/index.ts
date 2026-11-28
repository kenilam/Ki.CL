import type { Version } from './types';

import { ARCHITECTURE } from './architecture';
import { FRONTEND_AI } from './frontend-ai';
import { MANAGER } from './manager';
import { MASTER } from './master';
import { REACT_NATIVE } from './react-native';

/** The master first: it is the one at `/resume`. */
const VERSIONS: readonly Version[] = [
  MASTER,
  MANAGER,
  FRONTEND_AI,
  REACT_NATIVE,
  ARCHITECTURE,
];

/** The version a URL segment names, the master when there is none. */
const findVersion = (slug: string = MASTER.slug): Version | undefined => {
  return VERSIONS.find((version) => {
    return version.slug === slug;
  });
};

export type {
  Context,
  Key,
  Organisation,
  Resolved,
  Role,
  RoleId,
  SectionId,
  Slug,
  Version,
} from './types';
export { fingerprint } from './fingerprint';
export { resolve } from './resolve';
export { EMPLOYERS } from './shared';
export { MASTER, VERSIONS, findVersion };
