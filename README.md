# Setup

## Preparation
Yarn 4 comes through [corepack](https://nodejs.org/api/corepack.html), which Node 24 includes. Turn it on once:
```BASH
corepack enable
```

Install Dependencies
```BASH
make install
```

## To run the app, simply do:
```BASH
make start
```

## To run the app in development mode:
```BASH
make run
```

## To run the app in production mode:
```BASH
make run.production
```

## To run test
```BASH
make test
```

## Hosting
The site's service only accepts traffic from the load balancer. The load balancer has a serverless NEG, Google-managed certificates through DNS authorization, a `www` → apex redirect and an HTTP → HTTPS redirect. DNS is managed by hand. Keep the `_acme-challenge` CNAMEs, which renew the certificates.

The scripts in `gcp/` and `make resume.pdf` read the project and resource names from `gcp/.env`:
```BASH
cp gcp/.env.template gcp/.env   # once, then fill it in
```

## Release

A merge into `develop` runs `cloudbuild.yaml` on the `ki-cl-develop` trigger, which deploys `ki-cl-dev` (dev.ki-cl.com). The Release workflow fast-forwards `main` to `develop`, and the main trigger deploys `ki-cl` (ki-cl.com). A host change that needs a remote's change releases after that remote, since CI typechecks against the remotes' production types.

The `Words` step runs `scripts/words.mjs`, which sends `App/locales` to Ki.CL-i18n before the deploy. Dev's Ki.CL-i18n translates what's new at once, and production's copies dev's translations, so a change reaches dev first. A failed send doesn't stop the deploy, and the nightly run fills in what's missing. Locally, `make words` sends the same files to `KICL_I18N_URL` in `.env`, and `make words.prune` removes keys a release after the code stops reading them.

## Resume
`/resume` is the master version, and each tailored version is at `/resume/<version>`: `manager`, `frontend-ai`, `react-native` and `architecture`. The content is typed data in `App/views/resume/content`. A line several versions share is one constant in `shared.ts`, and each version's file picks its lines and their order.

The PDFs are the page, printed by the Chrome on this machine. Run the site locally first, with the API and the design system up.
```BASH
make resume.pdf                                         # the public master PDF, uploaded to the static bucket
make resume.pdf.private OUT=~/Desktop/resume/designed   # every version, Letter and A4, with the phone number
```
The public PDF is not in the repository. `make resume.pdf` uploads it to the static bucket, where the site serves it at `/assets/static/resume/keni-lam-resume.pdf` through the API. It needs `gcloud`, signed in, and `STATIC_BUCKET` in `gcp/.env`.

It also writes `App/views/resume/exported.json`, a fingerprint of the content the PDF was made from. Commit it. The page offers the file only while the fingerprint matches, so after a content edit the download is hidden until the next export, and print still works.

The phone number is `KICL_RESUME_PHONE` in `.env`. It goes into the private PDFs only. This repository is public, so the number is in no commit, no bundle and not in the public PDF.

Every version has to fit two pages on Letter and on A4, and the export fails when one does not. The type size on paper is `--kicl-print-font-size` in `App/views/resume/page/article/styles.print.scss`.

The design is written up in `docs/design/resume.md`.

## Analytics
The site records page views, clicks, scroll depth and time on page. It sets no cookies and skips browsers that send Global Privacy Control. The browser sends events in batches to `/collect`, and the server writes each one as a JSON log line. Visitors are identified by a hash of their address and user agent that changes every day.

Each event also records where the visitor is: `region` is a region code such as `HK` or `US`, and `city` is a city name. The load balancer works both out from the visitor's address and sends them as `X-Client-Region` and `X-Client-City`, replacing any the browser sent. The address itself is never stored. The headers are set on the backend service:
```BASH
gcloud compute backend-services update <backend service> --global \
  --custom-request-header='X-Client-Region:{client_region}' \
  --custom-request-header='X-Client-City:{client_city}'
```

Clicks on links, buttons and `summary` are recorded by their text. Add `data-track='Name'` to name an element in reports or to track something else.

To read the events from the logs:
```BASH
make gcp.analytics                        # the last day's page views
make gcp.analytics TYPE=click SINCE=7d    # pageview, click, scroll, duration or read
```

A crawler or an assistant's fetcher runs no script, so it never sends a batch. The server writes a `read` row itself when it answers one (`App/middleware/readers`): a page, a Markdown twin, `/llms.txt`, `/robots.txt` or `/sitemap.xml`. The row holds the reader's name, the path, the form (`page`, `twin` or `document`) and the status, and nothing about where the request came from. A reader on the list in `agents.ts` is filed under its name. A user agent that isn't on the list and still reads like a program is filed as sent, so a new reader shows up before anyone adds it. That second test is a guess: it misses a program that sends a browser's user agent, and now and then it matches a person.

The first page view of a visit also keeps the `utm_source` tag from its address as `source`, and nothing else from the query string. Some assistants tag the links they give, [ChatGPT](https://chatgpt.com) with `utm_source=chatgpt.com`, and the tag arrives from an app that sends no referrer. `make gcp.analytics.assistants SINCE=30d` lists the visits assistants sent, by matching `referrer` and `source` against the names in `ASSISTANTS` in the makefile. It is a floor: an assistant that sends neither can't be told from a typed address.

To keep the events in BigQuery, set a salt so every instance hashes visitors the same way, then send the logs to a dataset:
```BASH
gcloud run services update <service> --update-env-vars KICL_ANALYTICS_SALT=$(openssl rand -hex 16)

bq mk --dataset <project>:analytics

gcloud logging sinks create kicl-analytics \
  bigquery.googleapis.com/projects/<project>/datasets/analytics \
  --use-partitioned-tables \
  --log-filter='resource.type="cloud_run_revision" AND jsonPayload.analytics.type:*'

# The last command prints a writer identity. Let it write to the dataset:
gcloud projects add-iam-policy-binding <project> \
  --member=<writer identity> --role=roles/bigquery.dataEditor
```
A page can send more than one `duration` and `scroll` row, one each time the tab is hidden. Sum `duration` and take the largest `scroll` per session and path.
