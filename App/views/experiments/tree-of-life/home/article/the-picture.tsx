import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Views
import { Passage, Section } from '@/views/context';

// Partials
import { Figure } from './figure';

// Constants
import { ORIGINAL_VISION } from './constants';

const ThePicture: React.FunctionComponent = () => {
  const { t } = useTranslation('tree-of-life');

  return (
    <Section is='h3' title={t('title', { context: 'the_picture' })}>
      <Passage>{t('article.the_picture.p1')}</Passage>
      <Passage>{t('article.the_picture.p2')}</Passage>
      <Figure
        data={ORIGINAL_VISION}
        alt={t('article.the_picture.alt')}
        caption={t('article.the_picture.caption')}
      />
    </Section>
  );
};

export { ThePicture };
