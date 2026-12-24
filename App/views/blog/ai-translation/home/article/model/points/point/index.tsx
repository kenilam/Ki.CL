import React from 'react';

// Components
import { ListItem, Markdown, Text } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Constants
import type { POINTS } from '@/views/blog/ai-translation/home/article/model/points/constants';

type Props = { point: (typeof POINTS)[number] };

const Point: React.FunctionComponent<Props> = ({ point }) => {
  const { t } = useTranslation('ai-translation');

  return (
    <ListItem className='kicl-scroll-reveal'>
      <Text is='span'>
        <Markdown>{t(`article.model.${point}`)}</Markdown>
      </Text>
    </ListItem>
  );
};

export { Point };
