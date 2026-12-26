# FairPaper

**Find the broken question before the exam.** A wrong answer key, two correct options, or a translation that changes the answer costs students marks. FairPaper checks a multiple-choice paper before it is used.

Built for ForgeHacks December 2026, track **AI + Education**.

**Live:** https://jinnat55.github.io/fairpaper/

## How it works
1. The AI answers the paper **blind**: it never sees your key, and the options are reshuffled every run.
2. For each question it lists **every** option it would accept (none, one or several), five times per language version.
3. **Plain code** (`core/check.js`) counts the choices and decides the verdict. The AI never grades the teacher.
4. A second language version is checked the same way. If the two disagree, the question is flagged.

```
paper + key ──► shuffle (no key) ──► Gemini ×5 ──► code counts ──► verdict per question
second language ─┘                                      ▲
                                        your key ───────┘
```

## Does it catch errors?
`bench/set.mjs` holds 20 questions we wrote, 12 of them with a deliberately planted error. `npm run bench` runs them against the real model and saves every result, misses included, to `site/recorded.json`. The web page shows that run and its score.

## Run it
```sh
npm test                               # no key needed
GEMINI_API_KEY=... npm run bench       # real model
cp -r core site/core && python3 -m http.server -d site 8090
```
The GitHub Actions workflow runs the tests and the benchmark (with the `GEMINI_API_KEY` repository secret) and publishes the site to GitHub Pages.

## Limits
- The AI can be wrong. A flag means "read this again"; "no problem found" is not a guarantee.
- The planted-error set is small and written by us, so its score is not a general accuracy figure.
- Multiple-choice text only. No images or formulas.
- Do not paste a confidential exam into a free AI tier.

## Related work
Research has used language models to find flawed multiple-choice items, for example [BenchMarker](https://arxiv.org/abs/2602.06221) and a [JMIR Medical Education pilot](https://mededu.jmir.org/2026/1/e82702). FairPaper is a small teacher-facing tool with blind, reshuffled solving, verdicts decided by code, and a two-language check.

## Credits
AI coding tools were used to build this. three.js (MIT). Fonts: Bricolage Grotesque and Hind Siliguri (OFL).
