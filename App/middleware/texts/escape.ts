const HTML: Record<string, string> = {
  '"': '&quot;',
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
};

/** For text and for attribute values in double quotes. */
const html = (text: string) => {
  return text.replace(/[&<>"]/g, (character) => {
    return HTML[character];
  });
};

/** For a value between the quotes of a JSON string. */
const json = (text: string) => {
  return JSON.stringify(text).slice(1, -1);
};

export { html, json };
