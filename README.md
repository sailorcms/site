# sailorcms.io

The website for [Sailor CMS](https://github.com/sailorcms/cms). It is a Sailor install itself: the pages, menus, blog and contact form are content in Sailor, and the public site lives in `src/routes/(site)`.

- English at `/`, Norwegian (`nb-NO`) at `/no`
- The front page has two sides, for developers and for business, built on Sailor's audiences
- `/docs` renders the Markdown from [sailorcms/docs](https://github.com/sailorcms/docs)

## Running it

```sh
bun install
cp .env.example .env   # then fill in the values
bun dev                # site on :5173, admin at /sailor
```

The content lives in the database, not in this repo. Back it up and restore it with `npx sailor db:backup` and `npx sailor db:restore`.

## Scripts

- `bun run docs:sync`: copies the docs from `../docs` (a checkout of sailorcms/docs) into `src/content/docs`. Run it when the docs change.
- `bun run brand:sync`: copies the logos and colours from the brand kit (`../brand`, a checkout of [sailorcms/brand](https://github.com/sailorcms/brand)).
- `npx sailor db:update`: run after changing anything in `src/lib/sailor/templates`.
- `npx sailor core:update`: updates Sailor itself. Restart the dev server after.
- `bun run check`, `bun run lint`, `bun run build`

## Environment

Copy `.env.example` to `.env`. Sailor's own variables are described in its [environment variables doc](https://sailorcms.io/docs/environment-variables). Of those, the contact form uses `PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY` (Cloudflare Turnstile) and the `SMTP_*` settings. The site adds one of its own:

- `CONTACT_EMAIL`: where demo requests are emailed. Leave it unset to only file them under Submissions.
