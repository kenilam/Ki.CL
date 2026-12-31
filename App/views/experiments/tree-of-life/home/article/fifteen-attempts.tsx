import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Views
import { Passage, Section } from '@/views/context';

// Partials
import { Figure } from './figure';

// Constants
import {
  ROOT_NODE_ID,
  toPath,
} from '@/views/experiments/tree-of-life/constants';
import { V14 } from './constants';

const FifteenAttempts: React.FunctionComponent = () => {
  const { t } = useTranslation('tree-of-life');

  // Every link in the copy, by the name the strings use for it.
  const links = { current: toPath(ROOT_NODE_ID) };

  return (
    <Section is='h3' title={t('title', { context: 'fifteen_attempts' })}>
      <Passage>{t('article.fifteen_attempts.webgl')}</Passage>
      <Passage>{t('article.fifteen_attempts.html')}</Passage>
      <Figure
        data={V14}
        alt={t('article.fifteen_attempts.alt')}
        caption={t('article.fifteen_attempts.caption_map')}
      />
      <Passage>{t('article.fifteen_attempts.widest', links)}</Passage>
    </Section>
  );
};

export { FifteenAttempts };
