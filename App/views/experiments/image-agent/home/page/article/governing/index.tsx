import React, { useMemo } from 'react';

// Components
import { Diagram, Heading } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Views
import { Passage, Section } from '@/views/context';

// Partials
import { Checks } from './checks';

// Diagrams
import { governing } from './diagrams/governing';

/** Governing: the four checks, their order, and how each one fails. */
const Governing: React.FunctionComponent = () => {
  const { t } = useTranslation('image-agent');
  const spec = useMemo(() => {
    return governing(t);
  }, [t]);

  return (
    <Section is='h3' title={t('article.governing.title')}>
      <Passage>{t('article.governing.checks')}</Passage>
      <Checks />
      <Passage>{t('article.governing.clarifier')}</Passage>
      <Diagram spec={spec} />
      <Passage>{t('article.governing.outcomes')}</Passage>
      <Passage>{t('article.governing.questions')}</Passage>
      <Heading is='h4' lookLike='h2'>
        {t('article.governing.title', { context: 'rules' })}
      </Heading>
      <Passage>{t('article.governing.rules_intro')}</Passage>
      <Passage>{t('article.governing.rules')}</Passage>
      <Passage>{t('article.governing.left_off')}</Passage>
      <Heading is='h4' lookLike='h2'>
        {t('article.governing.title', { context: 'moderation' })}
      </Heading>
      <Passage>{t('article.governing.moderation')}</Passage>
      <Passage>{t('article.governing.classifier')}</Passage>
      <Passage>{t('article.governing.markers')}</Passage>
      <Passage>{t('article.governing.earlier_turns')}</Passage>
      <Heading is='h4' lookLike='h2'>
        {t('article.governing.title', { context: 'failed_check' })}
      </Heading>
      <Passage>{t('article.governing.failed_intro')}</Passage>
      <Passage>{t('article.governing.failed_check')}</Passage>
      <Passage>{t('article.governing.refusals')}</Passage>
    </Section>
  );
};

export { Governing };
