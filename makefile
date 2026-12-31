build:
	@echo ⌛ building...
	yarn run build:client
	@echo done

server:
	@echo ⌛ running the server...
	yarn run build:server && yarn run serve

clean.build:
	@echo ⌛ cleaning build...
	yarn run clean:build
	@echo done

clean.remotes.renovate:
	@echo ⌛ cleaning remotes renovate...
	yarn run clean:remotes.renovate
	@echo done

clean.remote.branches:
	@echo ⌛ cleaning build...
	@IGNORE_BRANCHES="$(IGNORE_BRANCHES)" yarn run clean:remote:branches
	@echo done

clean.yarn:
	@echo ⌛ cleaning yarn...
	yarn run clean:yarn
	@echo done

install:
	@echo ⌛ installing...
	yarn
	@echo done

codegen:
	@echo ⌛ generating...
	yarn run codegen
	@echo done

structure:
	node scripts/structure.mjs

# The dev server's port, from .env; whatever already holds it is stopped first.
DEV_PORT := $(shell grep -E '^PORT=' .env 2>/dev/null | cut -d= -f2)

run:
	$(if $(DEV_PORT),,$(error PORT is not set in .env))
	@scripts/free-port.sh $(DEV_PORT)
	@echo ⌛ running development...
	yarn run development

run.production:
	@echo ⌛ running production...
	yarn run production

start:
	@echo ⌛ starting...
	yarn run start
	@echo ✅ done

# The resume as PDF, printed from the site running locally, with a Ki.CL-api
# on this machine that runs on Cloudflare's always-pass Turnstile keys, since
# the export's headless Chrome can't pass the real check. The first uploads the public master
# PDF to the static bucket named in gcp/.env and records what it was made from;
# commit the record. The second writes every version on Letter and A4, with the phone number from
# KICL_RESUME_PHONE in .env, into a folder outside the repository.
resume.pdf:
	@yarn tsx --tsconfig App/.server/tsconfig.json App/views/resume/export/cli.ts public

resume.pdf.private:
	@yarn tsx --tsconfig App/.server/tsconfig.json App/views/resume/export/cli.ts private --out "$(OUT)"

test:
	@echo ⌛ running testing...
	yarn run test
	@echo ✅ done

# Analytics events from the site's logs, newest first.
# `make gcp.analytics TYPE=click SINCE=7d LIMIT=500`; TYPE is pageview, click, scroll, duration or timing.
# Production only by default; SERVICE=ki-cl-dev reads dev.ki-cl.com instead.
# A timing's target is ttfb, fcp, lcp, inp, cls or mount, in milliseconds from the start of the page load, except
# cls, the layout shift score, in thousandths. Each visit sends them once, from the page it landed on.
gcp.analytics:
	@gcloud logging read 'resource.type="cloud_run_revision" AND resource.labels.service_name="$(or $(SERVICE),ki-cl)" AND jsonPayload.analytics.type="$(or $(TYPE),pageview)"' \
		--freshness="$(or $(SINCE),1d)" --limit="$(or $(LIMIT),200)" \
		--format='table(timestamp.date(tz=LOCAL):label=TIME, jsonPayload.analytics.region:label=FROM, jsonPayload.analytics.city:label=CITY, jsonPayload.analytics.path:label=PATH, jsonPayload.analytics.target:label=TARGET, jsonPayload.analytics.value:label=VALUE, jsonPayload.analytics.referrer:label=REFERRER, jsonPayload.analytics.source:label=SOURCE, jsonPayload.analytics.reader:label=READER, jsonPayload.analytics.form:label=FORM, jsonPayload.analytics.status:label=STATUS, jsonPayload.analytics.session:label=SESSION)'

# The page views an assistant sent: a visit's first page view whose referrer or utm_source names one.
# `make gcp.analytics.assistants SINCE=30d`. It is a floor: an assistant that sends neither can't be told from a typed address.
# A new assistant is added to ASSISTANTS, a regular expression over both fields.
ASSISTANTS := chatgpt\.com|perplexity\.ai|claude\.ai|gemini\.google\.com|copilot\.microsoft\.com|chat\.mistral\.ai|chat\.deepseek\.com|grok\.com
gcp.analytics.assistants:
	@gcloud logging read 'resource.type="cloud_run_revision" AND jsonPayload.analytics.type="pageview" AND (jsonPayload.analytics.referrer=~"$(ASSISTANTS)" OR jsonPayload.analytics.source=~"$(ASSISTANTS)")' \
		--freshness="$(or $(SINCE),7d)" --limit="$(or $(LIMIT),200)" \
		--format='table(timestamp.date(tz=LOCAL):label=TIME, jsonPayload.analytics.region:label=FROM, jsonPayload.analytics.path:label=PATH, jsonPayload.analytics.referrer:label=REFERRER, jsonPayload.analytics.source:label=SOURCE)'

# The Plan progress page's words: its repository's README, one key per section, written into the English files so it is sent and translated like the rest. Run it when the README changes, then make words.
mcp.readme:
	@node scripts/readme.mjs App/locales plan-progress plugins.url_plan_progress

# This repo's English, sent to KICL_I18N_URL in .env the way each deploy's Words step sends it. A release later, words.prune also removes the keys the files no longer have.
words:
	@node --env-file-if-exists=.env scripts/words.mjs App/locales

words.prune:
	@node --env-file-if-exists=.env scripts/words.mjs App/locales prune
