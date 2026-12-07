# Sunday 6 December 2026: 37 Dated Stories, 13 Scenes

One image that sums up the world news of Sunday 6 December 2026, for the
make.fun bounty `news-image-20261206` ($100 pot, 50 paid places).

## What is on the image

37 stories, every one dated Dec 5 or Dec 6, 2026, and every one sourced on
the image: a lead, six front stories, six more stories with their own drawn
scene, and 24 more dated briefs.

- **Lead (Dec 5, AP):** Nidal Hasan, 56, executed by firing squad at Fort
  Hood, pronounced dead 1:17 p.m. CST — the first US military execution
  since 1961. 13 killed, 32 wounded in the 2009 attack.
- **Front stories:** five tankers ablaze east of Hormuz; a US F-16 down
  near Oman; 8 hostages killed at the Reko Diq mine; Trump at the Reagan
  Library; SpiceJet grounding itself; the Fujian tunnel fire (26 dead).
- **Drawn scenes (13):** Fort Hood, Hormuz, the F-16 rescue, Reko Diq,
  the Reagan Library, grounded SpiceJet jets, the Fujian tunnel, flooded
  Gaza tents, Kyiv under attack, corgis in Christmas jumpers, the
  Ambedkar tribute, Gambia voting, and Chelsea 3–0 Liverpool.
- **Briefs:** 24 more dated stories from the Middle East, Europe, Ukraine,
  Asia, Africa, the Americas, business, sport, tech and culture — each
  with its date and source printed beside it.

All figures are as reported by the named sources. All 13 scenes are
original vector illustrations drawn for this entry in `render/page.html`;
no photographs are used.

## Design

Newsprint broadsheet: cream paper, ink-black rules, breaking red
(`#DC2626`) and link blue (`#1E40AF`), Newsreader-style serif headlines
with a clean sans body — the UI/UX Pro Max "Minimalism & Swiss Style"
direction for editorial/news work.

## Files

- `main.ts` — the entry program: copies `entry.png` to
  `$MAKEFUN_OUTPUT_DIR/entry.png` (Node 22 stdlib only, deterministic).
- `entry.png` — the image, 1024×1024 RGB, under the 1 MiB cap.
- `render/page.html` — the page the image was rendered from (kept in the
  build folder, not shipped in the repo).

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Running it twice, into two different output directories, writes
byte-identical files.
