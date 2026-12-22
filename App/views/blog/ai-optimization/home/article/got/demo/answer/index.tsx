import React from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { Badge, Layout, Text } from 'design/components';

// Context
import { useGotContext } from '@/views/blog/ai-optimization/home/article/got/demo/context';

// Partials
import { Drew } from './drew';
import { Held } from './held';

// Constants
import {
  CLASS_NAME,
  STATUS,
  TITLE,
} from '@/views/blog/ai-optimization/home/article/got/demo/constants';

// Styles
import './styles.scss';

const BODIES = { browser: <Drew />, program: <Held /> };

const Answer: React.FunctionComponent = () => {
  const { address, reader } = useGotContext();

  return (
    <Layout autoFlow='row' gap='narrow'>
      <div
        aria-live='polite'
        className={classNames(
          `${CLASS_NAME}__answer`,
          'kicl-border-radius-md',
          'kicl-padding'
        )}
      >
        <Layout alignItems='center' display='flex' gap='narrow' wrap>
          <span dir='ltr'>
            <Text className='kicl-font-family-mono' is='code'>
              GET {address}
            </Text>
            <Badge level='confirm' size='small'>
              {STATUS}
            </Badge>
            <Text className='kicl-font-family-mono' is='code'>
              {TITLE}
            </Text>
          </span>
        </Layout>
        {BODIES[reader]}
      </div>
    </Layout>
  );
};

export { Answer };
