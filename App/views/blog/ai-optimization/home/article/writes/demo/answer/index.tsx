import React from 'react';

// Components
import { CodeBlock, Spinner, Text } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Context
import { useWritesContext } from '@/views/blog/ai-optimization/home/article/writes/demo/context';

// Partials
import { Body } from '@/views/blog/ai-optimization/home/article/context';

const LANGUAGES = { html: 'markup', markdown: undefined } as const;

const Answer: React.FunctionComponent = () => {
  const { t } = useTranslation('ai-optimization');
  const { answers, failed, view } = useWritesContext();

  if (failed) {
    return (
      <Body>
        <Text is='span' level='error'>
          {t('article.writes.demo.failed')}
        </Text>
      </Body>
    );
  }

  if (!answers) {
    return (
      <Body>
        <Spinner position='inline' />
      </Body>
    );
  }

  const { body } = answers[view];

  return (
    <Body>
      {body ? (
        <CodeBlock language={LANGUAGES[view]}>{body}</CodeBlock>
      ) : (
        <Text is='span'>{t('article.writes.demo.none')}</Text>
      )}
    </Body>
  );
};

export { Answer };
