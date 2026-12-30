import React from 'react';

// Components
import {
  Checkbox,
  HyperLink,
  Layout,
  List,
  ListItem,
  Popover,
  PopoverActions,
  PopoverContent,
} from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';
import { useFilter } from '@/views/blog/context';

// Partials
import { Trigger } from './trigger';

// Constants
import { TAGS } from '@/views/blog/constants';

type Props = { applied: boolean; search: string };

const Tags: React.FunctionComponent<Props> = ({ applied, search }) => {
  const { t } = useTranslation(['blog', 'common']);
  const { q, tags } = useFilter();
  const chosen = new URLSearchParams(search).getAll('tag');
  const full = chosen.length === TAGS.length - 1;

  // The boxes stay in the form while the flyout is closed, so a search sends them too.
  return (
    <Popover>
      <Trigger />
      <PopoverContent
        className='kicl-min-inline-size-columns-2'
        forceMount
        placement='block-end-start'
      >
        <List aria-label={t('filter')} gap='narrower'>
          {TAGS.map((tag) => {
            return (
              <ListItem key={tag}>
                <Checkbox
                  defaultChecked={tags.includes(tag)}
                  disabled={full && !chosen.includes(tag)}
                  name='tag'
                  value={tag}
                >
                  {t('tag', { context: tag })}
                </Checkbox>
              </ListItem>
            );
          })}
        </List>
        <Layout autoFlow='column' frames='1fr--1fr' gap='narrower'>
          <PopoverActions>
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
          </PopoverActions>
        </Layout>
      </PopoverContent>
    </Popover>
  );
};

export { Tags };
