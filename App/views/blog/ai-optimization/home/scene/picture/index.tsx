import React from 'react';

// Partials
import { Row } from '@/views/blog/ai-optimization/home/scene/context';

const PICTURE = { height: 0.7, width: 1.6, y: 0.4 };

const Picture: React.FunctionComponent = () => {
  return <Row {...PICTURE} />;
};

export { Picture };
