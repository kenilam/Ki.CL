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
} from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Views
import { Highlight, Published, Tags } from '@/views/blog/context';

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
    <Card
      className={classNames(
        'kicl-grid-row-span-4',
        'kicl-grid-template-rows-subgrid'
      )}
      is='li'
    >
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
  );
};

export { Post };
