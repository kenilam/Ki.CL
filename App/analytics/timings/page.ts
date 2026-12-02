// What the first page load has measured so far. It lives as long as the page.
const page = {
  path: null as string | null,
  sent: false,
  mount: 0,
  fcp: undefined as number | undefined,
  lcp: undefined as number | undefined,
  interactions: new Map<number, number>(),
  shift: { session: 0, first: 0, last: 0, largest: 0 },
};

export { page };
