import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Views
import { Passage } from '@/views/context';

// Constants
import type { PARAGRAPHS } from '@/views/workshop/i18n/home/article/serving/paragraphs/constants';

type Props = { paragraph: (typeof PARAGRAPHS)[number] };

const Paragraph: React.FunctionComponent<Props> = ({ paragraph }) => {
  const { t } = useTranslation('internationalisation');

  return <Passage>{t(`article.serving.${paragraph}`)}</Passage>;
};

export { Paragraph };
