const THUMB = `.options {
  anchor-scope: --checked;
}

.option:has(:checked) {
  anchor-name: --checked;
}

.options::before {
  content: '';
  position: absolute;
  position-anchor: --checked;
  inset: anchor(top) anchor(right) anchor(bottom) anchor(left);
  transition: inset 0.2s ease;
}`;

export { THUMB };
