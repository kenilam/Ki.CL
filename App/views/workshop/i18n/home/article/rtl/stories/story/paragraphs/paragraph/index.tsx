import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Views
import { Passage } from '@/views/context';

// Constants
import type { STORIES } from '@/views/workshop/i18n/home/article/rtl/stories/constants';

type Props = { paragraph: (typeof STORIES)[number]['paragraphs'][number] };

const Paragraph: React.FunctionComponent<Props> = ({ paragraph }) => {
  const { t } = useTranslation('internationalisation');

  return <Passage>{t(`article.rtl.${paragraph}`)}</Passage>;
};

export { Paragraph };
