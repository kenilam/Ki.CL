import React from 'react';

// Components
import { ListItem } from 'design/components';

// Constants
import { CLASS_NAME as ROOT } from '@/views/blog/react-icons-as-css-variables/home/article/mask/demo/constants';
import type { ICONS } from '@/views/blog/react-icons-as-css-variables/home/article/mask/demo/icons/constants';

type Props = { icon: (typeof ICONS)[number] };

const Icon: React.FunctionComponent<Props> = ({ icon }) => {
  return (
    <ListItem>
      <div
        className={`${ROOT}__icon`}
        style={
          {
            [`--${ROOT}--mask`]: `var(--kicl-icon-${icon})`,
          } as React.CSSProperties
        }
      />
    </ListItem>
  );
};

export { Icon };
