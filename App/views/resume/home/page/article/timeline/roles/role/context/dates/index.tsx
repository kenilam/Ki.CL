import React from 'react';

import classNames from 'classnames';

import { Text } from 'design/components';

import { useResumeHomeContext } from '@/views/resume/home/context';

import type { Props } from '@/views/resume/home/page/article/timeline/roles/role';

const Dates: React.FunctionComponent<Props> = ({ id }) => {
  const role = useResumeHomeContext().experience.find((each) => {
    return each.id === id;
  });

  if (!role) {
    return null;
  }

  return (
    <Text
      className={classNames(
        'kicl-font-family-mono',
        'kicl-scroll-shift-narrow',
        'kicl-text-box-trim-start'
      )}
      dense
      is='span'
      lookLike='small'
      variant='secondary'
    >
      {role.dates}
    </Text>
  );
};

export { Dates };
