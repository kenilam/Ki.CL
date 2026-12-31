import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Views
import { Passage } from '@/views/context';

// Constants
import type { PARAGRAPHS } from '@/views/workshop/architecture/home/article/cascade/paragraphs/constants';

type Props = { paragraph: (typeof PARAGRAPHS)[number] };

const Paragraph: React.FunctionComponent<Props> = ({ paragraph }) => {
  const { t } = useTranslation('architecture');

  return <Passage>{t(`article.cascade.${paragraph}`)}</Passage>;
};

export { Paragraph };
