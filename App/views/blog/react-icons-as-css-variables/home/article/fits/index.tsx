import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Paragraph,
  Section,
} from '@/views/blog/react-icons-as-css-variables/home/article/context';

const Fits: React.FunctionComponent = () => {
  const { t } = useTranslation('icon-variables');

  return (
    <Section id='fits'>
      <Paragraph>{t('article.fits.known')}</Paragraph>
      <Paragraph>{t('article.fits.component')}</Paragraph>
      <Paragraph>{t('article.fits.hand')}</Paragraph>
    </Section>
  );
};

export { Fits };
