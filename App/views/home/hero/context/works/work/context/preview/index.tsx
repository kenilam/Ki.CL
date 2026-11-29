import React from 'react';

import classNames from 'classnames';

import { DARK_THEME_CLASS_NAME } from 'design/hooks';

import {
  DaylightPreview,
  ColorSwatchesPreview,
  KineticLightPreview,
  MusicVisualiserPreview,
} from '@/views/previews';

import type { Props } from '@/views/home/hero/context/works/work';

import { CLASS_NAME as WORK } from '@/views/home/hero/context/works/work/constants';

const CLASS_NAME = `${WORK}__preview`;

const PREVIEWS: Record<Props['plate'], React.ReactNode> = {
  daylight: <DaylightPreview motion />,
  'kinetic-light': <KineticLightPreview />,
  'music-visualiser': <MusicVisualiserPreview />,
  'color-swatches': <ColorSwatchesPreview />,
};

const Preview: React.FunctionComponent<Props> = ({ plate }) => {
  return (
    <span
      aria-hidden
      className={classNames(
        CLASS_NAME,
        DARK_THEME_CLASS_NAME,
        'kicl-aspect-ratio-video',
        'kicl-background-color-body',
        'kicl-display-block',
        'kicl-overflow-hidden',
        'kicl-pointer-events-none',
        'kicl-position-relative'
      )}
    >
      {PREVIEWS[plate]}
    </span>
  );
};

export { Preview };
