import type { DiagramSpec } from 'design/components';

// Hooks
import type { TFunction } from 'design/hooks';

const source = (t: TFunction<'login-tokens'>): DiagramSpec => {
  return {
    title: t('diagram.source.title'),
    description: t('diagram.source.description'),
    width: 940,
    height: 200,
    nodes: [
      {
        title: t('diagram.source.node', { context: 'login' }),
        lines: [t('diagram.source.line', { context: 'login' })],
        x: 10,
        y: 65,
        w: 190,
        h: 70,
      },
      {
        title: t('diagram.source.node', { context: 'key' }),
        lines: ['crv: P-384', 'alg: ES384'],
        x: 375,
        y: 55,
        w: 170,
        h: 90,
      },
      {
        title: t('diagram.source.node', { context: 'api' }),
        lines: [t('diagram.source.line', { context: 'checks' })],
        x: 740,
        y: 10,
        w: 190,
        h: 70,
      },
      {
        title: t('diagram.source.node', { context: 'others' }),
        lines: [t('diagram.source.line', { context: 'checks' })],
        x: 740,
        y: 120,
        w: 190,
        h: 70,
      },
    ],
    edges: [
      {
        accent: 'green',
        points: [
          [200, 100],
          [375, 100],
        ],
        label: t('diagram.source.edge', { context: 'publishes' }),
        lx: 287,
        ly: 90,
      },
      {
        points: [
          [545, 100],
          [700, 100],
          [700, 45],
          [740, 45],
        ],
        label: t('diagram.source.edge', { context: 'downloads' }),
        lx: 620,
        ly: 90,
      },
      {
        points: [
          [700, 100],
          [700, 155],
          [740, 155],
        ],
      },
    ],
  };
};

export { source };
