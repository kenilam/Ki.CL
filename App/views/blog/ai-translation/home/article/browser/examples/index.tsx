import React from 'react';

// Components
import { Table, Text } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import { Example } from './example';

// Constants
import { EXAMPLES } from './constants';

const Examples: React.FunctionComponent = () => {
  const { t } = useTranslation('ai-translation');

  return (
    <Table className='kicl-scroll-reveal'>
      <caption>
        <Text is='span'>{t('article.browser.table')}</Text>
      </caption>
      <thead>
        <tr>
          <th scope='col'>
            <Text is='span'>{t('article.browser.column_asks')}</Text>
          </th>
          <th scope='col'>
            <Text is='span'>{t('article.browser.column_answers')}</Text>
          </th>
        </tr>
      </thead>
      <tbody>
        {EXAMPLES.map((context) => {
          return <Example context={context} key={context} />;
        })}
      </tbody>
    </Table>
  );
};

export { Examples };
