import { readdirSync, readFileSync } from 'node:fs';

const [locales, mode] = process.argv.slice(2);
const folder = `${locales}/en-US`;
const english = Object.fromEntries(
  readdirSync(folder)
    .filter((name) => {
      return name.endsWith('.json');
    })
    .sort()
    .map((name) => {
      return [
        name.slice(0, -5),
        JSON.parse(readFileSync(`${folder}/${name}`, 'utf8')),
      ];
    })
);

const url = process.env.KICL_I18N_URL;

if (!url) {
  throw new Error('KICL_I18N_URL is not set in .env');
}

const key = process.env.KICL_CLIENT_KEY;

if (!key) {
  throw new Error('KICL_CLIENT_KEY is not set in .env');
}

const address = new URL('/internal/english', url);

// Run a release later, since the revision still live asks for the old keys.
if (mode === 'prune') {
  address.searchParams.set('prune', 'true');
}

const response = await fetch(address, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'x-client-key': key,
  },
  body: JSON.stringify(english),
});

console.log(response.status, await response.text());
process.exitCode = response.ok ? 0 : 1;
