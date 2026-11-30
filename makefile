build:
	@echo ⌛ building...
	yarn run build:client
	@echo done

server:
	@echo ⌛ building...
	yarn run build:server
	@echo done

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

# The dev server's port, from .env; whatever already holds it is stopped first.
DEV_PORT := $(shell grep -E '^PORT=' .env 2>/dev/null | cut -d= -f2)

run:
	$(if $(DEV_PORT),,$(error PORT is not set in .env))
	@scripts/free-port.sh $(DEV_PORT)
	-@$(MAKE) --no-print-directory types
	@echo ⌛ running development...
	yarn run development

run.production:
	@echo ⌛ running production...
	yarn run production

start:
	@echo ⌛ starting...
	yarn run start
	@echo ✅ done

# Client tokens for running a federated module against a deployment from
# localhost. The private key stays in ~/.kicl; only the public key is deployed.
client-token.keys:
	@yarn workspace app.server exec tsx client-token/cli.ts keys

client-token:
	@yarn workspace app.server exec tsx client-token/cli.ts mint --sub "$(SUB)" --days "$(or $(DAYS),14)"

# The resume as PDF, printed from the site running locally: `make run` here,
# with the API and the design system up. The first uploads the public master
# PDF to the static bucket named in gcp/.env and records what it was made from;
# commit the record. The second writes every version on Letter and A4, with the phone number from
# KICL_RESUME_PHONE in .env, into a folder outside the repository.
resume.pdf:
	@yarn workspace app.server exec tsx ../views/resume/export/cli.ts public

resume.pdf.private:
	@yarn workspace app.server exec tsx ../views/resume/export/cli.ts private --out "$(OUT)"

test:
	@echo ⌛ running testing...
	yarn run test
	@echo ✅ done

# Analytics events from the site's logs, newest first.
# `make gcp.analytics TYPE=click SINCE=7d LIMIT=500`; TYPE is pageview, click, scroll or duration.
gcp.analytics:
	@gcloud logging read 'resource.type="cloud_run_revision" AND jsonPayload.analytics.type="$(or $(TYPE),pageview)"' \
		--freshness="$(or $(SINCE),1d)" --limit="$(or $(LIMIT),200)" \
		--format='table(timestamp.date(tz=LOCAL):label=TIME, jsonPayload.analytics.region:label=FROM, jsonPayload.analytics.city:label=CITY, jsonPayload.analytics.path:label=PATH, jsonPayload.analytics.target:label=TARGET, jsonPayload.analytics.value:label=VALUE, jsonPayload.analytics.referrer:label=REFERRER, jsonPayload.analytics.session:label=SESSION)'

# Each unit's types into App/@mf-types, from the URLs in .env, with the client key. A unit that can't answer keeps the copy on disk.
types:
	@yarn workspace app.server exec tsx remote-types/cli.ts

# This repo's English, sent to I18N_URL in .env the way each deploy's Words step sends it. A release later, words.prune also removes the keys the files no longer have.
words:
	@node --env-file-if-exists=.env scripts/words.mjs App/locales

words.prune:
	@node --env-file-if-exists=.env scripts/words.mjs App/locales prune
