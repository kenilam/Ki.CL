import React from 'react';

// Components
import { ListItem, Markdown, Text } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Constants
import type { LINKS } from '@/views/blog/ai-optimization/home/article/references/links/constants';

type Props = { link: (typeof LINKS)[number] };

const Link: React.FunctionComponent<Props> = ({ link }) => {
  const { t } = useTranslation('ai-optimization');

  return (
    <ListItem>
      <Text is='span'>
        <Markdown>{t(`article.references.${link}`)}</Markdown>
      </Text>
    </ListItem>
  );
};

export { Link };
