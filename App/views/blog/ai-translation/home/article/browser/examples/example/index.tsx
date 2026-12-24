import React from 'react';

// Components
import { Markdown, Text } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Constants
import type { EXAMPLES } from '@/views/blog/ai-translation/home/article/browser/examples/constants';

type Props = { context: (typeof EXAMPLES)[number] };

const Example: React.FunctionComponent<Props> = ({ context }) => {
  const { t } = useTranslation('ai-translation');

  return (
    <tr>
      <th scope='row'>
        <Markdown>{t('article.browser.asks', { context })}</Markdown>
      </th>
      <td>
        <Text is='span'>{t('article.browser.answers', { context })}</Text>
      </td>
    </tr>
  );
};

export { Example };
