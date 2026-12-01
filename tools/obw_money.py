"""One bad week, in money (Dec 1, 2026). Adds to every trip's One bad week lab:
  - weekly pay and weekly needs for families whose figures are sourced (money view), and
  - a "The work ends" shock with unemployment insurance per family (formal vs. informal), on trips whose
    families are wage or informal earners.
Called by make-labs.py before it writes labs/*.json. Run on its own to patch labs/*.json and trips/*.js in place
(trips/*.js are generated from the private packets; this keeps them in step without regenerating). Safe to run twice.
A leaveBy entry is [weeks paid, share of pay, note, source]; share -1 = not yet sourced. Sources: {t, u, mark}."""
import json, glob, os, sys, re

DEN_NEEDS = round(5 * 254.55 + 1874 + 44 * 2.75)  # USDA Thrifty food for five + Denver metro median rent + 44 RTD rides
DEN_NEEDS_NOTE = ('Food for five on USDA’s Thrifty Food Plan ($1,273), Denver metro median rent ($1,874) and 44 bus rides ($121): '
                  'about $%s a month (our arithmetic; rent from USAFacts, fares from RTD). Assumes five people, like each trip’s Hours of work lab.' % f"{DEN_NEEDS:,}")
DEN_NEEDS_SRC = {'t': 'USDA Thrifty Food Plan, via WTOP', 'u': 'https://wtop.com/news/2026/07/how-much-should-i-spend-on-groceries/', 'mark': 'ok'}
SAL_MONEY = {'pay': round(94718 / 12), 'needs': DEN_NEEDS, 'cur': '$',
             'payNote': 'Denver median household income, $94,718 a year (2024): about $7,893 a month before taxes.',
             'paySrc': {'t': 'Data USA (Census ACS)', 'u': 'https://datausa.io/profile/geo/denver-co/', 'mark': 'ok'},
             'needsNote': DEN_NEEDS_NOTE, 'needsSrc': DEN_NEEDS_SRC}
LOW_MONEY = {'pay': 3344, 'needs': DEN_NEEDS, 'cur': '$',
             'payNote': 'Denver’s minimum wage, $19.29 an hour in 2026: about $3,344 a month full time, on paper. Cash day labor often pays less.',
             'paySrc': {'t': 'Denver Department of Finance', 'u': 'https://denvergov.org/Government/Agencies-Departments-Offices/Agencies-Departments-Offices-Directory/Department-of-Finance/News/2025/Denver-Local-Minimum-Wage-Adjusts-to-19.29-per-Hour-for-2026', 'mark': 'ok'},
             'needsNote': DEN_NEEDS_NOTE, 'needsSrc': DEN_NEEDS_SRC}
QUITO_MONEY = {'pay': 360, 'needs': round(92.40 * 5), 'cur': '$',
               'payNote': 'The Center’s families average just over $360 a month for about five people (undated).',
               'paySrc': {'t': 'The Center (c4wf.org)', 'u': 'https://www.c4wf.org/our-work', 'mark': 'care'},
               'needsNote': 'Ecuador’s poverty line is $92.40 a person a month (Dec 2025): $462 for five (our arithmetic). Below it, a family counts as poor.',
               'needsSrc': {'t': 'INEC, via Primicias', 'u': 'https://www.primicias.ec/economia/pobreza-ecuador-ingresos-urbana-rural-desigualdad-diciembre2025-113335/', 'mark': 'ok'}}
UI_SRC = {'t': 'RecordingLaw: Colorado unemployment amounts (from CDLE)', 'u': 'https://www.recordinglaw.com/us-laws/unemployment-benefits/colorado-unemployment-benefits/', 'mark': 'care'}
SAL_UI = [25, round(884 / (94718 / 52), 3),
          'Colorado unemployment insurance: about half of past pay at this salary, capped at $884 a week for claims since July 1, 2026, for up to 26 weeks after one unpaid waiting week. '
          'Even in the U.S., many jobless workers never get it: in 2024, fewer than 9% did in Kentucky and nearly 59% in Minnesota (U.S. Labor Department data, via NELP).', UI_SRC]
LOW_UI = [0, 0, 'Unemployment insurance is paid only on reported wages; cash day labor often has none, so there is no claim.',
          {'t': 'NELP: who gets unemployment insurance', 'u': 'https://www.nelp.org/insights-research/boosting-economic-resilience-seven-ways-states-can-support-more-workers-with-unemployment-insurance/', 'mark': 'ok'}]
LAYOFF = {'id': 'layoff', 'label': 'The work ends (laid off, or the stall closes)', 'weeks': 12, 'extra': 0}
INFORMAL = {'quito': ['there'], 'honduras-sps': ['there'], 'honduras-teg': ['there'], 'tijuana-toe': ['there'], 'tijuana-doc': ['informal']}
LAYOFF_TRIPS = set(INFORMAL) | {'denver'}


def nofloor_src(I):
    for v in I.values():
        if v.get('kind') == 'NoFloor':
            for r in v['grid']['rows']:
                if 'job ends' in r['q'] and r['here'].get('url'):
                    h = r['here']; return {'t': h.get('src', ''), 'u': h['url'], 'mark': h.get('mark', 'ok')}
    return {'t': 'This trip’s Labs page: Work with no floor', 'u': '#labs', 'mark': 'care'}


def apply(tid, I):
    """I = a trip's 'interactive' dict. Changes it in place."""
    for v in I.values():
        if v.get('kind') != 'OneBadWeek':
            continue
        lay = tid in LAYOFF_TRIPS
        for f in v['families']:
            if f['id'] == 'salaried' and 'Denver family with a salaried parent' in f['label']:
                f['money'] = SAL_MONEY
            if f['id'] == 'lowwage' and 'day labor for cash' in f['label']:
                f['money'] = LOW_MONEY
            if tid == 'quito' and f['id'] == 'there':
                f['money'] = QUITO_MONEY
            if lay:
                lb = f.setdefault('leaveBy', {})
                if tid == 'denver' and f['id'] == 'salaried':
                    lb['layoff'] = [25, -1, 'Colorado unemployment insurance is capped at $884 a week for claims since July 1, 2026 (up to 26 weeks, after one unpaid waiting week), so the higher the pay, the smaller the share it replaces. This family’s pay is not sourced here: set a family like yours below.', UI_SRC]
                elif tid == 'denver' and f['id'] == 'lowwage':
                    lb['layoff'] = [0, -1, 'The hourly parent can claim unemployment insurance if the wages were reported; the corner work has none. How much this family would get is not sourced here.', LOW_UI[3]]
                elif f['id'] == 'salaried':
                    lb['layoff'] = SAL_UI
                elif f['id'] == 'lowwage':
                    lb['layoff'] = LOW_UI
                elif f['id'] in INFORMAL.get(tid, []):
                    lb['layoff'] = [0, 0, 'No contract, no claim: informal work comes with no pay while you look for new work.', nofloor_src(I)]
                elif tid == 'tijuana-doc' and f['id'] == 'formal':
                    lb['layoff'] = [0, -1, 'What a maquila worker receives when the job ends (severance, or a withdrawal from IMSS retirement savings) is not yet sourced here. Find it.']
        if lay and not any(s['id'] == 'layoff' for s in v['shocks']):
            v['shocks'].insert(1, dict(LAYOFF))


if __name__ == '__main__':
    ROOT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(__file__), '..')
    for f in sorted(glob.glob(os.path.join(ROOT, 'labs', '*.json'))):
        tid = os.path.basename(f)[:-5]; d = json.load(open(f, encoding='utf-8'))
        apply(tid, d.get('interactive', {})); json.dump(d, open(f, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    for f in sorted(glob.glob(os.path.join(ROOT, 'trips', '*.js'))):
        s = open(f, encoding='utf-8').read(); m = re.match(r'(.*?window\.TRIPS\[("[^"]+")\]=)(.*);\n?$', s, re.S)
        if not m:
            continue
        tid = json.loads(m.group(2)); trip = json.loads(m.group(3))
        if 'interactive' not in trip:
            continue
        apply(tid, trip['interactive'])
        open(f, 'w', encoding='utf-8').write(m.group(1) + json.dumps(trip, ensure_ascii=False, indent=1) + ';\n')
    print('One bad week money and layoff data applied')
