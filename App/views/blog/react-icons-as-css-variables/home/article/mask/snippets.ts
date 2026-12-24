const MASK = `input[type='checkbox'] {
  appearance: none;
}

input[type='checkbox']:checked::before {
  content: '';
  background-color: var(--kicl--components--checkbox--checked-color);
  mask: var(--kicl-icon-check-line) center / contain no-repeat;
}`;

export { MASK };
