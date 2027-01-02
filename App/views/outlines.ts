import { PATH as EXPERIMENTS_PATH } from '@/views/experiments/constants';
import { toPath as toImageAgentPath } from '@/views/experiments/image-agent/constants';
import { PATH as TREE_OF_LIFE_PATH } from '@/views/experiments/tree-of-life/constants';
import { PATH as WORKSHOP_PATH } from '@/views/workshop/constants';
import { PATH as ARCHITECTURE_PATH } from '@/views/workshop/architecture/constants';
import { PATH as I18N_PATH } from '@/views/workshop/i18n/constants';
import { PATH as MCP_PATH } from '@/views/workshop/mcp/constants';

import { OUTLINE as ABOUT } from './about/outline';
import { TO as AI_OPTIMIZATION_TO } from './blog/ai-optimization/constants';
import { OUTLINE as AI_OPTIMIZATION } from './blog/ai-optimization/outline';
import { TO as AI_TRANSLATION_TO } from './blog/ai-translation/constants';
import { OUTLINE as AI_TRANSLATION } from './blog/ai-translation/outline';
import { TO as ANALYTICS_TO } from './blog/analytics-in-bigquery/constants';
import { OUTLINE as ANALYTICS } from './blog/analytics-in-bigquery/outline';
import { TO as ANCHOR_POSITIONING_TO } from './blog/css-anchor-positioning/constants';
import { OUTLINE as ANCHOR_POSITIONING } from './blog/css-anchor-positioning/outline';
import { TO as GRADIENT_TEXT_TO } from './blog/gradient-text-over-a-canvas/constants';
import { OUTLINE as GRADIENT_TEXT } from './blog/gradient-text-over-a-canvas/outline';
import { TO as ICON_VARIABLES_TO } from './blog/react-icons-as-css-variables/constants';
import { OUTLINE as ICON_VARIABLES } from './blog/react-icons-as-css-variables/outline';
import { TO as SEARCH_FORM_TO } from './blog/let-the-browser-run-your-search-form/constants';
import { OUTLINE as SEARCH_FORM } from './blog/let-the-browser-run-your-search-form/outline';
import { TO as FIRST_REQUEST_TO } from './blog/why-the-first-request-came-back-in-english/constants';
import { OUTLINE as FIRST_REQUEST } from './blog/why-the-first-request-came-back-in-english/outline';
import { TO as LOGIN_TOKENS_TO } from './blog/moving-login-tokens-to-es384/constants';
import { OUTLINE as LOGIN_TOKENS } from './blog/moving-login-tokens-to-es384/outline';
import { TO as HTML_IN_CANVAS_TO } from './blog/html-in-canvas/constants';
import { OUTLINE as HTML_IN_CANVAS } from './blog/html-in-canvas/outline';
import { TO as SPATIAL_CSS_TO } from './blog/spatial-css-on-visionos/constants';
import { OUTLINE as SPATIAL_CSS } from './blog/spatial-css-on-visionos/outline';
import { OUTLINE as IMAGE_AGENT } from './experiments/image-agent/outline';
import { OUTLINE as TREE_OF_LIFE } from './experiments/tree-of-life/outline';
import type { Outline } from './outline';
import { OUTLINE as RESUME } from './resume/outline';
import { PAGES } from './routes';
import { OUTLINE as ARCHITECTURE } from './workshop/architecture/outline';
import { OUTLINE as I18N } from './workshop/i18n/outline';
import { OUTLINE as MCP } from './workshop/mcp/outline';

type Line = Pick<Outline<'common'>[number], 'is'> & { key: string };

/** Each page that has words of its own to list, by its address. `App/middleware/crawl` writes them out. */
const OUTLINES = new Map<
  string,
  { namespace: string; outline: readonly Line[] }
>([
  [PAGES.about, { namespace: 'about', outline: ABOUT }],
  [PAGES.resume, { namespace: 'resume', outline: RESUME }],
  [
    AI_OPTIMIZATION_TO,
    { namespace: 'ai-optimization', outline: AI_OPTIMIZATION },
  ],
  [AI_TRANSLATION_TO, { namespace: 'ai-translation', outline: AI_TRANSLATION }],
  [ANALYTICS_TO, { namespace: 'analytics', outline: ANALYTICS }],
  [
    ANCHOR_POSITIONING_TO,
    { namespace: 'anchor-positioning', outline: ANCHOR_POSITIONING },
  ],
  [GRADIENT_TEXT_TO, { namespace: 'gradient-text', outline: GRADIENT_TEXT }],
  [ICON_VARIABLES_TO, { namespace: 'icon-variables', outline: ICON_VARIABLES }],
  [FIRST_REQUEST_TO, { namespace: 'first-request', outline: FIRST_REQUEST }],
  [LOGIN_TOKENS_TO, { namespace: 'login-tokens', outline: LOGIN_TOKENS }],
  [SEARCH_FORM_TO, { namespace: 'search-form', outline: SEARCH_FORM }],
  [SPATIAL_CSS_TO, { namespace: 'spatial-css', outline: SPATIAL_CSS }],
  [HTML_IN_CANVAS_TO, { namespace: 'html-in-canvas', outline: HTML_IN_CANVAS }],
  [
    `/${WORKSHOP_PATH}/${ARCHITECTURE_PATH}`,
    { namespace: 'architecture', outline: ARCHITECTURE },
  ],
  [
    `/${WORKSHOP_PATH}/${I18N_PATH}`,
    { namespace: 'internationalisation', outline: I18N },
  ],
  [`/${WORKSHOP_PATH}/${MCP_PATH}`, { namespace: 'mcp', outline: MCP }],
  [
    `/${EXPERIMENTS_PATH}/${TREE_OF_LIFE_PATH}`,
    { namespace: 'tree-of-life', outline: TREE_OF_LIFE },
  ],
  [toImageAgentPath(), { namespace: 'image-agent', outline: IMAGE_AGENT }],
]);

export { OUTLINES };
