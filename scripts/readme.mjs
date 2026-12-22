import { readFileSync, writeFileSync } from 'node:fs';

const [locales, namespace, link] = process.argv.slice(2);
const folder = `${locales}/en-US`;
const words = JSON.parse(readFileSync(`${folder}/mcp.json`, 'utf8'));
const repository = link.split('.').reduce((value, part) => {
  return value?.[part];
}, words);

if (!repository) {
  throw new Error(`${link} is not in ${folder}/mcp.json`);
}

const { pathname } = new URL(repository);
const response = await fetch(
  `https://raw.githubusercontent.com${pathname}/HEAD/README.md`
);

if (!response.ok) {
  throw new Error(`README answered ${response.status}`);
}

const TITLE = /^# .*\n+/;
const HEADING = /^## (.+)$/m;

// One key per section, named after its heading, so a change to one section retranslates only that one.
const readme = Object.fromEntries(
  (await response.text())
    .replace(TITLE, '')
    .split(/^(?=## )/m)
    .map((section) => {
      const [, heading = 'intro'] = HEADING.exec(section) ?? [];

      return [
        heading.toLowerCase().replace(/[^a-z0-9]+/g, '_'),
        section.trim(),
      ];
    })
);

writeFileSync(
  `${folder}/${namespace}.json`,
  `${JSON.stringify({ readme }, null, 2)}\n`
);

console.log(`${namespace}: ${Object.keys(readme).join(', ')}`);
