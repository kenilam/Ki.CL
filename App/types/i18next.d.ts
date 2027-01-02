import 'i18next';
import type htmlInCanvas from '@/locales/en-US/html-in-canvas.json';

import type about from '@/locales/en-US/about.json';
import type aiOptimization from '@/locales/en-US/ai-optimization.json';
import type aiTranslation from '@/locales/en-US/ai-translation.json';
import type analytics from '@/locales/en-US/analytics.json';
import type anchorPositioning from '@/locales/en-US/anchor-positioning.json';
import type architecture from '@/locales/en-US/architecture.json';
import type blog from '@/locales/en-US/blog.json';
import type common from '@/locales/en-US/common.json';
import type experiments from '@/locales/en-US/experiments.json';
import type firstRequest from '@/locales/en-US/first-request.json';
import type gradientText from '@/locales/en-US/gradient-text.json';
import type home from '@/locales/en-US/home.json';
import type iconVariables from '@/locales/en-US/icon-variables.json';
import type imageAgent from '@/locales/en-US/image-agent.json';
import type loginTokens from '@/locales/en-US/login-tokens.json';
import type internationalisation from '@/locales/en-US/internationalisation.json';
import type mcp from '@/locales/en-US/mcp.json';
import type me from '@/locales/en-US/me.json';
import type planProgress from '@/locales/en-US/plan-progress.json';
import type portfolio from '@/locales/en-US/portfolio.json';
import type resume from '@/locales/en-US/resume.json';
import type searchForm from '@/locales/en-US/search-form.json';
import type spatialCss from '@/locales/en-US/spatial-css.json';
import type treeOfLife from '@/locales/en-US/tree-of-life.json';
import type workshop from '@/locales/en-US/workshop.json';

/**
 * Keys are checked against the English files, which seed the database. A unit's namespace is its own, so only the
 * keys this repo reads from it are declared: its name, its one-line description and its summary.
 */
declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'common';
    resources: {
      about: typeof about;
      'ai-optimization': typeof aiOptimization;
      'ai-translation': typeof aiTranslation;
      analytics: typeof analytics;
      'anchor-positioning': typeof anchorPositioning;
      architecture: typeof architecture;
      arm: { experiment: string; summary: string };
      blog: typeof blog;
      'color-swatches': {
        description: string;
        experiment: string;
        summary: string;
      };
      common: typeof common;
      daylight: { description: string; experiment: string; summary: string };
      experiments: typeof experiments;
      gargantua: { description: string; experiment: string; summary: string };
      'first-request': typeof firstRequest;
      'gradient-text': typeof gradientText;
      'html-in-canvas': typeof htmlInCanvas;
      home: typeof home;
      'login-tokens': typeof loginTokens;
      'icon-variables': typeof iconVariables;
      'image-agent': typeof imageAgent;
      internationalisation: typeof internationalisation;
      'kinetic-light': { description: string; experiment: string };
      mcp: typeof mcp;
      me: typeof me;
      'music-visualiser': {
        description: string;
        experiment: string;
        summary: string;
      };
      'plan-progress': typeof planProgress;
      portfolio: typeof portfolio;
      resume: typeof resume;
      'search-form': typeof searchForm;
      'spatial-css': typeof spatialCss;
      'tree-of-life': typeof treeOfLife;
      workshop: typeof workshop;
    };
  }
}
