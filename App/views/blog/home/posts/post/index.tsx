import React from 'react';

// Libraries
import classNames from 'classnames';

// Routes
import { useLocation } from 'design/router';

// Components
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  HyperLink,
  Layout,
} from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Views
import { Highlight, Published, Tags } from '@/views/blog/context';

// Partials
import { Slot } from './slot';

// Constants
import { POSTS, type Post as Data } from '@/views/routes';

type Props = Pick<Data, 'to'>;

const Post: React.FunctionComponent<Props> = ({ to }) => {
  const { t } = useTranslation('blog');
  const { search } = useLocation();
  const post = POSTS.find((each) => {
    return each.to === to;
  });

  if (!post) {
    return null;
  }

  const { context } = post;

  return (
    <Layout autoFlow='column' frames='3fr--9fr'>
      <Card
        className={classNames(
          'kicl-grid-row-span-4',
          'kicl-grid-template-rows-subgrid'
        )}
        is='li'
      >
        <Slot to={to} />
        <CardHeader
          className={classNames(
            'kicl-grid-row-span-4',
            'kicl-grid-template-rows-subgrid'
          )}
        >
          <CardTitle is='h2'>
            <HyperLink state={{ search }} to={to}>
              <Highlight>{t('title', { context })}</Highlight>
            </HyperLink>
          </CardTitle>
          <Published to={to} />
          <CardDescription>
            <Highlight>{t('description', { context })}</Highlight>
          </CardDescription>
          <Tags to={to} />
        </CardHeader>
      </Card>
    </Layout>
  );
};

export { Post };
