# madali.cz

Personal website of David Madali, AI humanist. Czech at `/`, English at `/en`.

- Static HTML, no build step here. The pages are generated from David's own source and uploaded as finished files.
- GitHub Pages serves `main` from the root and finds `/o-mne` in `o-mne.html`. The domain is in `CNAME`.
- `_config.yml` keeps this file off the website.

## Rules
- Every change goes through a branch and a pull request.
- Czech and English pages are pairs (`sitemap.xml` lists them). Change both together.
- Keep the `seznam-wmt` tag in `index.html` and `en.html`.
- Keep `cs/`, `media/` and `cs/media/`. They send old links to the new pages.
- Keep the old pictures in the root. Other websites load some of them from here, for example `oreorbit*.jpg` and `monday-*.jpg`.
- The registered office is only on `pravni.html` and `legal.html`. Both are `noindex`. Do not put it anywhere else.
- No cookies, no localStorage, no tracking, no files from other servers. `pravni.html` and `legal.html` promise this. Change them first if it changes.
- The header stays at the top on every page and has a solid background.
- `llms.txt` and `llms-full.txt` repeat the texts of the pages. Update them together. Only true facts there.

## Before a merge
- Open the home page and two other pages at 390 px and on a computer.
- Check that all links work and that the JSON-LD is valid.
