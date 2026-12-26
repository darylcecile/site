## Run and control

- Install dependencies with `bun install --frozen-lockfile`; use Node 24 and Bun 1.3.14 or the versions pinned by the deployment workflow.
- `bun run dev` starts development through Portless. The portfolio is `https://site.darylcecile.localhost`; the project websites use `{jsvm,sakoa,kato,jsql,binzo,groundwork,tuna,pear}.projects.darylcecile.localhost`.
- `PORTLESS=0 bun run dev` starts Vite directly. `bun run preview` serves an existing production build on port 3000.
- Content generation runs before development/build: `scripts/contentBuilder.ts`, then `scripts/feedBuilder.ts`. Generated modules and the route tree are ignored outputs.
- Local Worker secrets use ignored `.dev.vars`. `GITHUB_TOKEN` supports GitHub activity/statistics; local content builds do not require it.
- The Worker uses `ASSETS`, `IMAGES`, and `SITE_CACHE`. Local development uses local binding state. Native cf deploys use the personal `daryl` profile; CI uses the repository API-token secret.

