import React from 'react';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  Concept,
  Pair,
  Paragraph,
  Section,
  Snippets,
} from '@/views/blog/css-anchor-positioning/home/article/context';
import { Crop } from './crop';
import { Fixed } from './fixed';

const Fits: React.FunctionComponent = () => {
  const { t } = useTranslation('anchor-positioning');

  return (
    <Section id='fits'>
      <Paragraph>{t('article.fits.crop')}</Paragraph>
      <Crop />
      <Paragraph>{t('article.fits.check')}</Paragraph>
      <Paragraph>{t('article.fits.overlap')}</Paragraph>
      <Pair>
        <Concept
          code={Snippets.BACK}
          name='anchor(--back start, 0px)'
          syntax='anchor(<anchor-name> <side>, <fallback>)'
        >
          {t('article.fits.second')}
        </Concept>
        <Concept
          code={Snippets.ABOVE}
          name='@position-try --above'
          syntax='@position-try <dashed-ident> { … }'
        >
          {t('article.fits.above')}
        </Concept>
      </Pair>
      <Paragraph>{t('article.fits.ends')}</Paragraph>
      <Paragraph>{t('article.fits.fixed')}</Paragraph>
      <Fixed />
    </Section>
  );
};

export { Fits };
