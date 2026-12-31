import React from 'react';

// Components
import { ListItem, Markdown, Text } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Constants
import type { POINTS } from '@/views/blog/analytics-in-bigquery/home/article/private/points/constants';

type Props = { point: (typeof POINTS)[number] };

const Point: React.FunctionComponent<Props> = ({ point }) => {
  const { t } = useTranslation('analytics');

  return (
    <ListItem className='kicl-scroll-reveal'>
      <Text is='span'>
        <Markdown>{t(`article.private.${point}`)}</Markdown>
      </Text>
    </ListItem>
  );
};

export { Point };
