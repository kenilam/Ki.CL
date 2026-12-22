/** The action the API checks on the Turnstile token that starts a session. */
const ACTION = 'exchange-token';

/** The api reads the token from this header. */
const TOKEN_HEADER = 'x-turnstile-token';

const SESSION_PATH = '/api/session';

const SCRIPT_SRC =
  'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

/** A fresh token is tried once more after a rejection, then the gate gives up. */
const MAX_REJECTIONS = 2;

/** The page's words in the shell, which the server writes beside the app. */
const FIRST_PAINT_WORDS = 'kicl-first-paint-words';

export {
  ACTION,
  FIRST_PAINT_WORDS,
  MAX_REJECTIONS,
  SCRIPT_SRC,
  SESSION_PATH,
  TOKEN_HEADER,
};
