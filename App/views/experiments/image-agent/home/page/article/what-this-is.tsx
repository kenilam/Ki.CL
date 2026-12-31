import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Views
import { Passage, Section } from '@/views/context';

/** What this is: the opening section, open on arrival. */
const WhatThisIs: React.FunctionComponent = () => {
  const translations = {
    common: useTranslation(),
    imageAgent: useTranslation('image-agent'),
  };

  return (
    <Section
      is='h3'
      title={translations.common.t('title', { context: 'what_this_is' })}
    >
      <Passage>
        {translations.imageAgent.t('article.what_this_is.summary')}
      </Passage>
      <Passage>{translations.imageAgent.t('article.what_this_is.why')}</Passage>
      <Passage>
        {translations.imageAgent.t('article.what_this_is.code')}
      </Passage>
    </Section>
  );
};

export { WhatThisIs };
