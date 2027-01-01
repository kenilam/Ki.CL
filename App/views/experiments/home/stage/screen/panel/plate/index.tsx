import React from 'react';

// Libraries
import classNames from 'classnames';

// Context
import { useScreenContext } from '@/views/experiments/home/stage/screen/context';

// Partials
import {
  DaylightPreview,
  ColorSwatchesPreview,
  FactoryArmPreview,
  ImageAgentBackdrop,
  KineticLightPreview,
  MusicVisualiserPreview,
  TreeOfLifePlate,
} from '@/views/previews';

import { Gargantua } from './gargantua';

// Styles
import './styles.scss';

// Constants
import { CLASS_NAME } from './constants';

const BACKDROPS = {
  daylight: <DaylightPreview />,
  gargantua: <Gargantua />,
  'image-agent': <ImageAgentBackdrop />,
  'kinetic-light': <KineticLightPreview />,
  'music-visualiser': <MusicVisualiserPreview />,
  'color-swatches': <ColorSwatchesPreview />,
  'factory-arm': <FactoryArmPreview />,
  'tree-of-life': <TreeOfLifePlate />,
};

/** The background: fades in as the page scrolls. Each experiment shows its picture. */
const Plate: React.FunctionComponent = () => {
  const { experiment } = useScreenContext();

  return (
    <div
      aria-hidden
      className={classNames(
        CLASS_NAME,
        `${CLASS_NAME}--${experiment.plate}`,
        'kicl-animation-none-reduced-motion',
        'kicl-background-color-body',
        'kicl-inset-0',
        'kicl-position-absolute'
      )}
    >
      {BACKDROPS[experiment.plate]}
    </div>
  );
};

export { Plate };
