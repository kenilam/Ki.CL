import React from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { Button, Layout, Text } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';
import { useDemoContext } from './context';

// Partials
import { Handlers } from './handlers';
import { Tags } from './tags';

// Constants
import { CLASS_NAME } from './constants';

// Styles
import './styles.scss';

const Contents: React.FunctionComponent = () => {
  const { t } = useTranslation(['search-form', 'common']);
  const { form } = useDemoContext();

  return (
    <Layout autoFlow='row' gap='normal'>
      <figure
        aria-label={t('demo.label')}
        className={classNames(
          CLASS_NAME,
          'kicl-border-radius-md',
          'kicl-padding',
          'kicl-scroll-reveal'
        )}
      >
        <Layout alignItems='center' display='flex' gap='normal' wrap>
          <form {...form}>
            <Tags />
            <Button size='small' type='reset' variant='secondary'>
              {t('action', { context: 'reset', ns: 'common' })}
            </Button>
          </form>
        </Layout>
        <Handlers />
        <figcaption>
          <Text is='p' lookLike='small' variant='secondary'>
            {t('article.tick.demo.caption')}
          </Text>
        </figcaption>
      </figure>
    </Layout>
  );
};

export { Contents };
