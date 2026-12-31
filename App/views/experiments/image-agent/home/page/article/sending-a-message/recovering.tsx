import React from 'react';

// Components
import {
  DiagramLegend,
  Heading,
  type DiagramLegendItem,
} from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Views
import { Passage } from '@/views/context';

const Recovering: React.FunctionComponent = () => {
  const { t } = useTranslation('image-agent');

  /** How long a turn may go quiet in each status before it is marked failed. */
  const quiet: DiagramLegendItem[] = [
    {
      label: 'THINKING',
      level: 'warning',
      value: t('article.sending.quiet', { context: 'thinking' }),
    },
    {
      label: 'DRAWING',
      level: 'info',
      value: t('article.sending.quiet', { context: 'drawing' }),
    },
  ];

  return (
    <>
      <Heading is='h4' lookLike='h2'>
        {t('article.sending.title', { context: 'recovering' })}
      </Heading>
      <Passage>{t('article.sending.restart')}</Passage>
      <Passage>{t('article.sending.handle')}</Passage>
      <DiagramLegend items={quiet} />
      <Passage>{t('article.sending.marks_failed')}</Passage>
      <Passage>{t('article.sending.not_at_startup')}</Passage>
    </>
  );
};

export { Recovering };
