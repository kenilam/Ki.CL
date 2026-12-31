import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Views
import { Passage, Section } from '@/views/context';

// Constants
import {
  ROOT_NODE_ID,
  toPath,
} from '@/views/experiments/tree-of-life/constants';

const WhatIGaveUp: React.FunctionComponent = () => {
  const { t } = useTranslation('tree-of-life');

  const links = { current: toPath(ROOT_NODE_ID) };

  return (
    <Section is='h3' title={t('title', { context: 'what_i_gave_up' })}>
      <Passage>{t('article.what_i_gave_up.one_taxon')}</Passage>
      <Passage>{t('article.what_i_gave_up.p2')}</Passage>
      <Passage>{t('article.what_i_gave_up.p3', links)}</Passage>
    </Section>
  );
};

export { WhatIGaveUp };
