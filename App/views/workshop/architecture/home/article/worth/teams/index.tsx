import React from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { Table, Text } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import { Team } from './team';

// Constants
import { TEAMS } from './constants';

const Teams: React.FunctionComponent = () => {
  const { t } = useTranslation('architecture');

  return (
    <Table
      className={classNames(
        'kicl-max-inline-size-columns-6',
        'kicl-scroll-reveal'
      )}
    >
      <caption>
        <Text is='span'>{t('article.worth.table')}</Text>
      </caption>
      <thead>
        <tr>
          <th scope='col'>
            <Text is='span'>{t('article.worth.column_team')}</Text>
          </th>
          <th scope='col'>
            <Text is='span'>{t('article.worth.column_fit')}</Text>
          </th>
        </tr>
      </thead>
      <tbody>
        {TEAMS.map((context) => {
          return <Team context={context} key={context} />;
        })}
      </tbody>
    </Table>
  );
};

export { Teams };
