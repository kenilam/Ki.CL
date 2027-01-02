import { PATH as BLOG } from '@/views/blog/constants';

const PATH = 'the-bug-only-the-first-request-sees';

const TO = `/${BLOG}/${PATH}`;

const CLASS_NAME = 'kicl--views--blog--first-request';

const TITLE_ID = `${CLASS_NAME}__title`;

const LOOK = 'cards';

export { CLASS_NAME, LOOK, PATH, TITLE_ID, TO };
