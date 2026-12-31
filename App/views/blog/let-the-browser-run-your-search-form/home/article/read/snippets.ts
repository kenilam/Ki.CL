const TO_SEARCH = `const toSearch = (form: HTMLFormElement) => {
  const params = new URLSearchParams(
    Array.from(new FormData(form), ([name, value]) => {
      return [name, String(value)];
    })
  );

  if (!params.get('q')) {
    params.delete('q');
  }

  return params.toString();
};`;

export { TO_SEARCH };
