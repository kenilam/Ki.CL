# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

Yarn 4 (Berry) workspace repo. Top-level workspace is `App`, which itself is a nested Yarn workspace of `.client`, `.server`, `views`. Node >=24 required. Prefer the `make` targets (thin wrappers over the `yarn run` scripts):

```bash
make install            # yarn install
make run                # development: frees the dev port from .env, then vite --host --debug
make run.production     # clean build dir, build client, then vite preview
make build               # vite build --debug (client bundle only)
make server              # build:server bundles the Express server (App/.server), then serve runs the bundle with node
make test                # Node's test runner through tsx, every *.test.ts under App
make words            # this repo's English to Ki.CL-i18n at KICL_I18N_URL; words.prune a release later
make codegen             # run codegen (type generation)
make start               # yarn install + development (one-step bootstrap)
make gcp.analytics TYPE=click SINCE=7d   # analytics events from the production logs (pageview by default)
make resume.pdf          # the public resume PDF, printed from the site running locally and uploaded to the static bucket
make resume.pdf.private OUT=~/Desktop/resume   # every version, Letter and A4, with the phone number from .env
```

Other scripts not wrapped by `make`: `yarn lint:oxlint` (oxlint `--fix`), `yarn lint:stylelint` (`App/**/*.{css,scss} --fix`), `yarn lint:staged` (husky pre-commit, prettier+oxlint+stylelint via `lint-staged`). Single test file: `yarn tsx --tsconfig App/.server/tsconfig.json --test App/path/to/file.test.ts`.

## Architecture

### Two apps in one repo: Client (Vite/React) + Server (Express)

- **`App/.client`** - Vite config factory (`getConfig` in `App/.client/index.ts`), consumed by `App/vite.config.ts`. Produces the SPA build (`App/build`).
- **`App/.server`** - a small Express server (`App/.server/index.ts`) that serves the built `App/build` static output in production, with custom range-request handling for video and content-type sniffing for images. Not a dev server - `make run` uses Vite's own dev server directly.
  - The image bundles the server with esbuild (`yarn build:server`, into `App/.server/dist/index.js`) and starts it with `node` alone, as `yarn serve` and `make server` do locally. Started through yarn, it kept several yarn processes, cross-env and tsx's CLI running beside it. Packages stay outside the bundle, since `@resvg/resvg-js` is native. Server scripts and tests run from the repo root. The server opens its files by their path from the root, `appRoot.resolve('App/.server/page.html')`, because inside the bundle every module's `import.meta.url` is the bundle's own. The path goes through `app-root-path` rather than the working directory because Vite runs in `App` and loads the same middleware.
- **`App/env`** - the environment. `read` takes the names a process needs and stops it on any that are missing, and `expose` answers `/env` with the part the browser may know, which `App/env/client` loads. The dev server and the server both mount `expose`. See "Environment" below.

### Module Federation: the design system remote

Components, core styles, icons, widgets, the theme/responsive/resize hooks and the HTTP status pages live in the [Ki.CL-design-system](https://github.com/kenilam/Ki.CL-design-system) repo, served as the remote `design` (`design/components`, `design/core`, `design/hooks`, `design/icons`, `design/router`, `design/status`, `design/widgets`). It sits at `/design`, like every unit at the address `App/units.ts` gives it (see "Units with a service of their own"). It comes from the URL in `KICL_DESIGN_URL`: dev's deployment, or this machine while you work on it, where `make run` in that repo builds it on every change. Types come from `App/@mf-types/design`, pulled from the running remote. Routing comes from `design/router` (`Router`, `Route`, `MatchedRoute`, `useLocation`, …), never from `react-router-dom` directly. Libraries that every repo shares come from one place, the remote that owns them, never from the package itself: forms (`useForm`, `useFormContext`, `useFormState`, `useWatch`, `valibotResolver` and the form types) from `design/components`, `useTranslation` and `TFunction` from `design/hooks`, `IconType` from `design/icons`, and Apollo from `api/client`. Only `App/language`, which creates the i18next instance, imports `i18next` and `react-i18next` itself. A valibot schema still imports `valibot`. Icon sets are not exposed, since re-exporting a namespace ships every icon: import them from `react-icons` directly. Every icon on the site comes from Tabler Icons (`import * as Tb from 'react-icons/tb'`), so they look alike across repos. Changing a component, a token or a utility is a change in that repo, not here.

### Module Federation consumes Ki.CL-api's GraphQL client

This app does not talk to GraphQL directly - it consumes the **Ki.CL-api** repo's federated `Client` package as a Module Federation remote named `api` (see `App/.client/index.ts`'s `federation()` plugin config). `Provider`, the typed documents and types it generates (`Kicl_TaxonVisualDocument`, `TaxonVisualStatus`, etc.) and Apollo's hooks all come from `import ... from 'api/client'` / `'api'` at runtime - registered by `/api/client/mf-manifest.json`, which the proxy sends to the api's own `/client`, so everything the API serves shares the `/api` prefix (`App/units.ts`). Types for `api/*` come from `App/@mf-types/api` (declared in `tsconfig.json` `paths`, generated separately - not a Vite alias, since aliasing it would shadow the real federated runtime remote). There are no per-operation hooks: pass the document to Apollo's hook, `useQuery(Kicl_TaxonVisualDocument, { variables })`, and it infers the result and variable types. Import `useQuery`, `useMutation`, `useSubscription` and `skipToken` from `api/client`, not `@apollo/client`, so they run against the remote's client. React/react-dom/@apollo/client are shared singletons between host and remote - don't add a second copy of these as direct deps in a way that could desync versions.

`App/app.tsx` wraps `Contents` in `EnvProvider` (client-side env/config context). `App/contents.tsx` shows a `Spinner` until the env has loaded, then lazy-loads the api's `Provider` and the notification provider under one `Suspense`, around `LocalStorageProvider` → `View`.

### Startup

`App/index.html` paints the design system's spinner icon in plain HTML and CSS before any script runs, with `aria-busy` on `<app-root>`, and preloads `/env`. React's first render replaces both. The host uses Module Federation's `loaded-first` share strategy, so a remote loads when a page first uses it, not at startup. Before the app starts, the plugin preloads the remotes the entry reaches through static imports and nothing else. Every remote is registered by its `mf-manifest.json`, which lists each exposed module's files, so the runtime fetches a module's files all at once instead of finding them one import at a time. The plugin writes a preload into the page for each of those startup remotes' manifests, so they arrive with `/env`. A remote every page needs before it can render is imported statically, like `i18n` in `App/language`, so it loads beside the design system; one that a single page needs is an `import()` behind that page's `Suspense`. A static import outside that graph isn't preloaded, and its binding stays `undefined` until the remote arrives.

### Notifications

The bell is a remote of its own, `notification` from [Ki.CL-notifications](https://github.com/kenilam/Ki.CL-notifications). `App/contents.tsx` loads its `NotificationProvider` together with the api's `Provider`, under the same spinner, and wraps every page in it; the bell itself, `<Notification />`, is placed beside the `Outlet` (`App/views/shell/main/page/outlet`) and reads that provider. The bell brings its own queries, runs them through the host's Apollo client, and translates each notification with the namespace the sender names, so the host keeps no list of kinds of work or icons. A notice's path is relative to its sender, which doesn't know where the host placed it, so the host gives the provider `resolve` (`App/views/resolve.ts`), which puts that path under the sender's page from `NOTICES` in `App/views/routes.ts`; a sender with no page here shows unlinked. A view tells the visitor something about the page as it is now with `useNotificationContext().push`, and takes it back with `clear`; see Ki.CL-notifications' CLAUDE.md. It sits at `/notification`, like every unit. A view that starts work needs to do nothing for it: the bell reads the list again on navigation and when the page regains focus, and keeps a socket open only while something is still running.

### Units with a service of their own

An experiment that lives in its own repo, such as Color swatches from [Ki.CL-color-swatches](https://github.com/kenilam/Ki.CL-color-swatches), is a service and a remote the host doesn't build in, and Ki.CL decides where it sits. It has a route folder like any other view: `App/views/experiments/color-swatches` declares `color-swatches/*` and loads `ColorSwatches` from the remote's `./client` on first visit, so a unit that can't be loaded fails only its own page. Its `preview/` loads `Preview` from `./preview` for the experiments page and the home page, and draws nothing if it can't.

Every unit, this one included, is one entry in `App/units.ts`: its address on the site and its services, each with the `.env` variable holding its URL and the paths it answers at its own root, marked `ws` where they carry WebSockets. The remote is the service that answers `/client`, which is where its type files come from. Most units have one service; the arm has two, its own at `KICL_ARM_URL` and its runner at `KICL_ARM_RUNNER_URL`, which takes the floor's socket at `/link`.

The dev proxy (`App/.client/index.ts`), the server's proxy (`App/.server/proxy/targets.ts`), the remotes' entries and the type downloads all read that table. Each proxy strips the unit's address before forwarding and puts it back on a redirect. It forwards a `ws` path's WebSocket upgrades too. The server's go through `App/.server/proxy/upgrade.ts`, which hands every upgrade to every socket route, and each takes its own path. A remote's own config names where it loads the remotes it uses; `App/remotes.ts`, a runtime plugin the host loads before any remote, points every such registration at the table's address. Inside the host a remote always runs built, since Vite's dev server writes root-absolute imports.

The unit never knows that address: its service answers at its own root, its client reaches its files relative to its own code, and its back link is what the route's `handle.back` gives it, the way React Router builds breadcrumbs.

Each unit's URL, the api's (`KICL_API_URL`) and core's for `/assets/*` (`KICL_CORE_URL`) are in `.env`, and nothing in code stands in for a missing one (see "Environment"). Point them at dev's deployment and the site runs with no other repo checked out, or point one at this machine while you work on it. Dev's api wants a Turnstile pass for a new session, so `TURNSTILE_SITE_KEY` is then dev's site key.

To add a unit:

1. Add its route folder, with its `handle.back`.
2. Add its entry in `App/units.ts` and its type paths in `App/tsconfig.json`.
3. Add its variable to `.env.template`, to `.env` and to both Cloud Run services.
4. Add its card in `App/views/routes.ts`, with its namespace, and its notices' page in `NOTICES` there.

### Environment

A value that differs between machines or deployments, such as a URL, a port, a key or a bucket, lives in `.env`, or on Cloud Run in the service's own environment. Code never holds one and never falls back to one. `.env.template` and `gcp/.env.template` list the names and nothing else. Each process reads its names in one place: the Vite config (`App/.client/index.ts`) for `vite` and `vite preview`, and `App/.server/index.ts` for the server. Both use `read` from `App/env`, which stops the process at startup with `<NAME> is not set in .env` for each one missing, and pass the values to the code that uses them. A build reads none, since it serves nothing and the image is built where there is no `.env`.

- `PORT`: the port the dev server or the server listens on. Cloud Run sets it.
- `NODE_ENV`: `development` or `production`, sent to the browser at `/env`. Vite sets it from its mode and the image sets `production`, so `.env` can leave it empty.
- `TURNSTILE_SITE_KEY`: the site key of the session gate's Turnstile widget. It has to match the api the site talks to, so with dev's api it is dev's key.
- `KICL_ANALYTICS_SALT`: a secret mixed into each analytics visitor id. Every instance needs the same one, or one visitor counts as several.
- `KICL_API_URL`: the api's root. `/api` goes to its `/api`, the graph, and `/api/client` to its `/client`.
- `KICL_CLIENT_KEY`: the key every service checks first. Both proxies send it as `x-client-key` on everything they forward, and so does the server's own call to the api, so a browser never sees it. Each environment has its own; a `.env` holds the key of the environment its URLs point at. The deploy's `Words` step and `make words` send it to Ki.CL-i18n too; the step reads it from the secret named in the `_CLIENT_KEY_SECRET` substitution.
- `KICL_CORE_URL`: core's root, where `/assets/taxon-visual/*` and `/assets/static/*` go.
- `KICL_ARM_URL`, `KICL_ARM_RUNNER_URL`, `KICL_COLOR_SWATCHES_URL`, `KICL_DAYLIGHT_URL`, `KICL_DESIGN_URL`, `KICL_I18N_URL`, `KICL_MOONSHOT_URL`, `KICL_MUSIC_VISUALISER_URL` and `KICL_NOTIFICATION_URL`: each service's root, named by `env` in its unit's entry in `App/units.ts`. `KICL_I18N_URL` is also where `make words` sends this repo's English, and the deploy's `Words` step takes it from the `_I18N_URL` substitution.
- `KICL_GATE_PASSWORD`: optional. When it is set, as on dev, the server asks for it before it sends the shell. Empty, there is no gate, as in production.
- `KICL_RESUME_PHONE`: optional, and only on this machine. The phone number in the private resume PDFs (`make resume.pdf.private`). Empty, they carry none.
- `CHROME_PATH` and `CHROME_ARGS`: optional, for the resume export. The Chrome to print with when it isn't installed in the usual place, and extra flags for it, such as `--no-sandbox` in a container that runs as root.

`gcp/.env` holds what `gcp/env.sh`, `make resume.pdf` and the Kinetic Light samples' `upload.sh` read: `PROJECT` and `REGION`, the project the services run in and their region, and `STATIC_BUCKET`, the bucket behind `/assets/static`.

### Writing comes from the database, through i18next

UI copy is not written in components. It lives in `App/locales/en-US/<namespace>.json` and belongs to [Ki.CL-i18n](https://github.com/kenilam/Ki.CL-i18n), the service and remote that own every language on the site. The host's build sends those files to it before deploying (the `Words` step in `cloudbuild.yaml`, which runs `scripts/words.mjs`), one row for each string. `App/language` sets up i18next with the `i18n` remote's `backend`, which reads each namespace from that service. Components read it with `useTranslation()` from `design/hooks`.

- `common` holds what renders outside a route's own `Suspense`: the header, navigation, session gate and dialogs. It loads before the app mounts. A view names its own namespace, `useTranslation('resume')`, and suspends into its route's fallback. Never use a view namespace outside that route's `Suspense`.
- Dynamic copy goes through `t` too, with the values passed in: `t('review.left', { count })`, `t('sent_to', { email })`, `t('placeholder', { context: kind })`. Plurals are `_one`/`_other`/`_zero` keys and variants are `_<context>` keys. A line with bold text, code or a link in it is written as inline Markdown and rendered with `Markdown` from `design/components`: `<Text><Markdown>{t('summary')}</Markdown></Text>`. Inline code takes its look in braces after it, `` `IDLE`{confirm} `` or `` `/play`{secondary} ``, and a link whose target is computed is templated, `[v1]({{v1}})`. A value that comes from anywhere else (an email, a name, a number the code holds, a path) is always templated into the string. Never build a sentence by joining strings or JSX fragments, and never write a plural with a ternary.
- A route's namespace follows the same rules as `common` for its headings and buttons: flat keys, grouped by context. In `resume`, `title_summary` with `t('title', { context: 'summary' })` and `action_download` with `t('action', { context: 'download' })`. Only content with a structure of its own is nested, like the resume's lines (`experience.apple.points.lead`). A variant is a context there too, never a path: the manager resume's wording of that line is `experience.apple.points.lead_manager`, and a line with no variant is read by every version. No `copy.` prefix, and the route's name is not repeated in the key.
- A name used on more than one route (an employer, a product) is not written in each route's namespace. It goes in `common` as one key per context, `organisation_apple`, read with `t('organisation', { context: 'apple' })`.
- Write a phrase once. A page that needs words another namespace already has reads them from there (`common('resume')`), and a string that carries another refers to it: `Code is at $t(links.github).` Two strings that only read alike but say different things stay separate.
- `common` is flat: every key is a short name for the phrase, at the top level, with no groups. Phrases of one kind share a base and are read by context: `action_print` with `t('action', { context: 'print' })`, `session_failed` with `t('session', { context: 'failed' })`, `sign_out_confirm`, `organisation_apple`. A word on its own is a plain key: `resume`, `account`. The key says what the words are, not where they are used.
- Keys are lower case with underscores, never camel case: `send_message`, `react_native`. A key must not end in `_one`, `_other`, `_zero`, `_two`, `_few` or `_many` unless it is a plural form, because i18next reads those endings as plurals.
- Keys are typed from the JSON files in `App/types/i18next.d.ts`. Add a new namespace there.
- After adding or changing a key, run `make words` before you look at the page, since the site shows the key itself until the database has it. It sends `App/locales` to Ki.CL-i18n at `KICL_I18N_URL` in `.env`, which writes it and translates what's new. A deploy sends the English the same way. Dev translates it, and production copies dev's translations, so a release reaches dev first.
- `make words` never removes a key. Remove dead keys with `make words.prune` one release later. A string whose placeholders change gets a new key.
- `common.json` is also bundled, and used only when the API cannot be reached.
- Only English is written in files. Ki.CL-i18n translates the other languages into the database. A language goes live the first time every string is translated, and stays live: a string a deploy adds is answered in English until it's translated, while the rest of the page stays in the visitor's language. A language that isn't live yet is skipped for the visitor's next accepted one, then `en-US`, so i18next has no `fallbackLng`.
- The language travels in the `Accept-Language` header and never in a query's variables. On start, `App/language` sends the remembered choice or `navigator.language` first and takes the language the API answered in, from `Content-Language`; `common.json` is its fallback when the API can't answer. The header's switcher is the remote's `LanguageSelect`, placed by `App/views/context/language`. It reads `i18nAcceptLanguagesUpdated` through the host's Apollo client: live languages can be picked, and the others are disabled with a note, or busy while they are translated. Picking one remembers it in `localStorage`. After each namespace loads, the remote's backend switches to the language in `Content-Language` if the API answered in another one, so the switcher always shows the page's language. `<html lang>` and `dir` follow i18next's language, and the API client sends `<html lang>` first, then `navigator.languages`, as `Accept-Language`.
- What the server writes itself is in the `server` namespace: the shell's site name and description in `App/index.html`, the web manifest's name, the gate's page and the plain error bodies. Those files ask for a string by `{{key}}`, and `App/middleware/texts` fills it in on each request (Vite does the same while developing). A build keeps the braces.
- An experiment's name and its one-line description are `experiment` and `description` in the experiment's own namespace, never in `common`, whether it lives here or in a repo of its own. Every list, card and link preview reads them there, `useTranslation(experiment.namespace)`, and text that names an experiment nests them, `$t(tree-of-life:experiment)`, loading that namespace beside its own. For a unit, those two keys are part of its public contract, declared in `App/types/i18next.d.ts`.
- Names are writing too: the site owner's name and email, the profile addresses (`url_github`), an experiment's name, a track's title. None is a constant in a component.

### Path aliases

`@/*` → `App/*`, `api`/`api/*` → federated remote (types only, see above), `^/*` → repo root. Same-folder `./` is fine. Rewrite reachable `../` climbs to `@/...` when editing a file (`.cursor/rules/ts-path-aliases.mdc`). `App/.server`, the tests and `views/resume/export/cli.ts` use `@/` too, since esbuild and tsx are given `App/.server/tsconfig.json`, which extends the App config. The exception is `App/.client`, the Vite config, which loads before any alias exists (`get-alias.ts` imports `../../tsconfig.json`). The remotes import themselves by their federation names (see the root `CLAUDE.md`).

### Design system discipline (enforced by Cursor rules, apply the same bar here)

- **Semantic markup first, to W3C standards**: pick the element that means the thing (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`, `figure`, `button` for actions, `a` for navigation, headings in order, lists for lists, `details`/`dialog` for disclosure and dialogs). Pass it through the `is` prop of `design/components` where they take one. Reach for ARIA only when no element fits. Markup must validate.
- **HTML and CSS before JS, always**: an element the browser already has (`details`, `dialog`, `popover`, a `fieldset` with its `legend`, a form control) and a selector that reads its state come first; a `div` that only carries classes and a React state that mirrors what the DOM already knows are both wrong. JS is the last resort, for what no element or selector can do.
- **CSS over JS**: if CSS can do it (state via `:hover`/`:focus-visible`/`:has()`/`[open]`, scroll-driven and view-timeline animation, anchor positioning, container queries, `prefers-*` media), do it in CSS. Use JS only for what CSS cannot express.
- **Browser support**: a feature that not every current engine ships goes behind `@supports` in CSS (or a feature check in JS), with a fallback that gives the same result without it. Examples are `calc-size()`, `appearance: base-select`, `field-sizing`, and `position-area` with `anchor()`. The fallback has to work in Safari, not only degrade. Playwright's WebKit is newer than the Safari people use, so check the real Safari (through `safaridriver`) before calling a fix done. The popover's width in `design/components/popover/content/styles.scss` is the pattern: `calc-size()` where it's supported, `max-content` with the same cap elsewhere.
- **No custom CSS unless nothing else can do it**: before writing any SCSS, look in `design/components` (`popover`, `animation`, `dialog`, `card`, …) and the design system's `core/styles` for the behaviour. Build from component props (`variant`, `size`, `is`), `Layout`/`List` props and `kicl-*` utilities. View `styles.scss` must not restyle, animate, position or reset what a component or utility already does. If something is truly missing, add it to the shared component or as a utility in the design system's `core/styles` (and move any existing copy there); never patch it in a view. If view CSS is unavoidable, say why in the PR.
- **No extra wrappers**: put classes on the element that already exists. Do not add a `div`, `span` or extra `Layout` just to carry classes, spacing or positioning. An icon takes `kicl-position-absolute` and inset classes itself, a component's root takes the page-width classes, a section takes its own padding instead of a gap `Layout` around siblings. Keep a wrapper only when it does a job nothing else can (a clipping box, a shared coordinate space, a semantic element).
- **Rethink before layering**: when changing code that already exists, find the one place that should own the behaviour and change that. A flag that swaps two class sets, a sibling component that patches an earlier choice, or the same value derived in two views means the shared source is wrong: fix the component prop, the frame token or the utility instead. Prefer deleting code to adding it.
- **Components over raw DOM**: use the shared `design/components` (`Text`, `Heading`, `Button`, `Badge`, `Card`+subparts, `List`/`ListItem`, `Layout` for grid/flex, `Image`, `Skeleton`, `Status`, `Spinner`, `Form*`, `Input*`, `Textarea`, `Checkbox`, `RadioGroup*`, `Select*`, `DatePicker`, `Switch`, `Details`+`Summary`) instead of hand-rolled markup. `Layout` owns stacking/gaps/alignment - view SCSS should not hand-roll `display: grid|flex` + `gap`/align/justify.
- **Utility classes over SCSS** for color/fill/type/position: `kicl-color-*`, `kicl-position-*` (never `position:` in SCSS), `kicl-inline-size-*`, `kicl-font-size*`, `kicl-font-*`/`kicl-line-height-*`/`kicl-text-align-*`/`kicl-text-transform-*` (capitalize | lowercase | uppercase | none).
- **Widths come from the 12-column scale** (the design system's `core/styles/columns.scss`): pages use 12 columns (80rem) through `kicl-max-inline-size-columns-12` or `var(--kicl-columns-12)`, and narrower blocks use a smaller span (`Card size={1…12}`, or `Layout columns` with `span` on its children). No hand-picked `rem`/`ch` widths.
- **Design tokens over magic numbers**: `var(--kicl-gutter-*)`, `var(--kicl-size-*)` for padding/margin/inset/border-radius/border-width - never invented `calc(var(--kicl-*) * n)` scales. Component SCSS defines its own `--kicl--components--{name}--*` vars on `:root`, overridden per modifier.
- When touching UI that violates these, migrate it in the same change rather than leaving it inconsistent with neighboring code.

### Federated remote types housekeeping

`App/@mf-types/api` is generated (Module Federation `dts.consumeTypes`) - don't hand-edit it. If the GraphQL schema changes, regenerate the client in Ki.CL-api (`make schema`, then `yarn codegen`), not here.

## Structure

Views are folders of small parts, not one long file. The aim is a modular architecture, the same idea as the federated remotes and the API's modules at a smaller scale. A part owns its data access and its words, other code reaches it only through its folder's `index`, and it can move to another layout, or out into a remote, without changing what's around it. Follow `App/views/experiments/tree-of-life/home`, `App/views/experiments/home` and `Client/src/client/group/type/track/article/chrome/controls` in [Ki.CL-music-visualiser](https://github.com/kenilam/Ki.CL-music-visualiser).

Folders and files:

- Folders follow the routes. A route folder is named after its segment, and its `index.tsx` exports the route as a constant (`const About = (<Route path={PATH}>…</Route>)`) that its parent composes with `{About}`. Its index page lives in `home/`, even on a route with no other child: `home/index.tsx` is the index route and `home/contents.tsx` the page, loaded with `React.lazy` inside `Suspense`. A route that frames its children keeps that frame in its own `contents.tsx`, around an `Outlet`. `constants.ts` holds paths, the class root and copy that is shared. Follow `App/views/blog`.
- A route parameter is named after the field it is matched against: `:id` for a record's `id`, `:nodeId` for the API's `nodeId`, `:slug` for a version's `slug`.
- Every route level ends with `<Route path='*' element={<Navigate replace to='..' />} />`, so an unknown path goes to its parent, which decides what happens next; the root shows the 404. A redirect never goes further up, never names an absolute path and is never mounted above to catch an old address, so there are no `*Redirect` routes. An index that only picks a default child, like the music visualiser's group in its own repo, stays inline.
- Every visual section is its own folder with `index.tsx` and `styles.scss`: `home/stage`, `home/stage/screen`, `home/more`. Nest a folder inside the part that owns it.
- Keep every file short: composition at the top, one component per file, under about 80 lines. If a file grows past that, split it into parts or move its logic into a `use-*.ts` hook beside it.
- File and folder names are lowercase with dashes (`hyper-link/use-url-status.tsx`, `styles.scss`). Component names inside stay PascalCase.
- Named exports only, no `export default`. `React.lazy` maps the name with `async`/`await`: `lazy(async () => { const { Contents } = await import('./contents'); return { default: Contents }; })`. Tool configs that must default-export (`vite.config.ts`) are the exception.
- No cross imports. A file imports only these: its own descendants, a file directly in one of its ancestor folders (`constants.ts`, `routes.ts`, `previews.ts`), and an ancestor's `context` entry. It never imports from a sibling's folder, not even the sibling's `index`. A part used by one component lives inside it. A part, hook, constant or type that siblings share moves into their closest common parent's `context/` and is read from that entry. Check before a change is done that nothing imports from a sibling. Each experiment's preview, for the experiments page and the home page, is gathered in `App/views/previews.ts`.
- `App/views/constants.ts` holds what several views share and imports nothing. `App/views/routes.ts` composes the views' own path constants into the site's pages, top routes, experiments, workshop topics and notification links; only components and `App/middleware/crawl` import it, so nothing cycles back.
- What several views share sits in the root's `App/views/context`. That is `ViewsProvider` (the account and the password change, mounted around the shell), `StageProvider` for the pages drawn over the stage, and the parts several views place (`Footer`, `Menu`, `Top`, `Stage`, the mark, `Language`, `SignOut`). A view's own part that every page needs, like the resume's `ResumeEntry` dialog, is placed by the root's `contents.tsx` through the view's `index`, so the shell never names another view.
- `App/views/package.json` declares that only stylesheets have side effects. That lets the build drop what a `context` entry re-exports when a chunk doesn't use it. Without it, the shell's import of the root entry pulled the stage, the mark and three.js into the first load. So a module's top level holds only imports and declarations, never a call that has to run on import.
- `robots.txt`, `sitemap.xml` and `llms.txt` are built on each request by `App/middleware/crawl`, from `routes.ts` and the English locale files, in development and on the server. Each experiment's name and description come through the API instead, the way `App/middleware/texts` reads the `server` namespace, since a unit's words aren't in this repo; an answer that read a unit's words the server doesn't hold yet waits up to three seconds for them (`written` in `App/middleware/texts`), and when they still aren't there it is 503 with `Retry-After` (`keep` in `crawl/index.ts`), so a crawler comes back and files nothing. The shell is still the body of that 503, since a browser draws the page from it whatever the status; a twin, `llms.txt` and a card go out empty. A new top route, experiment or workshop topic is listed without any change there. A page outside those lists (like `/resume`) or a new private page is added to `crawl/pages.ts`, and a new section of `llms.txt` to `crawl/llms.ts`.
- Link previews come from the same place. The shell's `{{page.*}}` tags (description, Open Graph, `twitter:card`) are filled from the page's entry in `crawl/previews`, and its card is drawn on request at `/og/<path>.png` (`/og.png` for home) with satori and resvg. Experiments, workshop topics and posts get an entry without any change. A new top page needs its own entry in `previews/written.ts`, or it shares the home page's. A path inside a page (`/experiments/kinetic-light/<id>`) takes that page's words and card, with its own URL.
- The same entry gives the page its `<title>`, its `rel=canonical` and its JSON-LD (`crawl/data`): the site and its author on the home page, the author's profile on About, an article with its `published` date on a post and its `modified` date beside it (a day written by hand in `POSTS` with a change a reader would notice; until a post has one, the published day stands in, and the sitemap's `lastmod` follows the same rule), and breadcrumbs below home. `crawl/status.ts` answers a path as the client routes it: 404 for a path under no page, a redirect to the parent under a page whose children are all listed (`CLOSED` in `crawl/pages.ts`), and the shell for everything else. A new top page that isn't indexed goes in `UNLISTED` there, or it answers 404.
- The tab's title has one shape, `document_title_page` in `common`, and two writers. `crawl/head.ts` fills it when it writes the shell, and `DocumentTitle` from `App/views/context` fills it in the browser: `<DocumentTitle>{t('blog')}</DocumentTitle>` beside the page's main heading, with the same words the heading reads. It sets `document.title` and never clears it, so the last page's title stays until the next page writes its own; a rendered `<title>` would leave with its page and bring back the title the server sent. The home page is the one page whose title isn't its heading (`title_document` in `home`). A unit can't write the title, so the host's route folder does, in a `title/` part that reads the unit's `experiment`. An unknown address shows `NotFound` from the same entry, which is the design system's `Status404` with its title, and a route's `errorElement` is `ErrorPage`, its `ErrorElement` with one title for every error. `make structure` fails when a file renders an `h1` without `DocumentTitle`, outside a `dialog/` folder; it runs before each commit and in CI.
- The shell also carries the page's words, for a reader that runs no script or can't pass the session check. `crawl/content` writes them as plain HTML beside `<app-root>`, so React's first render leaves them, and `App/session` removes them once the session is live. A visitor sees the spinner, not the words: a rule in `App/index.html` keeps them hidden for three seconds, so they show only where the page never draws, after a failed check or when the site's code never arrives, and a `<noscript>` style shows them at once. They are styled by a few rules in `App/index.html`, in the language of the visitor's `Accept-Language` (the response says `Vary: Accept-Language`). The first request with a header the server hasn't seen waits up to three seconds for the API to answer in that language (`written` in `App/middleware/texts`), and is written in English when it doesn't. `crawl/head.ts` writes that language and its direction as `lang` and `dir` on `<html>`, the language being the first one the API names in `Content-Language`, and i18next sets the same two once it runs. The same words are the page's Markdown twin, `/about.md` and `/index.md` for home, which `/llms.txt` links. A page's words are its title and description, the pages it lists, and its outline: `outline.ts` beside the page names its content keys in reading order, typed against its namespace, and `App/views/outlines.ts` gathers them by address. Change the outline when a page's content changes, since nothing but the key types checks it. An experiment adds `summary` in its own namespace, written for a reader who can't run the page. `App/middleware/texts` holds the words per language, seeded from this repo's English.

Breaking a component into parts. Length is not the test, a short component splits too:

- One part per control or slot. The player's controls are `pause/`, `next/`, `progress/`, `volume/`, `share/` and `clip/`, and the parent only places them. A part that always sits in a list renders its own `ListItem`; a part that each layout places differently renders only its content, and the layout wraps it.
- A provider never has markup written inside it. It builds the value and renders it around `children`, and the component that uses it only composes: Kinetic Light's `Scene` is `<SceneProvider><Contents /></SceneProvider>`. A provider that can't build its value without its owner's data shows what the route would instead. The resume's `ResumeHomeProvider` renders the 404 for an unknown version, and the music visualiser's `TrackProvider` sends an unknown track back to its type.
- One context per owner, in a `context/` folder beside the part that owns it. Each concern is a slice, `context/<slice>-context/index.ts`, which exports `use<Slice>Context`, the hook that builds it. `context/index.tsx` does four things:
  - types the value from the slices: `type ContextValue = ReturnType<typeof useAudioContext> & ReturnType<typeof useStageContext>`;
  - names the context object `Context`;
  - exports `<Owner>Provider`, which spreads the slices into one value;
  - exports `use<Owner>Context`, which throws without the provider.

  Follow `App/views/experiments/image-agent/thread/home/context`.

- A slice that needs another slice's value takes it as one argument typed from that slice, `Pick<ReturnType<typeof useBusyContext>, 'busy'>`, and the entry re-exports the slice's type for it. Two slices never return the same name, because one would overwrite the other in the value.
- The provider sits at the closest component above every part that reads it, no higher. A context inside another extends it: its provider reads the parent's hook and spreads it into its own value, and parts read the nearest context. Kinetic Light's `SongProvider` extends `KineticLightProvider`, and the song's `PlayerProvider` extends `SongProvider`.
- A part drawn in several places with different data, like the daylight orb or the image agent's composer, takes its values as props on its `<Part>Provider`. Each place feeds it from its own context: the globe's `GlobeProvider` renders `OrbProvider` with the globe's values.
- A `context/` entry also exports what its folder's children share: components (`Backdrop`, `Scene`), pure modules and constants (`LENGTH`, `PIECE`) and types. A folder whose children share parts but no state gets a `context/` that only exports, like the Spatial CSS post's `stage/scene/context` with `Desk` and `Lamp`. A part inside a `context/` folder that needs another part there reads it from the entry too.
- A layout that differs by screen is a version, not breakpoint CSS. A folder named after the breakpoint where the layout breaks and `default/` compose the same parts, picked with that breakpoint's `useResponsive()` flag (`narrowest/` with `isNarrowest` for the player's controls, `narrow/` with `isNarrow` for the navigation) from a `VERSIONS` map of `React.lazy` imports behind `Suspense` with `<Spinner position='inline' />`, like `App/views/shell/context/navigation/index.tsx`. The parts both versions place sit in the parent's `context/` entry, like the about intro's `intro/context` with `Lead`, `Links`, `Name` and `Title`.
- No wrapper components for shared markup. Each section writes its own markup from `design/components`; what they share goes in tokens (`styles.scss` custom properties) and `constants.ts`, not in a component with props.

Lists. Every list rendered with `.map` splits into a plural part that maps and a singular part for one item, whatever the list comes from: a query, a hook, a context, state, a prop, a constants array of Three.js meshes, or translation contexts in an article. The image agent's `home/page/hero/past/` places `threads/`, which maps the matches to `threads/thread/`; an article's steps are `steps/` → `steps/step/`.

- The item takes only the field that identifies it, the same one used as its `key` (`id`, or `to`, a slug or the value itself when that's what identifies it, as in `<Board z={z} key={z} />`), and finds its entry in the same owner. Never an `index`: a position points at a different item once the list is filtered, reordered or refetched.
- The item reads with the default cache-first policy, so mounting an item never fetches. The section that owns the list does the fetch.
- Per-item work belongs in the item: a hook that maps a list into per-item values keeps only the list, and per-item state (open, editing) lives in the item.
- A `.map` that only builds data stays as it is.
- Some design-system components read their children, so those children stay as the component expects, even inside a list. `Button` gives a button the icon-only look unless a child is text. `Segmented` finds the chosen item's label through each `SegmentedItem`'s `value` and children. `Select` adds its own trigger unless a direct child is a `SelectTrigger`. `FormItem` looks for `FormDescription`, and `SelectGroup` for `SelectLabel`. So a list maps straight to `<SegmentedItem key={v} value={v}>{t('kind', { context: v })}</SegmentedItem>`, with the text written in it, and a custom trigger is `<SelectTrigger><Face /></SelectTrigger>`, with the part inside. Wrapping these in a part broke the docs pickers and the header's language select in the 2026-11-11 release.

Data, without prop drilling. A part reads what it needs from its owner and builds its own value:

- The owners, in order: the route (`useParams`, `useMatch`), the Apollo cache (`useQuery` on a document a parent already fetched reads the cache, it doesn't refetch), i18next (`useTranslation` in the part that shows the words, never a `t` or a string passed down), and as a last resort a context that the route or the owning component provides.
- A part takes no props except its identifying field and `children`. A parent never assembles a value for a child, never passes a callback down only so a child can change the parent's state, and never spreads props or a hook's result into a child.
- A component doesn't open with a run of hook calls, context reads or `useState`s. Each value moves into the part that uses it, and what the component itself still needs goes into one `use-*.ts` beside it.
- A `useState` lives in the part that reads and sets it. State two parts share goes to its owner: the URL, then the Apollo cache, then a context. State that bundles separate concerns splits, and a `useState` that copies what an owner or the DOM already knows is deleted.

Class names and styles:

- More than one class is always `classNames('a', 'b')`, never a space-separated string or a template literal. One class is a plain string. A class that depends on state is `classNames({ 'is-revolving': recording })`.
- Each part styles only its own elements, under its own class root (`kicl--views--…__part`), reading shared tokens from the root folder's `styles.scss`.

## Code

How code is written in every Ki.CL repo: the host, the remotes, the services and the api. Ki.CL-arm's Rust bridge follows Rust's own conventions instead.

Imports and names:

- Import our own function modules as a namespace, and name their exports by what they do inside it: `import * as invoker from './invoker.js'`, then `invoker.authorization()`, never `import { invokerAuthorization }`. The module already says what a function belongs to. A local that would clash with the namespace gets a plain name of its own (`const runtime = gateway.create()`). Components and hooks keep named imports, and third-party packages keep their own exports.
- A name that mirrors a web standard uses the standard's spelling: the `accept-language` field, BCP 47 tags, `locales/en-US`. camelCase appears only where a hyphen can't be written, such as a TS identifier or a GraphQL field.
- Single quotes in TS, JS, JSX and JSDoc. A string that needs nested quotes is a template literal, not an escape.

Types and values:

- Types come from their source: a record's fields from its generated type (`Pick<ColorSwatchFieldsFragment, 'id'>`), an element's props from `React.ComponentProps<'nav'>`, a component's from `Pick<ListProps, 'is'>`, an argument from `Parameters<typeof fn>[0]`. No inline shape where a type can be inferred, and no alias that renames one that exists.
- A function takes one object typed from where its values come from, and returns the type of where its result goes: `toPath({ id })` returns `LinkProps['to']`, and callers pass the record itself, `toPath(colorSwatch)`.
- Values that belong together are one object. The unique index's fields are `ROW = { ownerGUID: 1, source: 1 }` in Ki.CL-notifications, and a component's namespaces are `const translations = { common: useTranslation(), kineticLight: useTranslation('kinetic-light') }`, never `const { t: common } = useTranslation()`.
- A structure is typed from its source and read where it's used (`new Map<ServiceRecord['mount'], ServiceRecord['url']>()`, then `mounts.get(mount)`), with no helper that only wraps it.
- Static data is a literal read where it's used. No derived lookup maps, builder helpers or layers around data the caller can read directly.

Control flow:

- Return early. No `if / else if / else` chains.
- `condition ? value : null`, never `condition && value`.
- When one value picks one of several things of the same shape, write a static map and read it once, `{CONTENTS[tab]}`, keyed by a union so TypeScript checks every entry. Handlers picked by a union's tag are a map too, when each branch is one call with the same arguments. So are the components or `React.lazy` versions a `switch` or an `if` chain would return, each drawn from its own member's fields. To type a handler map, derive the union from the map's parameters and call through a named mapped type over a generic key, with `Props<K>` typing the member as `Changes[K] & { type: K }`:

  ```ts
  type Handlers = { [K in keyof Changes]: (props: Props<K>) => ReturnType<(typeof TYPES)[K]> };
  ```

  That ties each handler to its own member, where TypeScript would otherwise reduce the call to `never` ([TypeScript#47109](https://github.com/microsoft/TypeScript/pull/47109)). Each handler's own return type carries through, so the call needs no annotation. Keep `if` or `switch` when the branches do different work, or when the key is untrusted input, since a plain object also answers `constructor`.
- When the same call would sit in more than one branch, build its argument first and call it once.
- Every function has a block body with an explicit `return`, and every `if` has braces, so a breakpoint or a log fits without a rewrite.

Files, comments and dead code:

- Every file, not only views, stays under about 80 lines and holds one concern.
- No comment unless it gives a reason the code can't show: a browser quirk, a platform limit, why the obvious alternative fails. Never what the code does, a label over a group of imports, or JSDoc that repeats the signature. When a change makes a comment wrong, delete it rather than rewrite it.
- No dead code: no unused export, no option kept for a caller that's gone, no commented-out code.

Changing code:

- Fix the design, not the line. When one place breaks a rule, find every place that does and convert the whole module, with no half-converted signatures and nothing kept only because it was already there. Before calling a change done, reread each module it touches against these rules.

## Writing

Everything written here is read by people: UI copy, comments, commit messages, README text. Write it the way a good colleague would, not the way a model tends to.

- Say the thing. One plain sentence beats a crafted one. Cut adjectives, metaphors and flourishes ("a breath of the accent", "the words stand above every plate").
- No rhythm tricks: no triplets for effect, no "not X but Y", no sentence that ends on a reveal, no colon-then-punchline.
- No narrating what the reader can see. A comment says why, in one or two lines; the code says what.
- UI copy is short and concrete. "See the experience", "Bookmark this page", "More to come". Never explain a feature inside the UI.
- Link what the copy names, so a reader can open it. A page on this site gets its path, `[$t(common:experiment_kinetic_light)](/experiments/kinetic-light)`, never the domain. A source, a spec, a tool, a file format or a CSS or HTML feature with a page of its own gets that page: the spec, the project's site, MDN for web features. Link the first mention in an article, not every one, and open each address before adding it. This applies to every article, docs page and paragraph rendered with `Markdown`, new or edited. Headings, titles and buttons stay plain text.
- Commit messages: first line what changed, body why, in normal sentences. No manifesto.
- README: facts, decisions, how to run it. Skip the story of how it was built unless it explains a decision.
- If a sentence would sound odd said out loud to a teammate, rewrite it.
- The About page is the one exception. Its chapters are written as a story about the author, so a title can name a theme ("An education in making") and a metaphor from the author's own history can stay ("code could be another kind of canvas"). The facts in it stay concrete: the employer, the place, the thing built, the number.
