import React from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { List } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Views
import { Section } from '@/views/context';

// Partials
import { Limit } from './limit';

// Constants
import { LIMITS } from './constants';

const Limits: React.FunctionComponent = () => {
  const { t } = useTranslation('internationalisation');

  return (
    <Section is='h2' title={t('article.limits.title')}>
      <List
        className={classNames(
          'kicl-max-inline-size-columns-6',
          'kicl-scroll-reveal'
        )}
        gap='narrower'
        listStyleType='disc'
      >
        {LIMITS.map((limit) => {
          return <Limit limit={limit} key={limit} />;
        })}
      </List>
    </Section>
  );
};

export { Limits };
