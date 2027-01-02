import React from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { HyperLink } from 'design/components';

// Hooks
import { useResponsive } from 'design/hooks';

// Context
import { useWorkContext } from '@/views/experiments/home/works/work/context';

// Partials
import {
  ColorSwatchesPreview,
  FactoryArmPreview,
  ImageAgentBackdrop,
  KineticLightPreview,
  MusicVisualiserPreview,
  TreeOfLifePlate,
} from '@/views/previews';

import { Daylight } from './daylight';
import { Gargantua } from './gargantua';

// Styles
import './styles.scss';

// Constants
import { DRIFT } from '@/views/experiments/home/constants';
import { CLASS_NAME } from './constants';

const PICTURES = {
  daylight: <Daylight />,
  gargantua: <Gargantua />,
  'image-agent': <ImageAgentBackdrop />,
  'kinetic-light': <KineticLightPreview />,
  'music-visualiser': <MusicVisualiserPreview />,
  'color-swatches': <ColorSwatchesPreview />,
  'factory-arm': <FactoryArmPreview />,
  'tree-of-life': <TreeOfLifePlate />,
};

const Picture: React.FunctionComponent = () => {
  const { arrived, experiment, isOdd, picture } = useWorkContext();
  const { isNarrow } = useResponsive();

  return (
    // Hidden from the keyboard and screen readers, which have the same link in the words.
    <HyperLink
      aria-hidden
      className={classNames(
        CLASS_NAME,
        {
          'is-arrived': arrived,
          // Over the words' corner it can drift; above them it would slide under them.
          [DRIFT]: !isNarrow,
          // These pictures are dark in both themes, as on their own pages.
          'kicl--theme--dark':
            experiment.plate === 'gargantua' ||
            experiment.plate === 'image-agent' ||
            experiment.plate === 'kinetic-light',
          // The words share its cell.
          'kicl-grid-column-1': !isNarrow,
          'kicl-grid-row-1': !isNarrow,
          'kicl-justify-self-end': !isNarrow && isOdd,
        },
        'kicl-aspect-ratio-video',
        'kicl-background-color-body',
        'kicl-contain-paint',
        'kicl-inline-size-columns-9',
        'kicl-position-relative'
      )}
      ref={picture}
      tabIndex={-1}
      to={experiment.to}
      unstyled
    >
      {PICTURES[experiment.plate]}
    </HyperLink>
  );
};

export { Picture };
