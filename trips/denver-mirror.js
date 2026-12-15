/* Built by tools/mirror2js.py from the private Denver mirror (19 Nov 2026), then merged by hand: v3 additions
   (D-DENTAL, D-DISCRIM, D-UNPAID, D-ISOLATION, D-HEALTH lines), 14 Dec 2026. Do NOT regenerate: edit the JSON. */
window.DMIRROR={
 "D-WAGE": {
  "key": "D-WAGE",
  "title": "What a household earns",
  "figures": [
   {
    "text": "Denver median household income **$94,718** (2024, ±$1,644); poverty rate **11.2%** (79.5k of 707k people). — Data USA, from Census ACS. Data USA doesn't name the ACS vintage (1-year or 5-year).",
    "mark": "care"
   },
   {
    "text": "**63%** of U.S. adults would cover a $400 emergency expense with cash or its equivalent (2025), unchanged for three years and down from 68% in 2021. — Federal Reserve, *Economic Well-Being of U.S. Households in 2025* (SHED), May 2026. National.",
    "mark": "ok"
   },
   {
    "text": "Full-time at Denver's minimum wage ≈ **$40,120/year** *(our arithmetic: $19.29 × 2,080 hours)* — about 42% of the median household.",
    "mark": "care"
   }
  ],
  "misses": [
   "A median hides the spread."
  ],
  "sources": [
   "https://datausa.io/profile/geo/denver-co/",
   "https://www.federalreserve.gov/publications/2026-economic-well-being-of-us-households-in-2025-executive-summary.htm"
  ],
  "plain": "What the middle Denver household brings in, and how many can cover a small emergency.",
  "how": "No one sets household income, but rules set its minimum, what is taxed and what reaches workers who are paid off the books The Census Bureau's American Community Survey (ACS) is the standard count.",
  "mirrorQ": "What does the middle Denver family have that the middle family on this trip doesn't, and how much of it did either one choose?"
 },
 "D-MINWAGE": {
  "key": "D-MINWAGE",
  "title": "The lowest legal pay for an hour of work",
  "figures": [
   {
    "text": "Denver minimum wage **$19.29/hr** (2026). Colorado **$15.16/hr** (2026). Denver's wage protects workers regardless of immigration status. — Denver Labor; CDLE.",
    "mark": "ok"
   }
  ],
  "misses": [
   "It covers employees working within Denver. It does not reach work done for cash where no one files a complaint, or **independent contractors** (a real contractor is not an employee; a misclassified one should be but often isn't counted until someone investigates, see). A minimum wage is only as strong as its enforcement."
  ],
  "sources": [],
  "plain": "The lowest an employer may legally pay for an hour of work, in the city and the state.",
  "how": "Denver sets its own minimum wage by city ordinance, above the state's, and adjusts it each year. Colorado sets the statewide minimum wage through the Colorado Department of Labor and Employment (CDLE). The Denver Auditor's **Denver Labor** office enforces the city wage.",
  "mirrorQ": "The law says the floor holds whatever your papers say. What would a worker need in order to use that protection, and who has those things?"
 },
 "D-INFORMAL": {
  "key": "D-INFORMAL",
  "title": "Work with no safety net: day labor, gig work, wage theft",
  "figures": [
   {
    "text": "Colorado Fiscal Institute estimate: about **440,000** Colorado workers lose more than **$728 million** a year to wage theft. — cited in Denver Labor's 2023 Annual Wage Theft Report. Estimate, statewide.",
    "mark": "care"
   },
   {
    "text": "Denver Labor recovered a record **$2.31 million** for about **7,200 workers** in its 2025 reporting year (ending 31 Oct 2025), up from about 4,500 workers the year before; 859 cases closed, more than 100,000 payroll records audited. Investigations of gig apps increased; it found workers misclassified as independent contractors at two staffing apps. — Denver Auditor's Office via Denver7, 3 Nov 2025.",
    "mark": "ok"
   },
   {
    "text": "Survey of **411 day laborers** at Denver-area hiring sites: **62%** had experienced wage theft; fewer than 40% sought help. — Galemba, University of Denver, 2016–17.",
    "mark": "care"
   }
  ],
  "misses": [
   "The ordinance covers anyone working in Denver. It reaches the worker who files a complaint or works where an audit lands. It misses the worker who is afraid to complain, doesn't know the office exists, or can't prove hours worked. **Cushions missed by off-the-books work:** FAMLI (needs $2,500 in reported Colorado wages, see), unemployment insurance, Social Security credits *(Our reading of the eligibility rules, not a source's sentence.)*",
   "Look at the Colorado General Assembly bill archive and the CDLE website for a transportation network company transparency law."
  ],
  "sources": [
   "https://www.denver7.com/news/local-news/denver-says-it-has-recovered-a-record-2-31m-in-unpaid-wages-for-7-200-workers",
   "https://denvergov.org/Government/Agencies-Departments-Offices/Agencies-Departments-Offices-Directory/Auditors-Office/Denver-Labor/2023-Annual-Wage-Theft-Report"
  ],
  "plain": "Work that happens outside the system that counts hours, withholds taxes and builds a record. Without the record, most safety nets on this page don't apply.",
  "how": "Most cushions here are tied to **W-2 employment**: FAMLI, unemployment insurance and Social Security all run on reported wages. Day labor is often cash. App-based work is usually classified as independent contracting, which is legal when real and wage theft when it isn't. Denver chose to investigate, through a civil wage-theft ordinance enforced by Denver Labor, which publishes yearly results.",
  "mirrorQ": "Who built the house you live in, and was their work counted?"
 },
 "D-LEAVE": {
  "key": "D-LEAVE",
  "title": "Paid time when you're sick, injured or have a baby",
  "figures": [
   {
    "text": "**FAMLI:** up to **12 weeks** paid (+4 for pregnancy complications; +12 for a NICU stay from 2026); 90% of wages up to half the state average weekly wage, 50% above that; max **$1,448.02/week** from 1 Jul 2026; job protected after 180 days. — CDLE FAMLI; Littler, June 2026; DHR notice, Dec 2025. Premium for 2026 is listed in the seed as 0.44%.",
    "mark": "care"
   },
   {
    "text": "**FAMLI eligibility:** most employees qualify after earning **$2,500** in Colorado wages over the last 5 completed quarters. — FAMLI Individuals & Families FAQ.",
    "mark": "ok"
   },
   {
    "text": "**HFWA:** 1 hr per 30 worked, cap 48 hrs/yr, all employers. — CDLE INFO #6B, revised 27 Feb 2026.",
    "mark": "ok"
   },
   {
    "text": "**FMLA:** **56%** of U.S. employees were eligible (2018); **38%** of workers earning under $15/hr vs. **63%** of those earning more. The gap comes mainly from too few hours or too short a tenure. — DOL/Abt, *FMLA 2018 Surveys, Who Is Eligible?* (2020). National, 2018.",
    "mark": "care"
   },
   {
    "text": "**Who actually has paid leave at work (U.S. private industry, March 2026):** paid sick leave **81%** overall, **61%** for the lowest-paid quarter of workers vs. **95%** for the highest-paid; paid family leave **49%**. — BLS, *Employee Benefits in the United States*, Sept 2026. National.",
    "mark": "ok"
   }
  ],
  "misses": [
   "**FAMLI misses:** the **self-employed and independent contractors** unless they opt in (and opting in is a 3-year commitment to pay premiums); **federal employees**; employees of local governments that opted out (they can opt in individually, but without FAMLI job protection); anyone without $2,500 in *reported* Colorado wages, which in practice means cash day labor.",
   "**HFWA misses:** federal employees, some railroad workers, and real independent contractors. Its protection depends on the employer following the law (Denver Labor's 2025 cases included sick-pay violations, see).",
   "**FMLA misses:** almost half of workers, and most low-wage workers."
  ],
  "sources": [
   "https://cdle.colorado.gov/sites/cdle/files/info_%236b_rights_and_obligations_under_hfwa_2.27.2026.pdf",
   "https://famli.colorado.gov/individuals-and-families/individuals-and-families-faqs",
   "https://famli.colorado.gov/sites/famli/files/documents/Small-Business-Guide-to-FAMLI-English.pdf",
   "https://www.abtglobal.com/files/Projects/PDFs/2020/whd_fmla2018pb1whoiseligible_studybrief_aug2020.pdf",
   "https://www.bls.gov/news.release/archives/ebs2_09252026.htm"
  ],
  "plain": "Whether you still get paid, and still have a job, when you or someone you love needs care.",
  "how": "**Federal FMLA (1993):** up to 12 weeks of **unpaid**, job-protected leave, but only if you've worked 12 months for a covered employer, put in at least 1,250 hours in the past year, and work at a site with 50+ employees within 75 miles. **Colorado Healthy Families and Workplaces Act (HFWA, 2020):** **paid sick leave**. Workers earn 1 hour for every 30 worked, up to 48 hours a year, from their first day, at employers of **every size**. It can be used for your own or a family member's illness, preventive care, needs after domestic violence or sexual assault, bereavement, and closures due to weather or power/water loss. Retaliation is prohibited. **Colorado FAMLI (voters approved it in 2020; benefits began 2024):** **paid family and medical leave**, an insurance program funded by premiums from wages.",
  "mirrorQ": "If your parent broke a leg tomorrow, how many weeks would the family be paid, and which rule decided it: the injury, or the kind of job?"
 },
 "D-HEALTH": {
  "key": "D-HEALTH",
  "title": "Health care, and what it costs to be uninsured",
  "figures": [
   {
    "text": "Colorado uninsured rate **5.9%** (2025). — Colorado Health Access Survey, Colorado Health Institute.",
    "mark": "ok"
   },
   {
    "text": "Medicaid changes: about **377,000** members subject to work requirements and six-month renewals; **6,000–7,000** immigrant members expected to lose coverage. — HCPF Medicaid fact sheet, 28 Jul 2026 (Colorado Legislative Council).",
    "mark": "ok"
   },
   {
    "text": "Ground ambulance: commercial insurers paid **2.4–3 times Medicare** for common services (2022 data); about **50–60%** of common ambulance claims were **out-of-network**. — CIVHC, Nov 2024. Colorado. **63%** of people with private-employer coverage are in self-funded plans the state can't regulate. — KFF 2024 via CPR, Jul 2025. National.",
    "mark": "care"
   },
   {
    "text": "Denver Health served **271,089** people (1.41 million visits) in 2025, including **13,784** people experiencing homelessness. — Denver Health, *Report to the City 2025*. It projected **$155.5 million** in uncompensated care for 2024; uninsured visits rose from 61,000 (2022) to 75,000 (2023). — Denver7, Sept 2024. Projection; find the 2025 actual in the full Report to the City (Uncompensated Care section, beyond the part read).",
    "mark": "care"
   },
   {
    "text": "A family health plan through work averaged **$26,993** in 2025; the worker paid **$6,850** of it. — KFF, *2025 Employer Health Benefits Survey* (22 Oct 2025). National.",
    "mark": "ok"
   }
  ],
  "misses": [
   "Medicaid misses adults just above 133% FPL (they go to the Connect for Health Colorado marketplace), and from Oct 2026 many lawfully present immigrants. From 2027 it may miss people who are eligible but can't document work hours or keep up with six-month paperwork (HCPF's own warning).",
   "**Cover All Coloradans** keeps children 18 and under and pregnant/postpartum people covered regardless of immigration status. Emergency Medicaid remains for emergencies.",
   "Hospital Discounted Care reaches the uninsured *at hospitals*. It doesn't cover a regular doctor, prescriptions or most ambulance bills.",
   "Ambulance protection misses people in self-funded employer plans, out-of-state plans and the uninsured.",
   "A health plan through work misses people who lose the job, and part-time workers are rarely offered one."
  ],
  "sources": [
   "https://content.leg.colorado.gov/sites/default/files/H.R.%201%20Medicaid%20Eligibility%20Fact%20Sheet.pdf",
   "https://hcpf.colorado.gov/impact",
   "https://hcpf.colorado.gov/colorado-hospital-discounted-care",
   "https://civhc.org/2024/11/27/new-data-shows-high-ambulance-costs-for-coloradans-with-commercial-insurance-compared-to-medicare/",
   "https://www.cpr.org/2025/07/10/insurance-pushback-colorado-laws-surprise-ambulance-bills/",
   "https://www.denverhealth.org/sites/default/files/2026-04/Report-to-the-city-2025.pdf",
   "https://www.denver7.com/news/front-range/denver/denver-health-says-unpaid-health-care-costs-will-soar-to-155-million-this-year",
   "https://www.kff.org/health-costs/report/2025-employer-health-benefits-survey/"
  ],
  "plain": "Whether you have coverage, what happens to the bill if you don't, and where Denver sends people no one else will see.",
  "how": "**Health First Colorado** (Colorado's Medicaid) covers about **1 in 4 Coloradans**. Since the Affordable Care Act expansion, adults 19–64 qualify up to **133% of the federal poverty level** (just over $21,000 a year for one person). *(Federal rules add a 5% income disregard, so this is often quoted as 138%.)* **Changes under the 2025 federal budget law (H.R. 1):** from **1 Oct 2026**, Medicaid eligibility ends for many lawfully present immigrants (refugees, asylees, humanitarian parolees and others; see). From **1 Jan 2027**, expansion adults face **work/community-engagement requirements** (with exceptions for parents and caregivers, some veterans, the medically frail and others) and **six-month renewals** instead of yearly ones. Cost sharing for some expansion adults begins Oct 2028. **Colorado Hospital Discounted Care (HB21-1198):** patients at or below **250% of the poverty level**, insured or not, are billed at state-set discounted rates at hospitals and freestanding ERs. Payment plans are capped at **4%** of gross monthly income for hospital bills (2% per separately billing provider), and the bill counts as **paid in full after 36 payments**. **Uninsured patients are screened automatically** unless they opt out. **Ambulances:** the federal No Surprises Act covers air ambulances, not ground ones. Colorado's state protections reach only **state-regulated plans**. A 2025 bill to extend them to public ambulance services passed unanimously and was vetoed over premium costs. **Denver Health** is the city's safety-net hospital and clinic system.",
  "mirrorQ": "In Denver the hospital is close, and the question is the bill. On this trip, what is the question?"
 },
 "D-BANK": {
  "key": "D-BANK",
  "title": "A bank account",
  "figures": [
   {
    "text": "**4.2%** of U.S. households unbanked (2023); **12.3%** of single-parent households; **11.2%** of working-age disabled households. — FDIC 2023 National Survey. National.",
    "mark": "ok"
   },
   {
    "text": "**94%** of U.S. adults had a bank account in 2025, nearly all adults earning $100,000+ vs. **77%** of those earning under $25,000. — Federal Reserve SHED 2025. National.",
    "mark": "ok"
   }
  ],
  "misses": [
   "Mostly reaches people with ID, steady deposits and a balance high enough to avoid fees."
  ],
  "sources": [],
  "plain": "A safe place to keep money, get paid and build a record. Without one, every check costs a fee and every dollar is cash in a drawer.",
  "how": "Banks set account rules (minimum balances, overdraft fees, ID requirements). The FDIC counts who is left out. Federally insured deposits are protected up to the FDIC limit, a safety net people rarely notice.",
  "mirrorQ": "Where does your family's money sit overnight, and what would it cost to keep it in a jar?"
 },
 "D-SAVINGS": {
  "key": "D-SAVINGS",
  "title": "The $400 test",
  "figures": [],
  "misses": [
   "The other 37%, who would borrow, sell something or not pay. The next key is what borrowing costs them."
  ],
  "sources": [],
  "plain": "Whether a surprise bill can be paid without borrowing.",
  "mirrorQ": "If your family could cover $400 tomorrow, whose decision made that possible?"
 },
 "D-CREDIT": {
  "key": "D-CREDIT",
  "title": "What borrowing costs",
  "figures": [
   {
    "text": "Credit cards at commercial banks: **21.19%** APR on all accounts; **22.36%** on accounts assessed interest (Q3 2026). — Federal Reserve G.19, released 6 Nov 2026. National.",
    "mark": "ok"
   },
   {
    "text": "30-year fixed mortgage **7.11%**; 15-year **6.45%** (week of 12 Nov 2026). — Freddie Mac PMMS. National.",
    "mark": "ok"
   },
   {
    "text": "Payday loans: capped at **36% APR** since 2019, down from an average of about **129%** in 2016. — CPR, Oct 2018. Prop 111 passed with **77.25%** of the vote. — Ballotpedia.",
    "mark": "ok"
   },
   {
    "text": "Compare Peru's microenterprise loans at about 53–95% a year.",
    "mark": ""
   }
  ],
  "misses": [
   "Mortgage rates reach people who can buy a house and qualify. Card rates reach people with a card (credit-card ownership is lower among Black and Hispanic adults, but those who have cards carry a balance more often; SHED 2025). Sources: Colorado Attorney General's Uniform Consumer Credit Code annual reports; PIRG's *State of Small-Dollar Lending in Colorado*."
  ],
  "sources": [
   "https://www.federalreserve.gov/releases/g19/20261106/g19.pdf",
   "https://www.freddiemac.com/pmms",
   "https://ballotpedia.org/Colorado_Limits_on_Payday_Loan_Charges_Initiative_(2018",
   "https://cpr.org/2018/10/15/proposition-111-new-limitations-on-payday-lenders-explained"
  ],
  "plain": "The price of money when you need it now.",
  "how": "The Federal Reserve sets the short-term rate that lenders build on. Lenders price each borrower by credit score, so the people with the smallest safety net pay the most. Colorado capped one corner: **Proposition 111** (2018, effective 1 Feb 2019) limits payday loans to **36% APR** and eliminated the other fees and finance charges on them.",
  "mirrorQ": "The same emergency costs one family 7% and another 22%, or more. What decided which family got which rate?"
 },
 "D-LIFEINS": {
  "key": "D-LIFEINS",
  "title": "If the earner dies",
  "figures": [
   {
    "text": "**52%** of U.S. adults own life insurance (2026). — LIMRA/Life Happens Insurance Barometer. **31%** in households under $50k vs. **71%** at $150k+ (2024 Barometer, via MoneyGeek). Secondary.",
    "mark": "care"
   },
   {
    "text": "Access to employer life insurance (private industry, March 2026): **59%** overall; **28%** of the lowest-paid quarter vs. **87%** of the highest. — BLS. National.",
    "mark": "ok"
   }
  ],
  "misses": [
   "It reaches salaried workers at larger employers. It misses gig, day-labor and most part-time workers, and anyone who loses the job."
  ],
  "sources": [],
  "plain": "Whether the family keeps the house and the school when a paycheck stops for good.",
  "how": "In the U.S., life insurance mostly comes through an employer as a benefit, and keeping it depends on keeping the job. Social Security survivor benefits are the public layer (covered workers only; see).",
  "mirrorQ": "Who in your family is insured, and did anyone choose that, or did it come with the job?"
 },
 "D-HOMEINS": {
  "key": "D-HOMEINS",
  "title": "If the house burns or the hail comes",
  "figures": [
   {
    "text": "**6%** of U.S. homeowners had no homeowners insurance (2025): **3%** of those with a mortgage vs. **13%** of those who owned free and clear. — Federal Reserve SHED 2025, Housing. National.",
    "mark": "ok"
   },
   {
    "text": "Denver homeownership rate **48.8%** (2024). — Data USA (ACS).",
    "mark": "care"
   },
   {
    "text": "Industry surveys (Lemonade, Policygenius) exist but are not neutral.",
    "mark": ""
   }
  ],
  "misses": [
   "Mostly reaches people with a mortgage."
  ],
  "sources": [],
  "plain": "Whether a fire, a hailstorm or a burst pipe means a claim or a catastrophe.",
  "how": "No law requires homeowners insurance, but **mortgage lenders require it**, so the loan builds the safety net in. Families who own outright, often older or lower-income owners, are the ones who go without. Renters insurance is optional and not required by law (some landlords require it in the lease).",
  "mirrorQ": "Your family's bank made sure your house was insured. Who makes sure of that for a family that owns its house outright and has little cash?"
 },
 "D-DISABILITY": {
  "key": "D-DISABILITY",
  "title": "If you can't work anymore",
  "figures": [
   {
    "text": "Average SSDI benefit, disabled workers: **$1,630/month** (Jan 2026, after the 2.8% COLA). SSI federal payment: **$994/month** for an individual (2026). — SSA 2026 COLA fact sheet.",
    "mark": "ok"
   },
   {
    "text": "Access to employer disability insurance (private industry, March 2026): short-term **44%**, long-term **37%**. — BLS. National.",
    "mark": "ok"
   }
  ],
  "misses": [
   "SSDI reaches workers with enough recent **reported** earnings. It misses people who worked off the books or for too few years, which includes many young adults and many people disabled from birth (they turn to SSI's far lower amount). The long wait is a cost of its own."
  ],
  "sources": [],
  "plain": "What replaces a paycheck when a body or mind can no longer do the job.",
  "how": "**SSDI** (Social Security Disability Insurance, 1956): insurance earned through payroll taxes. You need enough recent work credits, and a disability expected to last a year or more that prevents substantial work. **SSI** (Supplemental Security Income): a needs-based federal payment for disabled, blind or older people with very low income and assets, with no work record required. **Employer short- and long-term disability:** a job benefit. **FAMLI** can bridge up to 12 weeks for a serious health condition.",
  "mirrorQ": "If a disability is decided by a form, who helps fill the form, and who waits alone?"
 },
 "D-OLDAGE": {
  "key": "D-OLDAGE",
  "title": "When you're too old to work",
  "figures": [
   {
    "text": "Average retired-worker benefit **$2,071/month** (Jan 2026, after the 2.8% COLA; $2,015 before). — SSA.",
    "mark": "ok"
   },
   {
    "text": "Compare Peru's Pensión 65 at S/350 every two months.",
    "mark": ""
   }
  ],
  "misses": [
   "Reaches people with roughly 10 years of reported work. Misses lifetime informal workers, many caregivers who worked unpaid, and workers without a valid Social Security number, even if payroll taxes were withheld from their pay under another number."
  ],
  "sources": [],
  "plain": "What a person lives on after 65.",
  "how": "**Social Security** (1935) pays retirement benefits based on a lifetime of reported earnings, adjusted yearly for inflation (the COLA). **Medicare** (1965) covers health care at 65; premium-free Part A usually requires about 10 years of covered work.",
  "mirrorQ": "Who in your family will retire on a check, and whose work, like your grandparents' or a nanny's, was never counted toward one?"
 },
 "D-FOOD": {
  "key": "D-FOOD",
  "title": "Food when money runs short",
  "figures": [
   {
    "text": "About **612,700** Coloradans received SNAP each month in FY2025, **10.2%** of the population vs. 12.3% nationally. — USAFacts from USDA FNS data.",
    "mark": "ok"
   },
   {
    "text": "Max SNAP benefit, family of four: **$1,023/month** from 1 Oct 2026. — USDA via *Colorado Politics*, Sept 2026. National (48 states).",
    "mark": "ok"
   },
   {
    "text": "**1,803** schools participate in Healthy School Meals for All; about 382 would have lost free meals without LL and MM. — Chalkbeat Colorado, 4 Nov 2025. MM passed. — Chalkbeat/CBS headlines, 4 Nov 2025.",
    "mark": "care"
   }
  ],
  "misses": [
   "School meals reach every child at a participating school, with no application and no status question. That is a design choice: universal programs carry no stigma and have no door to fall through. SNAP reaches eligible households who apply and keep up with the paperwork; the new work rules raise the paperwork."
  ],
  "sources": [
   "https://usafacts.org/answers/how-many-people-receive-snap-benefits-in-the-us-every-month/state/colorado/",
   "https://www.coloradopolitics.com/2026/09/28/what-to-know-about-snap-increases-starting-oct-1-5/",
   "https://www.chalkbeat.org/colorado/2025/11/04/colorado-proposition-ll-ballot-measure-election-results-2025",
   "https://www.chalkbeat.org/colorado/2025/11/04/colorado-proposition-mm-ballot-measure-election-results-2025/"
  ],
  "plain": "What catches a family between the paycheck and the grocery bill, and what feeds children at school.",
  "how": "**SNAP** (food stamps): a federal benefit run by Colorado counties. The 2025 federal budget law raised the work-requirement age to 64, narrowed the parent exemption to parents of children under 14, removed exemptions for veterans, homeless people and some former foster youth, and moves 75% of administrative costs to states from fiscal 2027. **Healthy School Meals for All:** Colorado voters created it with **Proposition FF (2022)**, free breakfast and lunch for *every* student at participating schools, paid for by limiting tax deductions for households earning over $300,000. It cost more than expected. In Nov 2025 voters passed **Proposition LL** (letting the state keep revenue above the estimate) and **Proposition MM** (more revenue for school meals and SNAP).",
  "mirrorQ": "Colorado decided every child eats lunch without asking about money. What would it mean to decide that about something else?"
 },
 "D-CHILDCARE": {
  "key": "D-CHILDCARE",
  "title": "Who watches the kids while you work",
  "figures": [
   {
    "text": "Colorado unsubsidized center care: infant **$20,978/yr**, toddler **$17,479/yr** (2024 data).",
    "mark": ""
   },
   {
    "text": "UPK: up to **15 hours/week** free (more for qualifying families); families save about **$6,300/year** on average; serving **70%** of age-eligible children. — CDEC, 9 Dec 2025. **44,387** four-year-olds enrolled. — CDEC data via *Colorado Sun*, Feb 2026.",
    "mark": "ok"
   },
   {
    "text": "CCCAP: about **two dozen counties** stopped accepting new enrollments.",
    "mark": ""
   }
  ],
  "misses": [
   "UPK covers every four-year-old for part of the day; a full-time job needs more hours than UPK provides. It misses infants and toddlers, the years when care costs most."
  ],
  "sources": [
   "https://coloradosun.com/2026/02/15/colorado-child-care-unaffordable-out-of-reach-school-families/",
   "https://cdec.colorado.gov/press-release/saving-coloradans-an-average-of-6300-per-year-colorados-universal-preschool-program"
  ],
  "plain": "What it costs to have a job when you have a baby.",
  "how": "Childcare is mostly bought privately. The state helps two ways: **Colorado Universal Preschool (UPK, 2023)**, free hours for every child in the year before kindergarten, and **CCCAP** (Colorado Child Care Assistance Program), a means-tested subsidy run by counties and about 70% federally funded.",
  "mirrorQ": "An infant's care costs about as much as a year at a state college. Who in your family stayed home or paid for it, and what did that cost them?"
 },
 "D-HOUSING": {
  "key": "D-HOUSING",
  "title": "A room you can afford",
  "figures": [
   {
    "text": "About **34%** of Colorado households cost-burdened (**49%** of renters). — Colorado statewide housing needs assessment, Nov 2026, via *Colorado Newsline*.",
    "mark": "ok"
   },
   {
    "text": "Denver metro median rent about **$1,874/month**, **31.9%** of renter income. — ACS 2020–24 via USAFacts.",
    "mark": "ok"
   },
   {
    "text": "**2026 PIT (26 Jan 2026):** Denver **6,411** people, down 12.5% from 7,327 in 2025; **5,893** sheltered, **518** unsheltered. Metro Denver **9,950**. — MDHI via Denver7 and *Colorado Politics*, May 2026. MDHI's full-year data counted **35,601** people in metro Denver, more than three times the one-night count. — *Colorado Politics*. Check the reporting year on MDHI's State of Homelessness report.",
    "mark": "care"
   }
  ],
  "misses": [
   "The PIT counts people in shelters and on the street on one night. It misses doubled-up families, people in motels and anyone avoiding counters, and weather skews it (cold-weather shelters were open that night)."
  ],
  "sources": [
   "https://www.coloradopolitics.com/2026/05/20/annual-count-finds-fewer-homeless-people-in-denver/",
   "https://www.denver7.com/news/local-news/denver-records-decrease-in-overall-homelessness-for-first-time-in-9-years-city-reports"
  ],
  "plain": "Whether rent leaves enough for everything else, and who ends up without a room at all.",
  "how": "Housing prices come from land, zoning, interest rates and wages. Cost-burdened means a household spending 30%+ of income on housing. Homelessness is counted two ways: the **Point-in-Time (PIT) count**, one January night led by the Metro Denver Homeless Initiative (MDHI) for HUD, and MDHI's year-round data, which counts far more people.",
  "mirrorQ": "Who in Denver shares a room because a second one costs too much, and would any count find them?"
 },
 "D-COMMON": {
  "key": "D-COMMON",
  "title": "What Denver shares",
  "figures": [
   {
    "text": "**MY Denver Card:** free access for Denver youth ages 5–18 to all rec centers, outdoor pools and public libraries. — City and County of Denver.",
    "mark": "ok"
   },
   {
    "text": "Universal school meals and UPK are the state's common goods for children. RTD youth fares are also free",
    "mark": ""
   }
  ],
  "misses": [
   "The card covers Denver residents 5–18. Adults pay."
  ],
  "sources": [],
  "plain": "Goods everyone can use without paying at the door.",
  "how": "Cities decide what to fund as common: libraries, parks, recreation centers, pools. Denver added a youth pass that removes the fee.",
  "mirrorQ": "What does Denver share, and what does it leave each family to buy alone?"
 },
 "D-SCHOOL": {
  "key": "D-SCHOOL",
  "title": "Getting to school, and school choice",
  "figures": [
   {
    "text": "Transportation was called the barrier that makes choice illusory for many Denver families (2017). — Denverite; STN. Older.",
    "mark": "care"
   },
   {
    "text": "RTD made youth rides free year-round (2023). — Chalkbeat Colorado, 31 Jul 2023 (headline).",
    "mark": "care"
   }
  ],
  "misses": [
   "Choice is real for families with a car and a flexible schedule. Bus and shuttle service is mostly limited to the home zone. Families with one car and two shift jobs choose from fewer schools."
  ],
  "sources": [
   "https://dpsk12.org/o/transportation/page/schoolchoice-transportation",
   "https://www.chalkbeat.org/colorado/2023/7/31/23814701/rtd-free-youth-rides-denver-school-transportation-pilot"
  ],
  "plain": "Whether a family can actually use the school it chose.",
  "how": "DPS runs open enrollment (SchoolChoice): families may apply to schools outside their neighborhood. Choice depends on transportation. DPS built **Success Express** shuttles in some enrollment zones. RTD (the regional transit agency) has offered free fares to riders 19 and under since a 2023 pilot.",
  "mirrorQ": "How did you get to RJ this morning, and who in your family's schedule made that possible?"
 },
 "D-LADDER": {
  "key": "D-LADDER",
  "title": "Sport, college and the money for both",
  "figures": [
   {
    "text": "Average U.S. family spent **$1,016** on a child's primary sport in 2024, up 46% from 2019. — Aspen Institute Project Play. Soccer **$910** (from $537 in 2019); travel teams $5,000–10,000/yr. — Project Play via KJZZ; ConsumerAffairs. National.",
    "mark": "care"
   },
   {
    "text": "About **half** of Colorado graduates go to college, ten points below the national rate; **28.6%** of low-income graduates earned a credential within four years. — Keystone Policy Center via Chalkbeat, 2024.",
    "mark": "ok"
   },
   {
    "text": "**Colorado Promise:** a refundable tax credit for out-of-pocket tuition and fees after all grants, for up to 65 credit hours at Colorado public colleges. Requires household income of **$90,000 or less**, enrollment within two years of high school, FAFSA or CASFA every year, a 2.5 GPA and 6+ credits a term. Students are enrolled automatically. — Colorado Dept. of Higher Education.",
    "mark": "ok"
   }
  ],
  "misses": [
   "Colorado Promise reaches students who enroll quickly at a public college and file taxes the next year to get the money back. A family has to front the tuition and wait for the refund."
  ],
  "sources": [],
  "plain": "The ladder from talent to opportunity, and who pays for each rung.",
  "how": "Youth sport has moved from school and parish teams to paid club and travel teams, where cost decides who gets seen. College is reached through FAFSA (or **CASFA**, Colorado's state aid application for students who can't file FAFSA), grants and scholarships. **Colorado Promise** (a state tax credit, first available 2024) reimburses tuition and fees left after grants for up to two years.",
  "mirrorQ": "Who paid for the ladder you're on, and who in Denver is as good as you but never got on it?"
 },
 "D-LANGUAGE": {
  "key": "D-LANGUAGE",
  "title": "Getting help in your own language",
  "figures": [
   {
    "text": "**40.8%** of DPS students speak another language at home; **25.8%** of multilingual learners currently receive services; **200+** languages. — DPS Thrives Roadmap Report, 2024.",
    "mark": "ok"
   }
  ],
  "misses": [
   "Interpretation reaches people who know to ask. It misses forms, phone trees and offices that work in English and Spanish only, so speakers of Indigenous languages (K'iche', Mam, Quechua) often get Spanish, a second language for them."
  ],
  "sources": [],
  "plain": "Whether a person has to switch languages to get help.",
  "how": "Language access is a decision institutions make. Federal civil-rights law requires schools and federally funded agencies to provide meaningful access. DPS interprets on request; Denver 311 provides interpreters.",
  "mirrorQ": "In which language is a Denver child tested, and what does the score say about what she knows?"
 },
 "D-DV": {
  "key": "D-DV",
  "title": "Violence at home, and where help is",
  "figures": [
   {
    "text": "Rose Andom Center: **20+** partner agencies under one roof; culturally and linguistically responsive services through partners; **not open 24 hours**. — Rose Andom Center; WomensLaw.org.",
    "mark": "ok"
   }
  ],
  "misses": [
   "Reaches people who can get there during open hours and feel safe with the agencies involved. **Immigration status is a barrier to care:** from 1 Oct 2026, survivors with a pending or approved VAWA petition, and trafficking survivors with a T-visa application, lose Health First Colorado eligibility — HCPF FAQ. ✅"
  ],
  "sources": [],
  "plain": "Where a person goes when home isn't safe.",
  "how": "Denver put help in one building: the **Rose Andom Center** (opened 2016), Colorado's first family justice center. State law also builds safety into work: HFWA sick leave may be used for needs after domestic violence, sexual assault or criminal harassment",
  "mirrorQ": "Denver put help in one building, closed at night. Who knows it exists, and who would walk in?"
 },
 "D-TRAFFICK": {
  "key": "D-TRAFFICK",
  "title": "The job offer, and trafficking",
  "figures": [
   {
    "text": "**267** criminal trafficking cases charged in Colorado, 2006–2022; all but 10 were sex trafficking. — Laboratory to Combat Human Trafficking, *Colorado Project 2023*, via *Colorado Sun*. Labor trafficking is rarely charged here too.",
    "mark": "ok"
   },
   {
    "text": "Colorado HT Hotline calls: **754** (2022), **1,059** (2023), **985** (2024). — Colorado Human Trafficking Council, 2025 report.",
    "mark": "ok"
   }
  ],
  "misses": [
   "Charges reach cases someone recognized. Labor trafficking hides inside the informal work in (fear of deportation, debt, no record of employment). T-visa applicants lose Medicaid from Oct 2026"
  ],
  "sources": [],
  "plain": "When a job offer is a trap.",
  "how": "Colorado criminalizes human trafficking, labor and sexual. The Colorado Human Trafficking Council tracks hotline data. Prosecution depends on someone recognizing and reporting it.",
  "mirrorQ": "Who in Denver takes a job without knowing whether they'll be paid, and who would they tell?"
 },
 "D-WATER": {
  "key": "D-WATER",
  "title": "Lead lines",
  "figures": [
   {
    "text": "Estimated **60,000–64,000** lead lines (revised from 64,000–84,000); more than **36,000** replaced since 2020; no direct cost to the customer. — Denver Water, Lead Reduction Program Year in Review 2025. About **$670 million** program. — Inside Climate News.",
    "mark": "care"
   }
  ],
  "misses": [
   ""
  ],
  "sources": [],
  "plain": "Whether the pipe into the house is safe.",
  "how": "Denver Water decided to replace every customer-owned lead service line at no direct cost to the customer, and to hand out filters in the meantime: a budget that was made to grow.",
  "mirrorQ": "Denver decided its children wouldn't drink lead. Who decides that for the water on this trip?"
 },
 "D-IMMIGRATION": {
  "key": "D-IMMIGRATION",
  "title": "How immigration status changes the safety nets",
  "figures": [],
  "misses": [
   "Mixed-status families, common in the communities several trips visit and in Denver, can have a citizen child covered, a parent not, and a grandparent on a third rule."
  ],
  "sources": [
   "https://www.healthfirstcolorado.gov/frequently-asked-questions/work-requirements/immigrant-eligibility-changes-frequently-asked-questions/",
   "https://content.leg.colorado.gov/sites/default/files/H.R.%201%20Medicaid%20Eligibility%20Fact%20Sheet.pdf",
   "https://www.elsemanarioonline.com/colorado-pioneers-the-nations-first-benefit-recovery-fund-for-undocumented-workers/"
  ],
  "plain": "Which cushions in this doc depend on immigration status. This section is factual: it lists rules, not arguments about them.",
  "how": "Federal law sets most benefit eligibility (Medicaid, SNAP, SSI, Social Security). States can add programs with state money. Colorado has done so in several places. The 2025 federal budget law (H.R. 1) narrowed Medicaid eligibility for many lawfully present immigrants from 1 Oct 2026.",
  "mirrorQ": "Count the cushions under your own family. How many would still be there if one paper changed?"
 },
 "D-DENTAL": {
  "key": "D-DENTAL",
  "title": "Teeth, and the second visit",
  "figures": [
   {
    "text": "Colorado's Medicaid (Health First Colorado) had no yearly limit on adult dental care from 1 July 2023 (before that, **$1,500** a year). — Health First Colorado, Aug 2023.",
    "mark": "ok"
   },
   {
    "text": "From 1 July 2026 a **$3,000** yearly cap is back for adults; children have no cap. — Colorado Dental Association, 2026; DentaQuest provider newsletter, July 2026.",
    "mark": "ok"
   },
   {
    "text": "Colorado kids at schools with lower family incomes have more untreated tooth decay than kids at higher-income schools. — State health department screening via Colorado Health Institute (2011–12). Old.",
    "mark": "care"
   }
  ],
  "misses": [
   "Children on Medicaid are covered fully, and adults on Medicaid up to the cap.",
   "It misses adults whose income is just above Medicaid's line and who have no dental plan, and anyone who can't take a second day off work for a second appointment."
  ],
  "sources": [
   "https://www.healthfirstcolorado.gov/2023/08/no-annual-benefit-limit-for-adult-dental-care/",
   "https://cdaonline.org/?p=148223",
   "https://coloradohealthinstitute.org/research/new-survey-results-colorados-children-and-oral-health"
  ],
  "plain": "Whether a cavity gets filled, and whether you can come back for the rest.",
  "how": "Dental care mostly sits outside medical insurance: separate plans, separate caps. Colorado's Medicaid covers dental care for children with no yearly cap. For adults, the legislature removed the old $1,500 yearly cap on 1 July 2023, then, under budget pressure, set a new **$3,000** yearly cap from 1 July 2026. Cover All Coloradans (coverage for children and pregnant people whatever their immigration status) has its own smaller dental cap.",
  "mirrorQ": "Who in Denver puts off the second dental appointment, and what decides whether they can come back?"
 },
 "D-DISCRIM": {
  "key": "D-DISCRIM",
  "title": "Being treated differently for how you look or speak",
  "figures": [
   {
    "text": "The Colorado Civil Rights Division investigates discrimination complaints about jobs, housing and public places (stores, restaurants, services) under the Colorado Anti-Discrimination Act. — ccrd.colorado.gov.",
    "mark": "ok"
   }
  ],
  "misses": [
   "It reaches people who know the office exists, can describe what happened in writing, and file in time.",
   "It misses treatment that never reaches a decision anyone can point to."
  ],
  "sources": [
   "https://ccrd.colorado.gov/discrimination"
  ],
  "plain": "Where a person in Colorado can go when a job, a landlord or a store treats them differently because of race, national origin or language.",
  "how": "The Colorado Civil Rights Division investigates discrimination complaints in jobs, housing and places open to the public.",
  "mirrorQ": "Where in Denver does someone get treated differently for how they look or speak, and where would they go to report it?"
 },
 "D-UNPAID": {
  "key": "D-UNPAID",
  "title": "Whose work counts",
  "figures": [],
  "misses": [
   "Unpaid work is counted only by surveys, and it earns no Social Security credit (see Old age)."
  ],
  "sources": [],
  "plain": "Who cooks, cleans and cares for children and elders at home, without pay.",
  "how": "No law assigns housework. Paid leave and childcare (see those pages) decide how much of it can be shared or paid for.",
  "mirrorQ": "Who does the *woman's job* in your house, and what would it cost to pay someone to do it?"
 },
 "D-ISOLATION": {
  "key": "D-ISOLATION",
  "title": "Lonely in a crowd",
  "figures": [
   {
    "text": "About half of U.S. adults say they have felt lonely. — U.S. Surgeon General, *Our Epidemic of Loneliness and Isolation* (May 2023), via NPR and AP. National.",
    "mark": "ok"
   }
  ],
  "misses": [
   "Not a program; a condition. Shared places and goods (see What Denver shares) are one city answer."
  ],
  "sources": [
   "https://www.npr.org/2023/05/02/1173418268/loneliness-connection-mental-health-dementia-surgeon-generalamerica.html"
  ],
  "plain": "Why greeting a stranger can feel strange here.",
  "how": "Cities shape how often people meet: car commutes, private yards, separate schedules, fewer shared places. The U.S. Surgeon General issued an advisory on it in 2023.",
  "mirrorQ": "What is one place in your week where you could greet the same person twice?"
 }
};
