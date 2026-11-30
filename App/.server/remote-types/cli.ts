import { execFileSync } from 'node:child_process';
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import * as env from '@/env';
import { UNITS } from '@/units';

const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../../..'
);

process.loadEnvFile(path.join(root, '.env'));

const values = env.read([
  'KICL_CLIENT_KEY',
  ...Object.values(UNITS).map((unit) => {
    return unit.env;
  }),
]);
const headers = { 'x-client-key': values.KICL_CLIENT_KEY };

const download = async (name: keyof typeof UNITS) => {
  const unit = UNITS[name];
  const base = `${values[unit.env]}/client/${unit.types}`;
  const [zip, api] = await Promise.all(
    [`${base}.zip`, `${base}.d.ts`].map((url) => {
      return fetch(url, { headers });
    })
  );

  if (!zip.ok) {
    console.warn(`Types for ${name}: ${zip.status} from ${base}.zip`);
    process.exitCode = 1;

    return;
  }

  const archive = path.join(tmpdir(), `kicl-${name}-types.zip`);
  const target = path.join(root, 'App/@mf-types', name);

  writeFileSync(archive, Buffer.from(await zip.arrayBuffer()));
  rmSync(target, { force: true, recursive: true });
  mkdirSync(target, { recursive: true });
  execFileSync('unzip', ['-q', '-o', archive, '-d', target]);

  if (api.ok) {
    writeFileSync(
      path.join(target, 'apis.d.ts'),
      (await api.text()).replaceAll('REMOTE_ALIAS_IDENTIFIER', name)
    );
  }

  console.log(`Types for ${name} from ${base}.zip`);
};

await Promise.all((Object.keys(UNITS) as (keyof typeof UNITS)[]).map(download));
