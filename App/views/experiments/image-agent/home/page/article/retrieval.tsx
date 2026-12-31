import React, { useMemo } from 'react';

// Components
import { Diagram, Heading } from 'design/components';

// Diagrams
import { context } from './diagrams/context';

// Hooks
import { useTranslation } from 'design/hooks';

// Views
import { Passage, Section } from '@/views/context';

/** Retrieval: what the models are given, and the one lookup that retrieves. */
const Retrieval: React.FunctionComponent = () => {
  const { t } = useTranslation('image-agent');
  const spec = useMemo(() => {
    return context(t);
  }, [t]);

  return (
    <Section is='h3' title={t('article.retrieval.title')}>
      <Passage>{t('article.retrieval.assumed')}</Passage>
      <Passage>{t('article.retrieval.source')}</Passage>
      <Diagram spec={spec} />
      <Passage>{t('article.retrieval.plain_text')}</Passage>
      <Passage>{t('article.retrieval.brief')}</Passage>
      <Passage>{t('article.retrieval.rewind')}</Passage>
      <Heading is='h4' lookLike='h2'>
        {t('article.retrieval.title', { context: 'similar' })}
      </Heading>
      <Passage>{t('article.retrieval.similar')}</Passage>
      <Passage>{t('article.retrieval.cheap')}</Passage>
      <Passage>{t('article.retrieval.moved')}</Passage>
      <Passage>{t('article.retrieval.vector_store')}</Passage>
    </Section>
  );
};

export { Retrieval };
