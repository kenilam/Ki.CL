import React from 'react';

// Components
import { ListItem, Markdown, Text } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Constants
import type { SIZES } from '@/views/blog/moving-login-tokens-to-es384/home/article/choice/sizes/constants';

type Props = { size: (typeof SIZES)[number] };

const Size: React.FunctionComponent<Props> = ({ size }) => {
  const { t } = useTranslation('login-tokens');

  return (
    <ListItem>
      <Text is='span'>
        <Markdown>{t(`article.choice.sizes.${size}`)}</Markdown>
      </Text>
    </ListItem>
  );
};

export { Size };
