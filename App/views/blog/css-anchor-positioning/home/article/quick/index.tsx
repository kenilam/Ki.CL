import React from 'react';

// Components
import { Card, CardTitle, CodeBlock, Layout } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import { Snippets } from '@/views/blog/css-anchor-positioning/home/article/context';

const Quick: React.FunctionComponent = () => {
  const { t } = useTranslation('anchor-positioning');

  return (
    <Layout autoFlow='row' gap='normal'>
      <div className='kicl-padding-block-wider'>
        <Card
          className='kicl-scroll-reveal'
          header={<CardTitle is='h2'>{t('article.quick.title')}</CardTitle>}
          is='aside'
          size={6}
        >
          <CodeBlock language='css'>{Snippets.QUICK}</CodeBlock>
        </Card>
      </div>
    </Layout>
  );
};

export { Quick };
