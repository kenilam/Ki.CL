import React from 'react';

// Components
import { Heading, Layout, List, Markdown, Text } from 'design/components';

// Hooks
import { useResponsive, useTranslation } from 'design/hooks';

// Partials
import { PlanProgress } from './plan-progress';

const FILLS = {
  true: 12,
  false: 4,
} as const;

const Plugins: React.FunctionComponent = () => {
  const { t } = useTranslation('mcp');
  const { isNarrow } = useResponsive();

  return (
    <Layout gap='normal'>
      <section>
        <Heading is='h2'>{t('plugins.title')}</Heading>
        <Text className='kicl-max-inline-size-columns-8'>
          <Markdown>{t('plugins.intro')}</Markdown>
        </Text>
        <List fill={FILLS[String(isNarrow)]} gap='normal'>
          <PlanProgress />
        </List>
      </section>
    </Layout>
  );
};

export { Plugins };
