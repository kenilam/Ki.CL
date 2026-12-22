import React from 'react';

// Components
import { Badge, CodeBlock, Layout, Text } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Context
import { useWritesContext } from '@/views/blog/ai-optimization/home/article/writes/demo/context';

// Constants
import { CLASS_NAME } from '@/views/blog/ai-optimization/home/article/writes/demo/constants';

// Styles
import './styles.scss';

const LANGUAGES = { html: 'markup', markdown: undefined } as const;

const Answer: React.FunctionComponent = () => {
  const { t } = useTranslation('ai-optimization');
  const { answers, view } = useWritesContext();

  if (!answers) {
    return null;
  }

  const { address, body, status, words } = answers[view];

  return (
    <Layout autoFlow='row' gap='narrow'>
      <div aria-live='polite' className='kicl-min-inline-size-0'>
        <Layout alignItems='center' display='flex' gap='narrow' wrap>
          <span>
            <Text className='kicl-font-family-mono' dir='ltr' is='code'>
              GET {address}
            </Text>
            <Badge level={status === 200 ? 'confirm' : 'warning'} size='small'>
              {status}
            </Badge>
            <Text is='span' lookLike='small' variant='secondary'>
              {body
                ? t('article.writes.demo.words', { count: words })
                : t('article.writes.demo.none')}
            </Text>
          </span>
        </Layout>
        {body ? (
          <CodeBlock
            className={`${CLASS_NAME}__body`}
            language={LANGUAGES[view]}
          >
            {body}
          </CodeBlock>
        ) : null}
      </div>
    </Layout>
  );
};

export { Answer };
