import * as Tb from 'react-icons/tb';

// Icons
import type { IconType } from 'design/icons';

// Components
import type { ButtonProps } from 'design/components';

// Paths
import { PATH as ABOUT_PATH } from '@/views/about/constants';
import { PATH as BLOG_PATH, type Tag } from '@/views/blog/constants';
import { TO as AI_OPTIMIZATION } from './blog/ai-optimization/constants';
import { TO as AI_TRANSLATION } from './blog/ai-translation/constants';
import { TO as ANALYTICS } from './blog/analytics-in-bigquery/constants';
import { TO as ANCHOR_POSITIONING } from './blog/css-anchor-positioning/constants';
import { TO as GRADIENT_TEXT } from './blog/gradient-text-over-a-canvas/constants';
import { TO as ICON_VARIABLES } from './blog/react-icons-as-css-variables/constants';
import { TO as SEARCH_FORM } from './blog/let-the-browser-run-your-search-form/constants';
import { TO as FIRST_REQUEST } from './blog/why-the-first-request-came-back-in-english/constants';
import { TO as LOGIN_TOKENS } from './blog/moving-login-tokens-to-es384/constants';
import { TO as HTML_IN_CANVAS } from './blog/html-in-canvas/constants';
import { TO as SPATIAL_CSS } from './blog/spatial-css-on-visionos/constants';
import { PATH as EXPERIMENTS_PATH } from '@/views/experiments/constants';
import { PATH as COLOR_SWATCHES } from '@/views/experiments/color-swatches/constants';
import { PATH as DAYLIGHT } from '@/views/experiments/daylight/constants';
import { PATH as FACTORY_ARM } from '@/views/experiments/factory-arm/constants';
import { PATH as GARGANTUA } from '@/views/experiments/gargantua/constants';
import { toPath as toImageAgentPath } from '@/views/experiments/image-agent/constants';
import { PATH as KINETIC_LIGHT } from '@/views/experiments/kinetic-light/constants';
import { PATH as MUSIC_VISUALISER } from '@/views/experiments/music-visualiser/constants';
import { PATH as TREE_OF_LIFE } from '@/views/experiments/tree-of-life/constants';
import { PATH as HOME_PATH } from '@/views/home/constants';
import { PATH as ME_PATH } from '@/views/me/constants';
import { PAGE_PATH as PASSWORD_PATH } from '@/views/me/password/constants';
import { PATH as RESUME_PATH } from '@/views/resume/constants';
import { PATH as WORKSHOP_PATH } from '@/views/workshop/constants';
import { PATH as ARCHITECTURE } from '@/views/workshop/architecture/constants';
import { PATH as DESIGN_SYSTEM } from '@/views/workshop/design-system/constants';
import { PATH as I18N } from '@/views/workshop/i18n/constants';
import { PATH as MCP } from '@/views/workshop/mcp/constants';

const PAGES = {
  about: `/${ABOUT_PATH}`,
  blog: `/${BLOG_PATH}`,
  experiments: `/${EXPERIMENTS_PATH}`,
  home: `/${HOME_PATH}`,
  me: `/${ME_PATH}`,
  password: PASSWORD_PATH,
  resume: `/${RESUME_PATH}`,
  workshop: `/${WORKSHOP_PATH}`,
};

/** The top routes, in the order every menu lists them. */
const ROUTES = [
  { key: 'experiments', to: PAGES.experiments },
  { key: 'workshop', to: PAGES.workshop },
  { key: 'about', to: PAGES.about },
] as const;

/** `level` is the accent of the panel's button. */
type Experiment = Pick<ButtonProps, 'level'> & {
  /** The experiment's own words, where `experiment` names it and `description` says what it is in one line. */
  namespace:
    | 'arm'
    | 'daylight'
    | 'gargantua'
    | 'image-agent'
    | 'kinetic-light'
    | 'color-swatches'
    | 'music-visualiser'
    | 'tree-of-life';
  /** Which background Stage/Screen paints. */
  plate:
    | 'daylight'
    | 'gargantua'
    | 'image-agent'
    | 'kinetic-light'
    | 'color-swatches'
    | 'factory-arm'
    | 'music-visualiser'
    | 'tree-of-life';
  to: string;
};

/** The experiments page shows the last one first, and the number shown is this order. They're in the order they were made, but Gargantua goes after the factory arm on the page. */
const EXPERIMENTS: readonly Experiment[] = [
  {
    namespace: 'tree-of-life',
    level: 'confirm',
    plate: 'tree-of-life',
    to: `/${EXPERIMENTS_PATH}/${TREE_OF_LIFE}`,
  },
  {
    namespace: 'music-visualiser',
    level: 'warning',
    plate: 'music-visualiser',
    to: `/${EXPERIMENTS_PATH}/${MUSIC_VISUALISER}`,
  },
  {
    namespace: 'image-agent',
    plate: 'image-agent',
    to: toImageAgentPath(),
  },
  {
    namespace: 'daylight',
    level: 'warning',
    plate: 'daylight',
    to: `/${EXPERIMENTS_PATH}/${DAYLIGHT}`,
  },
  {
    namespace: 'kinetic-light',
    level: 'neutral',
    plate: 'kinetic-light',
    to: `/${EXPERIMENTS_PATH}/${KINETIC_LIGHT}`,
  },
  {
    namespace: 'color-swatches',
    plate: 'color-swatches',
    to: `/${EXPERIMENTS_PATH}/${COLOR_SWATCHES}`,
  },
  {
    namespace: 'gargantua',
    plate: 'gargantua',
    to: `/${EXPERIMENTS_PATH}/${GARGANTUA}`,
  },
  {
    namespace: 'arm',
    plate: 'factory-arm',
    to: `/${EXPERIMENTS_PATH}/${FACTORY_ARM}`,
  },
];

type Topic = {
  /**
   * Its name is this key in `common`, which the menu reads too. Its
   * description is `description_<context>` in `workshop`.
   */
  context: 'architecture' | 'design_system' | 'internationalisation' | 'mcp';
  /** Drawn as a triangle on its card, the first on top. */
  icons: readonly [IconType, IconType, IconType];
  to: string;
};

/** The home page lays these out in full rows, two by two for four. When one is added or removed, lay them out again in `home/workshop/topics`. */
const TOPICS: readonly Topic[] = [
  {
    context: 'design_system',
    // The design system's own sections: components, tokens and patterns.
    icons: [Tb.TbVector, Tb.TbPalette, Tb.TbPuzzle],
    to: `/${WORKSHOP_PATH}/${DESIGN_SYSTEM}`,
  },
  {
    context: 'internationalisation',
    icons: [Tb.TbLanguage, Tb.TbWorld, Tb.TbMessageDots],
    to: `/${WORKSHOP_PATH}/${I18N}`,
  },
  {
    context: 'architecture',
    icons: [Tb.TbTopologyStar3, Tb.TbServer, Tb.TbPlug],
    to: `/${WORKSHOP_PATH}/${ARCHITECTURE}`,
  },
  {
    context: 'mcp',
    icons: [Tb.TbRobot, Tb.TbPlugConnected, Tb.TbTerminal2],
    to: `/${WORKSHOP_PATH}/${MCP}`,
  },
];

type Post = {
  /** Its title is `title_<context>` in `blog`, and its description `description_<context>`. */
  context:
    | 'ai_optimization'
    | 'ai_translation'
    | 'analytics'
    | 'anchor_positioning'
    | 'gradient_text'
    | 'icon_variables'
    | 'login_tokens'
    | 'search_form'
    | 'spatial_css'
    | 'html_in_canvas'
    | 'first_request';
  /** The day of its last change a reader would notice, as `YYYY-MM-DD`. Written by hand with that change, and left out until there is one. */
  modified?: string;
  /** The day it was published, as `YYYY-MM-DD`. */
  published: string;
  tags: readonly Tag[];
  to: string;
};

/** Newest first. */
const POSTS: readonly Post[] = [
  {
    context: 'first_request',
    published: '2027-01-02',
    tags: ['seo', 'translation', 'web_standards'],
    to: FIRST_REQUEST,
  },
  {
    context: 'login_tokens',
    published: '2026-12-31',
    tags: ['security'],
    to: LOGIN_TOKENS,
  },
  {
    context: 'html_in_canvas',
    published: '2026-12-31',
    tags: ['web_standards', 'webgl'],
    to: HTML_IN_CANVAS,
  },
  {
    context: 'gradient_text',
    published: '2026-12-31',
    tags: ['css', 'web_standards'],
    to: GRADIENT_TEXT,
  },
  {
    context: 'search_form',
    published: '2026-12-31',
    tags: ['react', 'web_standards'],
    to: SEARCH_FORM,
  },
  {
    context: 'analytics',
    published: '2026-12-31',
    tags: ['analytics', 'privacy'],
    to: ANALYTICS,
  },
  {
    context: 'ai_translation',
    published: '2026-12-24',
    tags: ['ai', 'translation'],
    to: AI_TRANSLATION,
  },
  {
    context: 'icon_variables',
    published: '2026-12-23',
    tags: ['css', 'react', 'vite'],
    to: ICON_VARIABLES,
  },
  {
    context: 'ai_optimization',
    published: '2026-12-22',
    tags: ['ai', 'seo'],
    to: AI_OPTIMIZATION,
  },
  {
    context: 'anchor_positioning',
    published: '2026-12-15',
    tags: ['css', 'web_standards'],
    to: ANCHOR_POSITIONING,
  },
  {
    context: 'spatial_css',
    published: '2026-11-18',
    tags: ['css', 'web_standards'],
    to: SPATIAL_CSS,
  },
];

// Where each sender's notices link: the page a notice's path, relative to its sender, sits under.
const NOTICES = new Map([
  ['color_swatches', `/${EXPERIMENTS_PATH}/${COLOR_SWATCHES}`],
  ['image_agent_threads', toImageAgentPath()],
  ['kinetic_light_readings', `/${EXPERIMENTS_PATH}/${KINETIC_LIGHT}`],
  ['password_changes', PAGES.password],
  ['tree_of_life', `/${EXPERIMENTS_PATH}/${TREE_OF_LIFE}`],
]);

export {
  EXPERIMENTS,
  NOTICES,
  PAGES,
  POSTS,
  ROUTES,
  TOPICS,
  type Experiment,
  type Post,
  type Topic,
};
