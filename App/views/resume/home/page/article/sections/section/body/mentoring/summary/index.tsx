import React from 'react';

import { Markdown, Text } from 'design/components';

import { useResumeHomeContext } from '@/views/resume/home/context';

const Summary: React.FunctionComponent = () => {
  const { mentoring } = useResumeHomeContext();

  return (
    <Text className='kicl-print-only' dense>
      <Markdown>{mentoring}</Markdown>
    </Text>
  );
};

export { Summary };
