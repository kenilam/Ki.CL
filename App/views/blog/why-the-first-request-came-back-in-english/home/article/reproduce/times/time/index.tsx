import React from 'react';

// Components
import { ListItem, Markdown, Text } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Constants
import type { TIMES } from '@/views/blog/why-the-first-request-came-back-in-english/home/article/reproduce/times/constants';

type Props = { time: (typeof TIMES)[number] };

const Time: React.FunctionComponent<Props> = ({ time }) => {
  const { t } = useTranslation('first-request');

  return (
    <ListItem>
      <Text is='span'>
        <Markdown>{t(`article.reproduce.times.${time}`)}</Markdown>
      </Text>
    </ListItem>
  );
};

export { Time };
