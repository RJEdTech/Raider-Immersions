# Raider Immersions

**Resources for every Regis Jesuit immersion:** the place by its numbers, the barriers people
face there, the history and the Church, and what to do before and after the trip.

**Live:** https://rjedtech.github.io/Raider-Immersions/

Static site. No server, no accounts, no build step to view it. The page is marked `noindex`
so it stays out of search results.

## What's in it

**One page per trip** (`trips/<id>.js`): Peru, Quito, Honduras (San Pedro Sula and
Tegucigalpa), the Dominican Republic, Panama, Tijuana (two trips), Memphis, the J Farm,
Kentucky, Washington DC and Denver. Each starts by walking a few months beside one family
there, then looks at how many people that is, why, and what would actually help.

**For every trip:**
- **The same structures at home**: each barrier on a trip next to its twin in Denver (wages,
  leave, health care, loans, housing).
- **Your own family's road**: how a student's family came to be here, and under what rules.
  Nothing entered is saved.
- **Different rules**: a simulation of twelve weeks on a real income with real prices, then
  the same weeks under Denver's rules.
- **The road north**: six people, six starting points, the rules of November 2026.

Figures cite their sources on the page.

## How the data is built

The research packets behind each trip are private (they hold teacher-only notes) and live
outside this repo. Scripts in `tools/` turn them into the public files:

| Script | What it does |
|---|---|
| `packet2js.py` | One research packet → `trips/<id>.js`, keeping only what may be public |
| `mirror2js.py` | The private Denver mirror → `trips/denver-mirror.js`, red-marked items dropped |
| `clean-public.py` | Strips builder notes so pages read for students |
| `make-labs.py` | Writes `labs/<id>.json` for every trip, keeping the shared Denver pieces identical |
| `labs_floor.py`, `obw_money.py` | Income and "one bad week" figures for the labs, each with its source |
| `check-pictures.py` | Every picture sits on the barrier it names, and every value it draws is in a cited source |
| `check-public.py` | Fails if any public file holds something that must never publish |

**Run `python3 tools/check-public.py` before every commit.**

## Privacy

No accounts and no network calls with student data; only an anonymous page count. The few
settings it remembers stay in this browser's `localStorage` under `imm:` keys.

---

Regis Jesuit · Educational Technology

## License

© 2026 Jason Beyer, RJ Ed Tech. Licensed under [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/): free to share and adapt for non-commercial use with credit. See [LICENSE](LICENSE) for what the license does not cover.
