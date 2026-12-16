import React from 'react';

// Components
import { Segmented, SegmentedItem, Text } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Partials
import {
  ANIMALS,
  Caption,
  DemoProvider,
  Figure,
  Stage,
} from '@/views/blog/css-anchor-positioning/home/article/context';

// Styles
import './styles.scss';

const Demo: React.FunctionComponent = () => {
  const { t } = useTranslation('anchor-positioning');

  return (
    <DemoProvider name='beyond' rules={[]}>
      <Figure>
        <Stage>
          <Segmented
            aria-label={t('article.beyond.label')}
            defaultValue={ANIMALS[0]}
          >
            {ANIMALS.map((item) => {
              return (
                <SegmentedItem key={item} value={item}>
                  {t(item)}
                </SegmentedItem>
              );
            })}
          </Segmented>
        </Stage>
        <Caption>
          <Text is='p' lookLike='small' variant='secondary'>
            {t('article.beyond.demo')}
          </Text>
        </Caption>
      </Figure>
    </DemoProvider>
  );
};

export { Demo };
