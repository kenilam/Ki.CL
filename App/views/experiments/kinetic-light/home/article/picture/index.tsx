import React, { useMemo } from 'react';

// Components
import { Details, Diagram, Markdown, Text } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import { Sources } from './sources';

// Diagrams
import { picture } from './diagrams/picture';

const Picture: React.FunctionComponent = () => {
  const { t } = useTranslation('kinetic-light');
  const spec = useMemo(() => {
    return picture(t);
  }, [t]);

  return (
    <Details heading='h3' summary={t('article.picture.title')}>
      <Text is='p'>{t('article.picture.source')}</Text>
      <Sources />
      <Text is='p'>
        <Markdown>{t('article.picture.engrave')}</Markdown>
      </Text>
      <Text is='p'>
        <Markdown>{t('article.picture.floor')}</Markdown>
      </Text>
      <Text is='p'>{t('article.picture.line')}</Text>
      <Text is='p'>{t('article.picture.balls')}</Text>
      <Text is='p'>{t('article.picture.clock')}</Text>
      <Diagram spec={spec} />
      <Text is='p'>{t('article.picture.camera')}</Text>
      <Text is='p'>{t('article.picture.loop')}</Text>
    </Details>
  );
};

export { Picture };
