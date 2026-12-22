import type { Outline } from '@/views/outline';

const GOVERNING: Outline<'image-agent'> = [
  { is: 'h2', key: 'article.governing.title' },
  { is: 'p', key: 'article.governing.checks' },
  { is: 'li', key: 'article.governing.check_limits' },
  { is: 'li', key: 'article.governing.check_rules' },
  { is: 'li', key: 'article.governing.check_moderation' },
  { is: 'li', key: 'article.governing.check_classifier' },
  { is: 'p', key: 'article.governing.clarifier' },
  { is: 'p', key: 'article.governing.outcomes' },
  { is: 'p', key: 'article.governing.questions' },
  { is: 'h3', key: 'article.governing.title_rules' },
  { is: 'p', key: 'article.governing.rules_intro' },
  { is: 'p', key: 'article.governing.rules' },
  { is: 'p', key: 'article.governing.left_off' },
  { is: 'h3', key: 'article.governing.title_moderation' },
  { is: 'p', key: 'article.governing.moderation' },
  { is: 'p', key: 'article.governing.classifier' },
  { is: 'p', key: 'article.governing.markers' },
  { is: 'p', key: 'article.governing.earlier_turns' },
  { is: 'h3', key: 'article.governing.title_failed_check' },
  { is: 'p', key: 'article.governing.failed_intro' },
  { is: 'p', key: 'article.governing.failed_check' },
  { is: 'p', key: 'article.governing.refusals' },
];

export { GOVERNING };
