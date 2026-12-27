# CLAUDE.md — madali.cz

David Madali's personal page. It is one page in two languages: English in `index.html` and Czech in `cs/index.html`.
- Static HTML with everything inline and no build step.
- GitHub Pages serves `main` from the repo root. The custom domain is in `CNAME`, and HTTPS is enforced.
- The OreOrbit atlas and the Bohemia Defense site live elsewhere: the `oreorbit-updater` repo and WordPress. This page links to them and mirrors some of their data (see "Data that mirrors OreOrbit").

Reply to David in Czech unless he writes in English. Be technical and brief.

## Working rules
- **Every change goes through a PR branch.** David merges. A merge is the release, because Pages deploys `main` within a few minutes. Never push to `main`.
- **The repo is public.** Commit no secrets and no private notes. Commit no contact data beyond what the page already shows.
- **Change both languages in the same PR.** The two files are full copies of each other.
- **Verify before saying "done"** (see "Checks"). After the merge, check the live page.

## Files
| File | What |
|---|---|
| `index.html`, `cs/index.html` | The page in EN and CS. Each holds its own head, JSON-LD, CSS, content and scripts. |
| `llms.txt` | Summary for AI search: expertise, profile links, background, projects, answers with links to the OreOrbit FAQ. English only. |
| `robots.txt`, `sitemap.xml` | Allow all. The sitemap lists `/` and `/cs/` with hreflang pairs and `lastmod`. |
| `CNAME` | `madali.cz` |
| `404.html` | Own page for missing addresses, English and Czech on one page. Same design as the bohemiadefense.com 404. |
| `_config.yml` | Pages builds this repo with Jekyll (legacy build). The `exclude` list keeps `CLAUDE.md` off the website; without it, the file would be served as `/CLAUDE.html`. Add any new repo-only note to it. |
| `film/2612c/{l,p,l-en,p-en}/NNNN.webp` | Frames of the scroll film: `l` landscape 1600×900, `p` portrait 720×1560, 382 each. `l-en`, `p-en` replace frames 86–204 on the English page (English book cover). Pre-rendered in Blender outside the repo. `{l,p}-h` and `{l,p}-h-en` hold the sharp stills drawn when the film rests on a stop (2560×1440, 1170×2532). A new render goes into a new folder. |
| `david-madali-bw-2026-12.webp` | The photograph on the first screen (plain `<img class="foto">`, not part of the film) |
| `fonts/` | Hanken Grotesk and DM Mono as self-hosted woff2, with their OFL licences |
| `david-madali.jpg` (600×750), `david-madali-square.jpg` (800), `david-madali-press.jpg` (1280×1600) | Portraits. The press photo is the download in "Speaking and media". |
| `og-david-madali-portret-2026-12.jpg`, `og-david-madali-portret-cs-2026-12.jpg` | Share images, EN and CS (1200×630): the portrait with the name and the brand line |
| `og-david-madali-2026-12.jpg`, `og-david-madali-cs-2026-12b.jpg` | Older share images, kept for caches |
| `oreorbit-2026-12-14.jpg` | Atlas screenshot (1600×1000) in the Work section, taken at atlas build 116 (twelve-squares mark). A new look means a new filename. bohemiadefense.com hotlinks it. | The older files stay until both BD homes use the new one.
| `og-david-madali.jpg`, `oreorbit.jpg`, `oreorbit-2026-11.jpg`, `oreorbit-2026-11-28.jpg` | Older versions. They stay for old links and caches; nothing on the page uses them. |

## Inside each page, top to bottom
1. **`<head>`:** title, description, canonical, hreflang `en`, `cs`, `x-default`, Open Graph and Twitter tags, the `seznam-wmt` tag (keep it), font preload.
2. **JSON-LD `@graph`:** `ProfilePage` with `dateModified`, `Person` (`#person`), `Organization`, `WebApplication` (`offers` price 0 EUR, the atlas is free). Organization and WebApplication use the same `@id`s as bohemiadefense.com; keep the facts aligned with `docs/wordpress/jsonld-sitewide.html` in `oreorbit-updater`.
3. **Inline `<style>`.**
4. **Content:** `<canvas id="film">` behind everything, a fixed header, then:
   - `.scena` sections with a sticky text column: `#uvod`, `#praha`, `#oreorbit`, `#kniha`, `#bohemia`, `#kontakt`
   - `.zed` (`#cesta`): press, references, three mine photos, path, latest analysis (`#latest`, loaded from the WordPress REST API), speaking and media
   - footer, with the credit for the Prague photograph (CC BY 2.0, required) and NASA Black Marble
5. **Scripts:** the film script (`data-s` on a section is the index of its stop in `I.l.stopy` / `I.p.stopy`; scrolling moves between stops; `prefers-reduced-motion` jumps between them), copy buttons, and the script with the latest-analysis loader and the `ooHit("madali:en" | "madali:cs")` counter.

The HTML is the source; edit both files directly. The book cover, the portrait and the atlas screenshot are baked into the film frames, so changing one of them needs a new render.

## Data that mirrors OreOrbit
When the atlas changes its minerals or sites, update this page in the same round.
- **Counts in the copy:** the bios, the JSON-LD descriptions and `llms.txt`. "A cluster of 12 security-industry companies" is not a mineral count.
- **`knowsAbout`:** the same list as `KNOWS` in `updater/oreorbit_pages.py` and the WordPress JSON-LD.
- **FAQ links:** `llms.txt` links to OreOrbit FAQ anchors (`p/faq.html#…`, `p/faq-cs.html#…`). Never rename them.
- **Images with text:** the atlas screenshot inside the film. A new picture gets a new filename; keep the old file. After a new share image David re-scrapes both URLs in LinkedIn Post Inspector and the Facebook Sharing Debugger.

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
- **When content changes,** bump `lastmod` for both URLs in `sitemap.xml` and `ProfilePage.dateModified` in both pages.

## Checks
Before the PR, both pages must hold valid JSON-LD:

```bash
python3 -c "import json,re;[json.loads(re.search(r'ld\+json\">(.*?)</script>',open(f,encoding='utf-8').read(),re.S).group(1)) for f in ('index.html','cs/index.html')];print('ok')"
```

Then:
1. **Local render:** serve the repo (`python3 -m http.server`) and open `/` and `/cs/` at desktop width and at 390 px. Check for:
   - no console errors
   - no horizontal overflow
   - the film follows scrolling from the portrait to Europe at night; text stays readable over it
   - in the CS page, Czech everywhere the change touched
2. **JSON-LD changes:** after the merge, run Google's Rich Results Test on both URLs. The OreOrbit item must stay valid.
3. **After the merge:**
   - Confirm the Pages build: `gh api repos/backyardmadeit-bit/madali.cz/pages/builds/latest --jq .status` must return `built` at the merge commit.
   - Compare the live files with the repo: fetch `https://madali.cz/<file>?nocache=<n>` and compare the md5.
   - Repo notes stay off the site: `https://madali.cz/CLAUDE.html` and `https://madali.cz/CLAUDE.md` return 404.
   - From `oreorbit-updater`, run `python3 tools/consistency_scan.py --remote`. It scans the live madali.cz and the WordPress pages for stale counts and reports them as warnings.
