/** Readers that name themselves, by the token each sends in its user agent. */
const KNOWN = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'anthropic-ai',
  'PerplexityBot',
  'Perplexity-User',
  'MistralAI-User',
  'cohere-ai',
  'meta-externalagent',
  'meta-externalfetcher',
  'facebookexternalhit',
  'Google-InspectionTool',
  'GoogleOther',
  'Googlebot',
  'bingbot',
  'Applebot',
  'Amazonbot',
  'Bytespider',
  'CCBot',
  'DuckAssistBot',
  'DuckDuckBot',
  'YandexBot',
  'PetalBot',
  'Diffbot',
  'YouBot',
] as const;

/**
 * What a program that isn't on the list tends to send: a word for what it is,
 * the address of its own page, or the name of the library it was written with.
 * It is a guess, so now and then it matches a person.
 */
const PROGRAM =
  /bot|crawl|spider|fetch|https?:\/\/|curl|wget|python|okhttp|axios|go-http|java\//i;

const MAX_TEXT = 512;

/** A reader's name, its user agent as sent when the list doesn't have it, or null for a browser. */
const named = (userAgent = '') => {
  const sent = userAgent.toLowerCase();

  const known = KNOWN.find((name) => {
    return sent.includes(name.toLowerCase());
  });

  if (known) {
    return known;
  }

  return PROGRAM.test(userAgent) ? userAgent.slice(0, MAX_TEXT) : null;
};

export { named };
