import type { DiagramSpec } from 'design/components';

// Hooks
import type { TFunction } from 'design/hooks';

const signing = (t: TFunction<'login-tokens'>): DiagramSpec => {
  return {
    title: t('diagram.signing.title'),
    description: t('diagram.signing.description'),
    legend: [
      {
        label: t('diagram.label', { context: 'dashed' }),
        value: t('diagram.signing.legend', { context: 'dashed' }),
      },
    ],
    width: 940,
    height: 170,
    nodes: [
      {
        title: t('diagram.signing.node', { context: 'login' }),
        lines: [t('diagram.signing.line', { context: 'login' })],
        x: 10,
        y: 20,
        w: 190,
        h: 70,
      },
      {
        title: t('diagram.signing.node', { context: 'browser' }),
        lines: [t('diagram.signing.line', { context: 'browser' })],
        x: 375,
        y: 20,
        w: 190,
        h: 70,
      },
      {
        title: t('diagram.signing.node', { context: 'api' }),
        lines: [t('diagram.signing.line', { context: 'api' })],
        x: 740,
        y: 20,
        w: 190,
        h: 70,
      },
    ],
    edges: [
      {
        accent: 'green',
        points: [
          [200, 55],
          [375, 55],
        ],
        label: t('diagram.signing.edge', { context: 'token' }),
        lx: 287,
        ly: 45,
      },
      {
        accent: 'green',
        points: [
          [565, 55],
          [740, 55],
        ],
        label: t('diagram.signing.edge', { context: 'request' }),
        lx: 652,
        ly: 45,
      },
      {
        dashed: true,
        points: [
          [105, 90],
          [105, 145],
          [835, 145],
          [835, 90],
        ],
        label: t('diagram.signing.edge', { context: 'key' }),
        lx: 470,
        ly: 135,
      },
    ],
  };
};

export { signing };
