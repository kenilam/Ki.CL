import React from 'react';

// Components
import { Table, Text } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import { Kind } from './kind';

// Constants
import { KINDS } from './constants';

const Kinds: React.FunctionComponent = () => {
  const { t } = useTranslation('analytics');

  return (
    <Table className='kicl-scroll-reveal'>
      <caption>
        <Text is='span'>{t('article.events.table')}</Text>
      </caption>
      <thead>
        <tr>
          <th scope='col'>
            <Text is='span'>{t('article.events.column_event')}</Text>
          </th>
          <th scope='col'>
            <Text is='span'>{t('article.events.column_records')}</Text>
          </th>
          <th scope='col'>
            <Text is='span'>{t('article.events.column_answers')}</Text>
          </th>
        </tr>
      </thead>
      <tbody>
        {KINDS.map((kind) => {
          return <Kind kind={kind} key={kind} />;
        })}
      </tbody>
    </Table>
  );
};

export { Kinds };
