import appRoot from 'app-root-path';

import { getConfig } from './.client';

export default getConfig({
  root: appRoot.path,
});
