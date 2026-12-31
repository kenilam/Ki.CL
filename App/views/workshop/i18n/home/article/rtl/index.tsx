import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Views
import { Passage, Section } from '@/views/context';

// Partials
import { Direction } from './direction';
import { Stories } from './stories';

const Rtl: React.FunctionComponent = () => {
  const { t } = useTranslation('internationalisation');

  return (
    <Section is='h2' title={t('article.rtl.title')}>
      <Passage>{t('article.rtl.intro')}</Passage>
      <Passage>{t('article.rtl.dir')}</Passage>
      <Passage>{t('article.rtl.gaps')}</Passage>
      <Direction />
      <Stories />
    </Section>
  );
};

export { Rtl };
