import React, { useMemo } from 'react';

// Components
import { Diagram, Heading } from 'design/components';

// Diagrams
import { allowance } from './diagrams/allowance';
import { howItWorks } from './diagrams/how-it-works';

// Hooks
import { useTranslation } from 'design/hooks';

// Views
import { Passage, Section } from '@/views/context';

/** Rate limiting: the limits, who a person is, and what gets counted. */
const Limits: React.FunctionComponent = () => {
  const { t } = useTranslation('image-agent');
  const specs = useMemo(() => {
    return { allowance: allowance(t), howItWorks: howItWorks(t) };
  }, [t]);

  return (
    <Section is='h3' title={t('article.limits.title')}>
      <Passage>{t('article.limits.cost')}</Passage>
      <Passage>{t('article.limits.day')}</Passage>
      <Diagram spec={specs.allowance} />
      <Passage>{t('article.limits.checked')}</Passage>
      <Diagram spec={specs.howItWorks} />
      <Heading is='h4' lookLike='h2'>
        {t('article.limits.title', { context: 'person' })}
      </Heading>
      <Passage>{t('article.limits.session')}</Passage>
      <Passage>{t('article.limits.token')}</Passage>
      <Passage>{t('article.limits.turnstile')}</Passage>
      <Passage>{t('article.limits.network')}</Passage>
      <Passage>{t('article.limits.counts')}</Passage>
      <Passage>{t('article.limits.refused')}</Passage>
      <Passage>{t('article.limits.shared')}</Passage>
    </Section>
  );
};

export { Limits };
