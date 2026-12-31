import React from 'react';

// Components
import { Heading } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Views
import { Passage, Section } from '@/views/context';

// Partials
import { Timeouts } from './timeouts';
import { Chains } from './chains';

/** One line each: the kind of call, then its providers in the order tried. */

/** Failover: the provider chains, timeouts, cooldowns, and what waiting means. */
const Failover: React.FunctionComponent = () => {
  const { t } = useTranslation('image-agent');

  return (
    <Section is='h3' title={t('article.failover.title')}>
      <Passage>{t('article.failover.chains_intro')}</Passage>
      <Chains />
      <Passage>{t('article.failover.groq')}</Passage>
      <Heading is='h4' lookLike='h2'>
        {t('article.failover.title', { context: 'timeouts' })}
      </Heading>
      <Passage>{t('article.failover.timeouts_intro')}</Passage>
      <Timeouts />
      <Passage>{t('article.failover.timeouts')}</Passage>
      <Passage>{t('article.failover.retries')}</Passage>
      <Heading is='h4' lookLike='h2'>
        {t('article.failover.title', { context: 'quota' })}
      </Heading>
      <Passage>{t('article.failover.alike')}</Passage>
      <Passage>{t('article.failover.quota')}</Passage>
      <Passage>{t('article.failover.before_split')}</Passage>
      <Heading is='h4' lookLike='h2'>
        {t('article.failover.title', { context: 'everything' })}
      </Heading>
      <Passage>{t('article.failover.everything')}</Passage>
      <Passage>{t('article.failover.refill')}</Passage>
      <Passage>{t('article.failover.first_version')}</Passage>
    </Section>
  );
};

export { Failover };
