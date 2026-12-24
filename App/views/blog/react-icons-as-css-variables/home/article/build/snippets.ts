const ICONS = `import * as Tb from 'react-icons/tb';

export const ICONS = {
  'check-line': Tb.TbCheck,
  'subtract-line': Tb.TbMinus,
  'error-warning-line': Tb.TbAlertCircle,
  'loader-4-line': Tb.TbReload,
};`;

const PLUGIN = `import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import type { Plugin } from 'vite';

import { ICONS } from './src/icons/variables.ts';

const ID = 'virtual:icon-variables.css';
const RESOLVED_ID = \`\\0\${ID}\`;

export const iconVariables = (): Plugin => {
  return {
    name: 'icon-variables',
    resolveId(id) {
      return id === ID ? RESOLVED_ID : null;
    },
    load(id) {
      if (id !== RESOLVED_ID) {
        return null;
      }

      const properties = Object.entries(ICONS).map(([name, Icon]) => {
        const svg = encodeURIComponent(
          renderToStaticMarkup(createElement(Icon))
        );

        return \`--kicl-icon-\${name}: url("data:image/svg+xml,\${svg}");\`;
      });

      return \`:root {\${properties.join('')}}\`;
    },
  };
};`;

const OUTPUT = `:root {
  --kicl-icon-check-line: url("data:image/svg+xml,%3Csvg%20stroke%3D…");
  --kicl-icon-subtract-line: url("data:image/svg+xml,%3Csvg%20stroke%3D…");
  --kicl-icon-error-warning-line: url("data:image/svg+xml,%3Csvg%20stroke%3D…");
  --kicl-icon-loader-4-line: url("data:image/svg+xml,%3Csvg%20stroke%3D…");
}`;

const IMPORT = `import 'virtual:icon-variables.css';`;

export { ICONS, IMPORT, OUTPUT, PLUGIN };
