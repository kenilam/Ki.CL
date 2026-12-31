import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Views
import { Passage, Section } from '@/views/context';

// Partials
import { Figure } from './figure';

// Constants
import { PERROT_1854 } from './constants';

const DrawingOrganisms: React.FunctionComponent = () => {
  const { t } = useTranslation('tree-of-life');

  return (
    <Section is='h3' title={t('title', { context: 'drawing_organisms' })}>
      <Passage>{t('article.drawing_organisms.p1')}</Passage>
      <Figure
        data={PERROT_1854}
        alt={t('article.drawing_organisms.alt')}
        caption={t('article.drawing_organisms.caption')}
      />
      <Passage>{t('article.drawing_organisms.p2')}</Passage>
    </Section>
  );
};

export { DrawingOrganisms };
