import React from 'react';

// Components
import { Layout, Table, Text } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Context
import { ChangesProvider } from './context';

// Partials
import { Rows } from './rows';
import { Tags } from './tags';

// Constants
import { COLUMNS } from './constants';

const Changes: React.FunctionComponent = () => {
  const { t } = useTranslation('ai-translation');

  return (
    <ChangesProvider>
      <Layout autoFlow='row' gap='narrow' justifyItems='start'>
        <div className='kicl-scroll-reveal'>
          <Tags />
          <Table>
            <caption>
              <Text is='span'>{t('article.changed.table')}</Text>
            </caption>
            <thead>
              <tr>
                {COLUMNS.map((context) => {
                  return (
                    <th key={context} scope='col'>
                      <Text is='span'>
                        {t('article.changed.column', { context })}
                      </Text>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <Rows />
          </Table>
        </div>
      </Layout>
    </ChangesProvider>
  );
};

export { Changes };
