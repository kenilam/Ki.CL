import React from 'react';

// Components
import { Markdown, Text } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Constants
import type { KINDS } from '@/views/blog/analytics-in-bigquery/home/article/events/kinds/constants';

type Props = { kind: (typeof KINDS)[number] };

const Kind: React.FunctionComponent<Props> = ({ kind }) => {
  const { t } = useTranslation('analytics');

  return (
    <tr>
      <th scope='row'>
        <Markdown>{`\`${kind}\``}</Markdown>
      </th>
      <td>
        <Text is='span'>{t('article.events.records', { context: kind })}</Text>
      </td>
      <td>
        <Text is='span'>{t('article.events.answers', { context: kind })}</Text>
      </td>
    </tr>
  );
};

export { Kind };
