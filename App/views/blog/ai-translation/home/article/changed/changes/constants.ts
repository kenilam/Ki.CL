const COLUMNS = ['english', 'before', 'after'] as const;

const TAGS = ['zh-Hant', 'zh-Hans', 'ja'] as const;

type Tag = (typeof TAGS)[number];

/** Real changes the reviewer made. `start` and `end` are the parts it kept. */
const CHANGES = {
  'zh-Hant': [
    {
      context: 'hant_case',
      english: 'Case queued',
      start: '',
      before: '個案',
      after: '貨箱',
      end: '已排隊',
    },
    {
      context: 'hant_station',
      english: 'Delete station',
      start: '刪除',
      before: '車站',
      after: '工作站',
      end: '',
    },
    {
      context: 'hant_belt',
      english: 'under a belt',
      start: '位於',
      before: '皮帶',
      after: '輸送帶',
      end: '下方',
    },
    {
      context: 'hant_master',
      english: 'Master',
      start: '',
      before: '大師',
      after: '主履歷',
      end: '',
    },
  ],
  'zh-Hans': [
    {
      context: 'hans_case',
      english: 'Case queued',
      start: '',
      before: '案件',
      after: '箱子',
      end: '已排队',
    },
    {
      context: 'hans_floor',
      english: 'Busy floor',
      start: '繁忙',
      before: '楼层',
      after: '车间',
      end: '',
    },
    {
      context: 'hans_contact',
      english: 'Contact',
      start: '',
      before: '联系人',
      after: '联系表单',
      end: '',
    },
    {
      context: 'hans_last_call',
      english: 'Last Call in C Minor',
      start: 'C 小调的',
      before: '最后通牒',
      after: '打烊酒',
      end: '',
    },
  ],
  ja: [
    {
      context: 'ja_remote',
      english: 'Remote mode: full',
      start: 'リモートモード：',
      before: '満員',
      after: 'フルリモート',
      end: '',
    },
    {
      context: 'ja_reply',
      english: 'With a reply already in it.',
      start: 'すでに',
      before: '対話',
      after: '返信',
      end: 'が入力されている状態。',
    },
    {
      context: 'ja_after_hours',
      english: 'Late Night, Neon & After Hours',
      start: 'レイトナイト・ネオン & ',
      before: 'アフターハウス',
      after: 'アフターアワーズ',
      end: '',
    },
    {
      context: 'ja_everyone',
      english: 'Building for everyone',
      start: '',
      before: 'インクルージョン',
      after: 'すべての人のための設計',
      end: '',
    },
  ],
} as const;

type Change = (typeof CHANGES)[Tag][number];

export { CHANGES, COLUMNS, TAGS, type Change, type Tag };
