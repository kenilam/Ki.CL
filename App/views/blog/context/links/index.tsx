import React from 'react';

// Components
import { Animation, HyperLink, List, ListItem } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';
import { useSeen } from '@/views/use-seen';

// Constants
import { POSTS, type Post } from '@/views/routes';

type Props = Pick<Post, 'to'>;

const Links: React.FunctionComponent<Props> = ({ to }) => {
  const { i18n, t } = useTranslation(['common', 'about']);
  const { ref, seen } = useSeen<HTMLElement>();
  const post = POSTS.find((each) => {
    return each.to === to;
  });

  // A post is on this site before it is on Medium, so its address can be missing.
  if (!post || !i18n.exists(`common:url_medium_${post.context}`)) {
    return null;
  }

  return (
    <nav
      aria-label={t('links', { ns: 'about' })}
      className='kicl-padding-block-start'
      ref={ref}
    >
      <Animation
        delay={320}
        duration='slow'
        easing='ease-expo-out'
        hold
        in={seen}
        property='slide-from-bottom'
      >
        <List alignItems='center' display='flex' gap='narrow' separated wrap>
          <ListItem>
            <HyperLink
              className='kicl-font-family-mono'
              to={t(`url_medium_${post.context}`, { defaultValue: '' })}
            >
              {t('medium')}
            </HyperLink>
          </ListItem>
        </List>
      </Animation>
    </nav>
  );
};

export { Links };
