import { LOOK as AI_OPTIMIZATION } from './ai-optimization/constants';
import { LOOK as AI_TRANSLATION } from './ai-translation/constants';
import { LOOK as ANALYTICS } from './analytics-in-bigquery/constants';
import { LOOK as ANCHOR_POSITIONING } from './css-anchor-positioning/constants';
import { LOOK as ICON_VARIABLES } from './react-icons-as-css-variables/constants';
import { LOOK as SEARCH_FORM } from './let-the-browser-run-your-search-form/constants';
import { LOOK as SPATIAL_CSS } from './spatial-css-on-visionos/constants';

// Types
import type { Post } from '@/views/routes';

/** The slot each post's scene looks for on the page. */
const LOOKS: Record<Post['context'], string> = {
  ai_optimization: AI_OPTIMIZATION,
  ai_translation: AI_TRANSLATION,
  analytics: ANALYTICS,
  anchor_positioning: ANCHOR_POSITIONING,
  icon_variables: ICON_VARIABLES,
  search_form: SEARCH_FORM,
  spatial_css: SPATIAL_CSS,
};

export { LOOKS };
