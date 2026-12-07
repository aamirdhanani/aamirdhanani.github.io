# aamirdhanani.com: agent notes

Astro 7 static site, deployed to GitHub Pages by GitHub Actions. Design decisions (concept, palette, type, motion) are in `DESIGN.md`; read it before changing anything visual.

## Run, build, deploy
- Node 22+ (Astro 7 requires it). On this Mac: `export PATH=/opt/homebrew/opt/node@22/bin:$PATH`.
- `npm run dev` for local work. `npm run build` = `npm run media` + `astro build` into `dist/`.
- Deploy: push to `main`. `.github/workflows/sync-garmin.yml` builds and publishes `dist/` with `actions/deploy-pages`. Repo Settings > Pages > Source must be **GitHub Actions**. Nothing built is committed.
- The same workflow runs every 6 h: it fetches Garmin data, commits `src/data/fitness.json` if it changed, then rebuilds. A failed Garmin fetch doesn't block the deploy.
- Garmin token expired? Run `node scripts/fetch-garmin.cjs --export-token` locally (needs `.env` with GARMIN_EMAIL / GARMIN_PASSWORD), then paste `.garmin-token.txt` into the GARMIN_TOKEN repo secret.

## Content
- Copy, projects, races, hobbies, photo series: `src/data/site.ts`.
- Feeds: `src/data/fitness.json` (Garmin, written by the workflow), `travel.json`, `places.json` (map pins; pins sharing a dated note like "Jun 2026 — ..." are joined into one trip line), `journal.json` (unlisted /journal/).
- Images: originals live in `media/` (never served). `scripts/optimize-media.mjs` writes 480/800/1600 px WebP into `public/media/` and `src/data/media.json` (size, placeholder colour). It skips files whose byte size is unchanged. To add photos: drop them into `media/photography/<Series>/`, run `npm run media`, commit `public/media` and `media.json`. A new series also needs an entry in `series` in `site.ts`.
- `public/aom/` and `public/msca/` are standalone pages copied from the old site; edit their HTML directly.

## Rules that keep the design intact
- Visible text has no em or en dashes; `clean()` in `src/lib/media.ts` strips them from feed text.
- Colours only through the tokens in `src/styles/tokens.css`. Day/night follows the visitor's clock (`data-mode="night"` on `<html>`, set in `Base.astro` and restored after page swaps in `src/engine/astro.ts`); gallery pages use `theme="dark"`. Both swap the same tokens.
- The travel map (`src/components/TripMap.astro`) renders Natural Earth data to SVG at build time with d3-geo. Region bounds and the label priority list live at the top of that file.
- All motion goes through the engine (`src/engine/`, one GSAP ticker). Page code registers with `onPage()` and returns a cleanup. No `requestAnimationFrame` loops or scroll listeners of your own.
- Reveals (`data-split`, `data-reveal`) are hidden only under `html.motion`, so content stays visible without JS and under reduced motion.

## QA
Build, serve `dist/` on 4400, then run the awwwards/jury skill scripts (`shoot.mjs --crawl --nav`, `audit.mjs`). Output goes to `.shots/` (git-ignored). Look at the screenshots: passing checks don't prove a page looks right.
