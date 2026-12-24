import type { DiagramSpec } from 'design/components';

// Hooks
import type { TFunction } from 'design/hooks';

const NODES = [
  { context: 'new', x: 10, y: 10 },
  { context: 'reviewer', x: 275, y: 10 },
  { context: 'reviewed', x: 540, y: 10 },
  { context: 'translator', x: 275, y: 170 },
  { context: 'production', x: 540, y: 170 },
] as const;

const loop = (t: TFunction<'internationalisation'>): DiagramSpec => {
  return {
    title: t('diagram.loop.title'),
    description: t('diagram.loop.description'),
    width: 760,
    height: 250,
    nodes: NODES.map(({ context, x, y }) => {
      return {
        title: t('diagram.loop.node', { context }),
        lines: [t('diagram.loop.line', { context })],
        x,
        y,
        w: 210,
        h: 70,
      };
    }),
    edges: [
      {
        points: [
          [220, 45],
          [275, 45],
        ],
      },
      {
        accent: 'green',
        points: [
          [485, 45],
          [540, 45],
        ],
        label: '9–10',
        lx: 512,
        ly: 34,
      },
      {
        accent: 'orange',
        anchor: 'end',
        points: [
          [340, 80],
          [340, 170],
        ],
        label: t('diagram.loop.edge', { context: 'fail' }),
        lx: 328,
        ly: 128,
      },
      {
        anchor: 'start',
        points: [
          [410, 170],
          [410, 80],
        ],
        label: t('diagram.loop.edge', { context: 'again' }),
        lx: 422,
        ly: 128,
      },
      {
        points: [
          [645, 80],
          [645, 170],
        ],
      },
    ],
  };
};

export { loop };
