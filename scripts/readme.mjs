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

const releases = await fetch(
  `https://api.github.com/repos${pathname}/releases`
);

if (!releases.ok) {
  throw new Error(`Releases answered ${releases.status}`);
}

const OWN_HEADING = /^## .*\n+/;

// One key per released version, newest first as GitHub lists them. Each is headed by its number here, in place of the heading some release notes start with, and the notes' own headings sit one level under it.
const versions = Object.fromEntries(
  (await releases.json()).map(({ tag_name, body }) => {
    return [
      tag_name.toLowerCase().replace(/[^a-z0-9]+/g, '_'),
      `### ${tag_name.replace(/^v/, '')}\n\n${body.replace(OWN_HEADING, '').replace(/^###/gm, '####').trim()}`,
    ];
  })
);

writeFileSync(
  `${folder}/${namespace}.json`,
  `${JSON.stringify({ readme, versions }, null, 2)}\n`
);

console.log(`${namespace}: ${Object.keys(readme).join(', ')}`);
console.log(`${namespace} versions: ${Object.keys(versions).join(', ')}`);
