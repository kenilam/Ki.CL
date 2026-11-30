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

const METADATA =
  'http://metadata.google.internal/computeMetadata/v1/instance/service-accounts/default/';
const FLAVOR = { 'Metadata-Flavor': 'Google' };

async function deployed() {
  const token = await (
    await fetch(`${METADATA}token`, { headers: FLAVOR })
  ).json();
  const record = await (
    await fetch(
      `https://storage.googleapis.com/storage/v1/b/${process.env.BUCKET}/o/services%2Fi18n.json?alt=media`,
      {
        headers: { Authorization: `Bearer ${token.access_token}` },
      }
    )
  ).json();
  // The metadata server only gives ID tokens to a dedicated build account, so the default one mints its own.
  const email = await (
    await fetch(`${METADATA}email`, { headers: FLAVOR })
  ).text();
  const { token: identity } = await (
    await fetch(
      `https://iamcredentials.googleapis.com/v1/projects/-/serviceAccounts/${email}:generateIdToken`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token.access_token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ audience: 'ki-cl-subgraphs' }),
      }
    )
  ).json();

  return {
    url: record.url,
    headers: { 'X-Serverless-Authorization': `Bearer ${identity}` },
  };
}

async function service() {
  if (process.env.I18N_URL) {
    return { url: process.env.I18N_URL, headers: {} };
  }

  if (!process.env.BUCKET) {
    throw new Error('I18N_URL is not set in .env');
  }

  return deployed();
}

const { url, headers } = await service();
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
    ...headers,
    'Content-Type': 'application/json',
    'x-client-key': key,
  },
  body: JSON.stringify(english),
});

console.log(response.status, await response.text());
process.exitCode = response.ok ? 0 : 1;
