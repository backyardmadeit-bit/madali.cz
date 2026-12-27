# CLAUDE.md — madali.cz

David Madali's personal page. The home page is one story in two languages: English in `index.html` and Czech in `cs/index.html`. A plain page for the media sits next to it (`media/`, `cs/media/`).
- Static HTML with inline CSS and no build step; the 3D scene is in `pribeh/`.
- GitHub Pages serves `main` from the repo root. The custom domain is in `CNAME`, and HTTPS is enforced.
- The OreOrbit atlas and the Bohemia Defense site live elsewhere: the `oreorbit-updater` repo and WordPress. This page links to them and mirrors some of their data (see "Data that mirrors OreOrbit").

Reply to David in Czech unless he writes in English. Be technical and brief.

## Working rules
- **Every change goes through a PR branch.** David merges. A merge is the release, because Pages deploys `main` within a few minutes. Never push to `main`.
- **The repo is public.** Commit no secrets and no private notes. Commit no contact data beyond what the page already shows.
- **Change both languages in the same PR.** The EN and CS files are full copies of each other.
- **Verify before saying "done"** (see "Checks"). After the merge, check the live page.

## Files
| File | What |
|---|---|
| `index.html`, `cs/index.html` | The story in EN and CS. Each holds its own head, JSON-LD, CSS and content. |
| `media/index.html`, `cs/media/index.html` | Topics, media, bios with copy buttons, press photos, latest analysis (loaded from the WordPress REST API), path in full (say it where a job was an internship), three mine photos |
| `pribeh/2612a/` | The scene: `pribeh.js` (all motion), `three.min.js`, ore, book covers (EN and CS), Earth textures, Europe at night. Shared by both languages. Browsers cache these files: after a change in `pribeh.js` raise its `?v=` in both pages, and give a changed image a new filename. |
| `llms.txt` | Summary for AI search: expertise, profile links, background, projects, answers with links to the OreOrbit FAQ. English only. |
| `robots.txt`, `sitemap.xml` | Allow all. The sitemap lists `/`, `/cs/`, `/media/` and `/cs/media/` with hreflang pairs and `lastmod`. |
| `CNAME` | `madali.cz` |
| `404.html` | Own page for missing addresses, English and Czech on one page. Same design as the bohemiadefense.com 404. |
| `_config.yml` | Pages builds this repo with Jekyll (legacy build). The `exclude` list keeps `CLAUDE.md` off the website; without it, the file would be served as `/CLAUDE.html`. Add any new repo-only note to it. |
| `david-madali-bw-2026-12.webp` | The photograph on the first screen (plain `<img id="foto">`) |
| `fonts/` | Hanken Grotesk and DM Mono as self-hosted woff2, with their OFL licences |
| `david-madali.jpg` (600×750), `david-madali-square.jpg` (800), `david-madali-press.jpg` (1280×1600) | Portraits. The press photo is the download on the media pages. |
| `og-david-madali-pole-2026-12.jpg`, `og-david-madali-pole-cs-2026-12.jpg` | Share images, EN and CS (1200×630): the portrait with the name and the personal claim |
| `og-david-madali-2026-12.jpg`, `og-david-madali-cs-2026-12b.jpg` | Older share images, kept for caches |
| `oreorbit-2026-12-14.jpg` | Atlas screenshot (1600×1000) in the Work section, taken at atlas build 116 (twelve-squares mark). A new look means a new filename. bohemiadefense.com hotlinks it. | The older files stay until both BD homes use the new one.
| `og-david-madali.jpg`, `oreorbit.jpg`, `oreorbit-2026-11.jpg`, `oreorbit-2026-11-28.jpg` | Older versions. They stay for old links and caches; nothing on the page uses them. |

## Inside each page, top to bottom
1. **`<head>`:** title, description, canonical, hreflang `en`, `cs`, `x-default`, Open Graph and Twitter tags, the `seznam-wmt` tag (keep it), font preload.
2. **JSON-LD `@graph`:** `ProfilePage` with `dateModified`, `Person` (`#person`), `Organization`, `WebApplication` (`offers` price 0 EUR, the atlas is free). Organization and WebApplication use the same `@id`s as bohemiadefense.com; keep the facts aligned with `docs/wordpress/jsonld-sitewide.html` in `oreorbit-updater`.
3. **Inline `<style>`.**
4. **Content:** nine `<section class="sp">`, one per chapter: `#uvod` (photograph), `#jezdec` (marble chess knight, carries the personal claim), `#bohemia`, `#oreorbit`, `#kniha`, `#cesta`, `#media`, `#reference`, `#kontakt`. In each, `.card[data-k]` holds the text. Without JavaScript or WebGL this is an ordinary readable page.
5. **Scene:** the class `js` on `<html>` fixes the canvas and the texts, and the sections only give the page its height. `pribeh.js` turns scroll into `u` (0 to 8). The same twelve pieces run through the story: the marble knight breaks into the twelve squares, which become sites on the globe, the row under the book, the path, and the launch from Prague. From the globe to the book the view pulls back from the right lens of the binoculars on the cover (`OX`, `OY`, `OA`, `OB` in `pribeh.js` are measured on `kniha-*.webp`: measure again when the cover changes).
   - Chapter 2 is one chess move (`tahni()` in `pribeh.js`): the knight takes a pawn, the pawn shatters, the knight leaps off and the twelve tiles of the 4×3 board turn over one by one into the Bohemia Defense mark. `sachy.bin` holds the knight and 14 pawn shards (table `SACHY`: vertices, indices, centroid). Light tiles use `mramor.webp`, dark tiles and the pawn `mramor-tmavy.webp`; the figures are lit by two matcaps (`svetlo-a.webp` diffuse, `svetlo-b.webp` highlights), the tiles by a small light with analytic shadows.
   - Chapters are not equally long: `#jezdec` is 120vh (150vh in the wide layout; one swipe on a phone should reach the next chapter), so scroll position maps to chapters through each section's `offsetTop` (`mista()`, `kam()`), never through a fixed step. Scrolling follows a critically damped spring; after about 13 s without movement drawing stops.
   - `size()` measures the texts and fits each chapter to the free space; `wide` puts the text left and the scene right.
   - The inline head script sets `js` and `wide` before the first paint, with the same condition as `size()`; keep the two in step, or the first screen jumps.
   - `priprav()` draws every part of the scene once right after loading, so the first visit to a chapter does not stutter. Europe at night is drawn in WebGL too, not as a CSS background, for the same reason. Links have no `text-shadow`: its first painting caused a stutter.
   - Turning the phone keeps the reader in the same chapter (`target()`). When a text does not fit the window (very high zoom), the page becomes a plain one without the scene (`plochy`).
   - `hlidej()` lowers the canvas resolution when frames are slow and puts it back when that does not help.
   - Tab brings up the chapter that holds the focused link. `prefers-reduced-motion` keeps the scene tied to scrolling and turns off only what moves by itself, the zoom into the photograph and the ride through the story when a link jumps far. Do not make it static: David's iPhone showed only still pictures that way.
6. **Credits:** the home pages have no footer (David 27 Dec: the story ends on Contact); NASA Earth images are public domain. The knight (Poly Haven `horse_head`) and the marble (ambientCG `Marble012`, `Marble006`) are CC0 and need no credit.
7. **Inline script:** the `ooHit("madali:en" | "madali:cs")` counter (`madali:en-media`, `madali:cs-media` on the media pages).

The HTML is the source; edit the files directly. After a change of text, check that it does not touch the scene on a small phone (320×520).

## Data that mirrors OreOrbit
When the atlas changes its minerals or sites, update this page in the same round.
- **Counts in the copy:** the bios, the JSON-LD descriptions and `llms.txt`. "A cluster of 12 security-industry companies" is not a mineral count.
- **`knowsAbout`:** the same list as `KNOWS` in `updater/oreorbit_pages.py` and the WordPress JSON-LD.
- **FAQ links:** `llms.txt` links to OreOrbit FAQ anchors (`p/faq.html#…`, `p/faq-cs.html#…`). Never rename them.
- **Sites:** `SITES` in `pribeh.js` holds the coordinates of the 43 sites on the globe.
- **Images with text:** a new picture gets a new filename; keep the old file. After a new share image David re-scrapes both URLs in LinkedIn Post Inspector and the Facebook Sharing Debugger.

## Copy rules
- **Style:**
  - British English. Headlines are declarative sentences ending with a period. Labels are in sentence case with no letter-spacing.
  - No hype words, emoji or exclamation marks.
  - Czech is natural, not translated word for word. Put a non-breaking space after single-letter words (`v&nbsp;`, `s&nbsp;`, `a&nbsp;`) and use proper case forms.
- **Brand:**
  - Dark first: background #050607, paper #eceee9, one signal green #3ddc97.
  - Fonts: Hanken Grotesk and DM Mono.
  - Mineral colours only ever mark their mineral, always next to its symbol or name.
- **Never:**
  - mention Claude or AI tooling
  - mention a degree, school or studies anywhere, the JSON-LD included (no `alumniOf`)
  - put a GitHub repo in `sameAs`
  - show a home address; Prague is enough
  - write "s.r.o." or any company form next to Bohemia Defense, which is a project, not a company
- **Prices:** never type a price. The only price on the page is the free atlas's `offers` in the JSON-LD. Paid plans are described on the atlas, which reads them from its `config.js`.
- **Facts about David** (press, path, bios) come from David. Add no claims of your own.
- **When content changes,** bump `lastmod` for the changed URLs in `sitemap.xml` and `ProfilePage.dateModified` in both pages.

## Checks
Before the PR, all four pages must hold valid JSON-LD:

```bash
python3 -c "import json,re;[json.loads(re.search(r'ld\+json\">(.*?)</script>',open(f,encoding='utf-8').read(),re.S).group(1)) for f in ('index.html','cs/index.html','media/index.html','cs/media/index.html')];print('ok')"
```

Then:
1. **Local render:** serve the repo (`python3 -m http.server`) and open all four pages at desktop width and at 390 px. Check for:
   - no console errors
   - no horizontal overflow
   - the scene follows scrolling from the portrait to the launch from Prague; no text touches it
   - in the CS page, Czech everywhere the change touched
2. **JSON-LD changes:** after the merge, run Google's Rich Results Test on both URLs. The OreOrbit item must stay valid.
3. **After the merge:**
   - Confirm the Pages build: `gh api repos/backyardmadeit-bit/madali.cz/pages/builds/latest --jq .status` must return `built` at the merge commit.
   - Compare the live files with the repo: fetch `https://madali.cz/<file>?nocache=<n>` and compare the md5.
   - Repo notes stay off the site: `https://madali.cz/CLAUDE.html` and `https://madali.cz/CLAUDE.md` return 404.
   - From `oreorbit-updater`, run `python3 tools/consistency_scan.py --remote`. It scans the live madali.cz and the WordPress pages for stale counts and reports them as warnings.
