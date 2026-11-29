---
name: cloud-session
description: Run, verify and screenshot the Ki.CL frontend inside a Claude Code on the web container - what the SessionStart hook already did, how to start Vite, how to borrow the units from the dev deployment, and how to take a WebGL screenshot with the preinstalled Chromium. Use when asked to run the app, check a change in the browser, or when `make run` fails in a cloud session.
---

# Ki.CL in a cloud session

The SessionStart hook (`.claude/hooks/session-start.sh`) has already run when a
web session opens. It installed Node 24, enabled Yarn 4 through the npm
registry, ran `yarn install`, built `mkcert` from source with Go, added
`localhost.kicl.com` to `/etc/hosts`, and wrote a `.env` with
`NODE_ENV=development` and `PORT=3001`. If any of that looks missing, run
the hook by hand:

```bash
CLAUDE_CODE_REMOTE=true ./.claude/hooks/session-start.sh
```

## Start the site

```bash
make run          # vite --host --debug, https://localhost.kicl.com:3001
```

Curl it with the proxy bypassed, and accept the mkcert certificate:

```bash
curl -sk --noproxy '*' https://localhost.kicl.com:3001/ | head
```

## Units come from the dev deployment

Only this repo is checked out here, so the gateway, the design system and the
other units can't run beside the host, and without them the Module Federation
runtime can't load and the page stays blank. Borrow them from the dev
deployment instead: every unit without a URL of its own in `.env` then comes
from there, at the same address, and the deployment's gate takes the client
token in place of its password.

```bash
printf 'KICL_HOST_URL=https://dev.ki-cl.com\nKICL_CLIENT_TOKEN=%s\n' "<token>" >> .env
make run
```

Ask for a token; it's minted with `make client-token` on a machine that holds
the private key. If the egress proxy blocks `dev.ki-cl.com`, the page stays
blank: say so rather than serving a stand-in.

## Screenshots

Playwright is installed globally and Chromium lives at
`/opt/pw-browsers/chromium`. Never run `playwright install`. Bypass the
egress proxy for the dev host, and for anything WebGL (the Home background
is a shader) use SwiftShader:

```js
import { chromium } from 'playwright';

const browser = await chromium.launch({
  executablePath: '/opt/pw-browsers/chromium',
  args: [
    '--ignore-certificate-errors',
    '--use-gl=angle',
    '--use-angle=swiftshader',
    '--enable-unsafe-swiftshader',
  ],
  proxy: {
    server: process.env.HTTPS_PROXY,
    bypass: 'localhost.kicl.com,localhost,127.0.0.1',
  },
});
const page = await browser.newPage({ ignoreHTTPSErrors: true });
await page.goto('https://localhost.kicl.com:3001/', {
  waitUntil: 'networkidle',
});
await page.waitForTimeout(8000); // entrance animations; earlier is a blank page
await page.screenshot({ path: 'home.png', fullPage: true });
await browser.close();
```

Playwright is under the container's Node 22 tree, and ESM ignores
`NODE_PATH`, so import it by path from a script run with Node 24:
`import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs'`.

Expect two 503s on `/api`: they are the stand-in answering for the backend.

## Egress

Only hosts on the environment's network policy are reachable, and the
policy is read at container start: a host added mid-session needs a fresh
session. GitHub releases are blocked (hence mkcert from source); the npm
registry, nodejs.org and the Go module proxy are open.

## Checks

There is no test suite. What a contributor runs before pushing:

```bash
yarn lint:oxlint                       # oxlint --fix over the repo
yarn lint:stylelint                    # App/**/*.{css,scss}
npx oxlint App/path/to/File.tsx        # one file
```
