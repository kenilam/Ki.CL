import React, { useMemo } from 'react';

// Components
import { Diagram, Heading } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Views
import { Passage, Section } from '@/views/context';

// Partials
import { Steps } from './steps';

// Diagrams
import { drawing } from './diagrams/drawing';

/** Drawing: the fixed loop, the reviewer, and where pictures are kept. */
const Drawing: React.FunctionComponent = () => {
  const { t } = useTranslation('image-agent');
  const spec = useMemo(() => {
    return drawing(t);
  }, [t]);

  return (
    <Section is='h3' title={t('article.drawing.title')}>
      <Passage>{t('article.drawing.order')}</Passage>
      <Passage>{t('article.drawing.into_code')}</Passage>
      <Steps />
      <Passage>{t('article.drawing.once')}</Passage>
      <Diagram spec={spec} />
      <Heading is='h4' lookLike='h2'>
        {t('article.drawing.title', { context: 'prompt' })}
      </Heading>
      <Passage>{t('article.drawing.prompt')}</Passage>
      <Passage>{t('article.drawing.positive')}</Passage>
      <Heading is='h4' lookLike='h2'>
        {t('article.drawing.title', { context: 'review' })}
      </Heading>
      <Passage>{t('article.drawing.review')}</Passage>
      <Passage>{t('article.drawing.pass')}</Passage>
      <Passage>{t('article.drawing.first_reviewer')}</Passage>
      <Passage>{t('article.drawing.no_reviewer')}</Passage>
      <Heading is='h4' lookLike='h2'>
        {t('article.drawing.title', { context: 'storage' })}
      </Heading>
      <Passage>{t('article.drawing.storage')}</Passage>
      <Passage>{t('article.drawing.cache')}</Passage>
    </Section>
  );
};

export { Drawing };
