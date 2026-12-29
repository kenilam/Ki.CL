import React from 'react';

// Libraries
import classNames from 'classnames';

// Components
import {
  Checkbox,
  HyperLink,
  Layout,
  Popover,
  PopoverContent,
} from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';
import { useFilter } from '@/views/blog/context';

// Styles
import './styles.scss';

// Partials
import { Trigger } from './trigger';

// Constants
import { TAGS } from '@/views/blog/constants';

const CLASS_NAME = 'kicl--views--blog--filter--tags';

type Props = { applied: boolean; search: string };

const Tags: React.FunctionComponent<Props> = ({ applied, search }) => {
  const { t } = useTranslation(['blog', 'common']);
  const { q, tags } = useFilter();

  // The boxes stay in the form while the flyout is closed, so a search sends them too.
  return (
    <Popover>
      <Trigger />
      <PopoverContent
        className={CLASS_NAME}
        forceMount
        placement='block-end-start'
      >
        <div
          className={classNames(`${CLASS_NAME}__choices`, 'kicl-scroll-fade')}
        >
          <Layout gap='narrower' justifyItems='start'>
            <fieldset aria-label={t('filter')}>
              {TAGS.map((tag) => {
                return (
                  <Checkbox
                    defaultChecked={tags.includes(tag)}
                    key={tag}
                    name='tag'
                    value={tag}
                  >
                    {t('tag', { context: tag })}
                  </Checkbox>
                );
              })}
            </fieldset>
          </Layout>
        </div>
        <Layout
          className={`${CLASS_NAME}__actions`}
          autoFlow='column'
          frames='1fr--1fr'
          gap='narrower'
        >
          <div>
            <HyperLink
              aria-current='false'
              className='kicl-inline-size-full'
              disabled={applied}
              justifyContent='center'
              lookLikeButton
              preventScrollReset
              replace
              size='small'
              to={{ search }}
              variant='primary'
              viewTransition={false}
            >
              {t('action', { context: 'apply', ns: 'common' })}
            </HyperLink>
            <HyperLink
              aria-current='false'
              className='kicl-inline-size-full'
              justifyContent='center'
              lookLikeButton
              preventScrollReset
              replace
              size='small'
              to={{ search: new URLSearchParams(q ? { q } : {}).toString() }}
              variant='secondary'
              viewTransition={false}
            >
              {t('action', { context: 'reset', ns: 'common' })}
            </HyperLink>
          </div>
        </Layout>
      </PopoverContent>
    </Popover>
  );
};

export { Tags };
