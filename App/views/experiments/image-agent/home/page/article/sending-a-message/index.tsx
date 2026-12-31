import React, { useMemo } from 'react';

// Components
import { Diagram } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Views
import { Passage, Section } from '@/views/context';

// Partials
import { PubSub } from './pub-sub';
import { Recovering } from './recovering';
import { Separate } from './separate';

// Diagrams
import { overview } from './diagrams/overview';
import { turn } from './diagrams/turn';

/**
 * Sending a message: the mutation, the subscription, the statuses, and
 * recovery.
 */
const SendingAMessage: React.FunctionComponent = () => {
  const { t } = useTranslation('image-agent');
  const specs = useMemo(() => {
    return { overview: overview(t), turn: turn(t) };
  }, [t]);

  return (
    <Section is='h3' title={t('article.sending.title')}>
      <Passage>{t('article.sending.mutation')}</Passage>
      <Passage>{t('article.sending.subscription')}</Passage>
      <Diagram spec={specs.overview} />
      <Diagram spec={specs.turn} />
      <Separate />
      <PubSub />
      <Recovering />
    </Section>
  );
};

export { SendingAMessage };
