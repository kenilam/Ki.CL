import type { DiagramSpec } from 'design/components';

// Hooks
import type { TFunction } from 'design/hooks';

const overview = (t: TFunction<'internationalisation'>): DiagramSpec => {
  return {
    title: t('diagram.overview.title'),
    legend: [
      {
        label: t('diagram.label', { context: 'dashed' }),
        value: t('diagram.overview.legend', { context: 'dashed' }),
      },
    ],
    description: t('diagram.overview.description'),
    width: 800,
    height: 380,
    nodes: [
      {
        title: t('diagram.overview.node', { context: 'browser' }),
        lines: [t('diagram.overview.line', { context: 'browser' })],
        x: 310,
        y: 10,
        w: 180,
        h: 60,
      },
      {
        title: t('diagram.overview.node', { context: 'api' }),
        lines: [
          t('diagram.overview.line', { context: 'api_languages' }),
          t('diagram.overview.line', { context: 'api_query' }),
          t('diagram.overview.line', { context: 'api_translate' }),
        ],
        x: 280,
        y: 120,
        w: 240,
        h: 110,
      },
      {
        title: t('diagram.overview.node', { context: 'models' }),
        lines: [t('diagram.overview.line', { context: 'models' })],
        x: 590,
        y: 140,
        w: 200,
        h: 70,
      },
      {
        title: t('diagram.overview.node', { context: 'files' }),
        lines: [t('diagram.overview.line', { context: 'files' })],
        x: 10,
        y: 295,
        w: 200,
        h: 70,
      },
      {
        title: t('diagram.overview.node', { context: 'mongodb' }),
        lines: [t('diagram.overview.line', { context: 'mongodb' })],
        shape: 'cylinder',
        x: 290,
        y: 290,
        w: 220,
        h: 80,
      },
      {
        title: t('diagram.overview.node', { context: 'job' }),
        lines: [t('diagram.overview.line', { context: 'job' })],
        x: 590,
        y: 295,
        w: 200,
        h: 70,
      },
    ],
    edges: [
      {
        accent: 'green',
        points: [
          [385, 70],
          [385, 120],
        ],
        label: t('diagram.overview.edge', { context: 'accept' }),
        anchor: 'end',
        lx: 377,
        ly: 99,
      },
      {
        dashed: true,
        points: [
          [415, 120],
          [415, 70],
        ],
        label: t('diagram.overview.edge', { context: 'content' }),
        anchor: 'start',
        lx: 423,
        ly: 99,
      },
      {
        both: true,
        points: [
          [400, 230],
          [400, 290],
        ],
        label: t('diagram.overview.edge', { context: 'read' }),
        anchor: 'end',
        lx: 392,
        ly: 264,
      },
      {
        points: [
          [210, 330],
          [290, 330],
        ],
        label: t('diagram.overview.edge', { context: 'seed' }),
        lx: 250,
        ly: 322,
      },
      {
        both: true,
        points: [
          [590, 330],
          [510, 330],
        ],
        label: t('diagram.overview.edge', { context: 'rows' }),
        lx: 550,
        ly: 322,
      },
      {
        points: [
          [690, 295],
          [690, 210],
        ],
        label: t('diagram.overview.edge', { context: 'translate' }),
        anchor: 'start',
        lx: 698,
        ly: 257,
      },
    ],
  };
};

export { overview };
