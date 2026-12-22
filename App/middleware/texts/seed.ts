import fs from 'fs';

import appRoot from 'app-root-path';

type Texts = Record<string, string>;

const FOLDER = 'App/locales/en-US';

/** A namespace's file as the API answers it: one entry a string, its key the path to it. */
const flatten = (group: object, prefix = ''): [string, string][] => {
  return Object.entries(group).flatMap(([key, value]) => {
    return typeof value === 'string'
      ? [[`${prefix}${key}`, value] as [string, string]]
      : flatten(value, `${prefix}${key}.`);
  });
};

/** This repo's English, which answers until the API has, and for a key the database lacks. */
const seed = () => {
  return new Map<string, Texts>(
    fs.readdirSync(appRoot.resolve(FOLDER)).map((file) => {
      const group: object = JSON.parse(
        fs.readFileSync(appRoot.resolve(`${FOLDER}/${file}`), 'utf8')
      );

      return [file.replace('.json', ''), Object.fromEntries(flatten(group))];
    })
  );
};

export { seed, type Texts };
