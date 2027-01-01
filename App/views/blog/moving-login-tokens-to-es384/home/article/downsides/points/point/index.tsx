import React from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { ListItem, Markdown, Text } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Constants
import type { POINTS } from '@/views/blog/moving-login-tokens-to-es384/home/article/downsides/points/constants';

type Props = { point: (typeof POINTS)[number] };

const Point: React.FunctionComponent<Props> = ({ point }) => {
  const { t } = useTranslation('login-tokens');

  return (
    <ListItem>
      <Text
        className={classNames(
          'kicl-display-block',
          'kicl-max-inline-size-columns-6'
        )}
        is='span'
      >
        <Markdown>{t(`article.downsides.points.${point}`)}</Markdown>
      </Text>
    </ListItem>
  );
};

export { Point };
