import { PATH as BLOG } from '@/views/blog/constants';

const PATH = 'stale-while-revalidate-with-an-empty-cache';

const TO = `/${BLOG}/${PATH}`;

const CLASS_NAME = 'kicl--views--blog--empty-cache';

const TITLE_ID = `${CLASS_NAME}__title`;

const LOOK = 'layers';

export { CLASS_NAME, LOOK, PATH, TITLE_ID, TO };
