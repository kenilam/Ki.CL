import React from 'react';

// Components
import { ListItem, Markdown, Text } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';
import { useDemoContext } from '@/views/blog/let-the-browser-run-your-search-form/home/article/tick/demo/context';

// Constants
import type { HANDLERS } from '@/views/blog/let-the-browser-run-your-search-form/home/article/tick/demo/handlers/constants';

type Props = { handler: (typeof HANDLERS)[number] };

const Handler: React.FunctionComponent<Props> = ({ handler }) => {
  const { t } = useTranslation('search-form');
  const { addresses } = useDemoContext();

  return (
    <ListItem>
      <Text is='span'>
        <Markdown>
          {t('article.tick.demo.handler', {
            handler,
            search: addresses[handler],
          })}
        </Markdown>
      </Text>
    </ListItem>
  );
};

export { Handler };
