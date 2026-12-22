import React from 'react';

// Components
import { Layout, Markdown, Spinner, Text } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';
import { useReadme } from './use-readme';

const Readme: React.FunctionComponent = () => {
  const { t } = useTranslation('mcp');
  const readme = useReadme();

  if (readme === undefined) {
    return <Spinner />;
  }

  if (readme === null) {
    return (
      <Text>
        <Markdown>{t('plugins.readme_unavailable')}</Markdown>
      </Text>
    );
  }

  return (
    <Layout gap='normal'>
      <section className='kicl-max-inline-size-columns-8'>
        <Markdown>{readme}</Markdown>
      </section>
    </Layout>
  );
};

export { Readme };
