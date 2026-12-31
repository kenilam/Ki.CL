// Checks the views against the Structure rules in CLAUDE.md that a script can judge, so they're found by a
// command rather than by review. It reports and changes nothing.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, resolve, sep } from 'node:path';

import { parseAst } from 'rolldown/parseAst';

const VIEWS = resolve('App/views');
// Render an `h1` unless `is` says otherwise.
const HEADINGS = ['Heading', 'Animated.Heading'];
const TITLE = 'DocumentTitle';

const walk = (dir) => {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);

    if (statSync(path).isDirectory()) {
      return walk(path);
    }

    return name.endsWith('.tsx') ? [path] : [];
  });
};

const children = (node) => {
  return Object.values(node).flatMap((value) => {
    if (Array.isArray(value)) {
      return value.filter((item) => {
        return item && typeof item.type === 'string';
      });
    }

    return value && typeof value.type === 'string' ? [value] : [];
  });
};

const elements = (node) => {
  return [
    ...(node.type === 'JSXOpeningElement' ? [node] : []),
    ...children(node).flatMap(elements),
  ];
};

const tag = ({ name }) => {
  return name.type === 'JSXMemberExpression'
    ? `${name.object.name}.${name.property.name}`
    : name.name;
};

// A level passed in as a prop is typed by the part that takes it, so `is={is}` counts as named.
const level = ({ attributes }) => {
  const value = attributes.find((attribute) => {
    return attribute.name?.name === 'is';
  })?.value;

  return value?.type === 'JSXExpressionContainer' ? 'passed' : value?.value;
};

const isMainHeading = (element) => {
  const is = level(element);

  return is === 'h1' || (is === undefined && HEADINGS.includes(tag(element)));
};

const findings = walk(VIEWS).flatMap((file) => {
  // A dialog's heading names the dialog, not the page.
  if (file.split(sep).includes('dialog')) {
    return [];
  }

  const opened = elements(
    parseAst(readFileSync(file, 'utf8'), { lang: 'tsx', sourceType: 'module' })
  );

  return opened.some(isMainHeading) &&
    !opened.some((element) => {
      return tag(element) === TITLE;
    })
    ? [
        `${relative(VIEWS, file)}  renders the page's main heading without ${TITLE}: the tab would keep the last page's title`,
      ]
    : [];
});

console.log(findings.join('\n'));
console.log(`\n${findings.length} findings`);
process.exitCode = findings.length ? 1 : 0;
