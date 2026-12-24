import type { DiagramSpec } from 'design/components';

// Hooks
import type { TFunction } from 'design/hooks';

const release = (t: TFunction<'internationalisation'>): DiagramSpec => {
  return {
    title: t('diagram.release.title'),
    description: t('diagram.release.description'),
    width: 760,
    height: 260,
    groups: [
      {
        label: t('diagram.release.group', { context: 'dev' }),
        x: 10,
        y: 10,
        w: 240,
        h: 240,
      },
      {
        label: t('diagram.release.group', { context: 'production' }),
        x: 280,
        y: 10,
        w: 240,
        h: 240,
      },
    ],
    nodes: [
      {
        title: t('diagram.release.node', { context: 'seed' }),
        lines: [t('diagram.release.line', { context: 'seed' })],
        x: 30,
        y: 45,
        w: 200,
        h: 80,
      },
      {
        title: t('diagram.release.node', { context: 'translate' }),
        lines: [t('diagram.release.line', { context: 'translate' })],
        x: 30,
        y: 155,
        w: 200,
        h: 80,
      },
      {
        title: t('diagram.release.node', { context: 'english' }),
        lines: [t('diagram.release.line', { context: 'english' })],
        x: 300,
        y: 45,
        w: 200,
        h: 80,
      },
      {
        title: t('diagram.release.node', { context: 'translations' }),
        lines: [t('diagram.release.line', { context: 'translations' })],
        x: 300,
        y: 155,
        w: 200,
        h: 80,
      },
      {
        title: t('diagram.release.node', { context: 'release' }),
        lines: [t('diagram.release.line', { context: 'release' })],
        x: 560,
        y: 155,
        w: 190,
        h: 80,
      },
    ],
    edges: [
      {
        points: [
          [130, 125],
          [130, 155],
        ],
      },
      {
        points: [
          [230, 195],
          [300, 195],
        ],
      },
      {
        points: [
          [400, 125],
          [400, 155],
        ],
      },
      {
        accent: 'green',
        points: [
          [500, 195],
          [560, 195],
        ],
      },
    ],
  };
};

export { release };
