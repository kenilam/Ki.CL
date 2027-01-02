import React from 'react';

// Components
import { ListItem, Markdown, Text } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Constants
import type { STEPS } from '@/views/blog/stale-while-revalidate-with-an-empty-cache/home/article/yours/steps/constants';

type Props = { step: (typeof STEPS)[number] };

const Step: React.FunctionComponent<Props> = ({ step }) => {
  const { t } = useTranslation('empty-cache');

  return (
    <ListItem>
      <Text is='span'>
        <Markdown>{t(`article.yours.steps.${step}`)}</Markdown>
      </Text>
    </ListItem>
  );
};

export { Step };
