/* Memphis additions, 30 Nov 2026 (hand-written, NOT generated: tools/packet2js.py never touches this file).
   Loaded right after trips/memphis.js. Adds, for every Memphis barrier, a "Look closer" sequence
   (See -> Hear -> Behind it -> Feel it) so students can hear behind what they see and feel beyond what they hear;
   adds three barriers (race and policing; HIV, chronic illness and prevention money; getting around and the cold);
   adds "In their own words" links to local investigative reporting (b.reporting) on barriers 1 to 8 and 11, 12 and 13 (3 to 8 added 14 Dec 2026);
   and adds the reflection "Thrown away" (lab key PICKUP).
   Rules kept: every number has a source, a mark and a link; no quotations from anyone; no named private people;
   "Hear" lines describe what someone might mention without being asked, never words put in a real person's mouth.
   If these barriers are later written into the research packet, the guard below skips any that already exist. */
(function(){'use strict';
var T=window.TRIPS&&window.TRIPS.memphis;if(!T)return;
T.classTools=true; /* class tools (copy lines, single-answer copies, See it sets, before-the-trip view): Memphis only for now */
T.preNote='You travel with **Serve901**, a program of the Memphis nonprofit **City Leadership**. It plans each group’s week with local organizations.';
function N(text,src,url,mark,note){return {text:text,src:src,url:url,mark:mark||'ok',note:note||''}}

/* ---------- Look closer: for the ten existing barriers (facts drawn only from each barrier's own number cards) ---------- */
var LAYERS={
 'The eviction docket':{
  see:'Rows of large apartment complexes along the main roads. Many are owned by companies far from Memphis.',
  hear:'Someone may mention moving again, staying with a cousin for a while, or a landlord who took them to court. Most people will not use the word eviction.',
  behind:'In 2025, 27,658 eviction cases were filed in Shelby County. The 100 complexes that filed the most account for about a third, and none of them is owned by a single person. A filing stays on a record whether or not the family is actually evicted.',
  feel:'If your family’s name went on a court list because rent was a week late, how would you feel the next time you applied for an apartment, or the next time rent was due?'},
 'No bed tonight':{
  see:'People resting in parks, at bus stops or under overpasses. Lines outside the places that offer a shower, a meal or a bed for the night.',
  hear:'Someone may mention where they slept, being told to move along, or the work they did before. Never ask how someone became homeless; listen to what they choose to tell you.',
  behind:'Since 2022, camping on public land in Tennessee can be a Class E felony, with up to six years in prison and a $3,000 fine. A felony record then follows a person to every job application. Most of the help that exists is run by churches and nonprofits.',
  feel:'Where would you sleep tonight if every bench, park and underpass could give you a record? How would you stay rested enough to look for work in the morning?'},
 'The district line':{
  see:'School buildings across the city: how old they are, their windows, their roofs, and how many are closed.',
  hear:'A teacher, a parent or a child may mention a school that closed or merged, or a long ride to the school that is left.',
  behind:'In 2013 the city and county schools merged. Within a year six suburbs left, as Tennessee law allows without the approval of the district they leave. Memphis–Shelby County Schools lost about 9% of its students in a decade and faces more than $1 billion in building repairs.',
  feel:'What would it say to you if your neighborhood school closed, and you learned that families with more money had drawn their own district line years before?'},
 'Water underneath, air above':{
  see:'Tap water that comes from deep under the city. In South Memphis: smokestacks, power lines and industrial sites close to homes and schools.',
  hear:'Someone may mention asthma, a bad-air day or the new data center. In Boxtown, people may talk with pride about the neighbors who stopped a pipeline.',
  behind:'Most of Memphis’s water is more than 2,000 years old, protected by a clay layer with 36 suspected and 6 known breaches. A crude-oil pipeline was routed through Boxtown and over a breached well field until neighbors stopped it in 2021. The Colossus AI center can use up to 1 million gallons of city water a day.',
  feel:'If your little sister’s school sat downwind of a plant nobody on your street voted for, what would you want the people who approved it to know?'},
 'The map drawn earlier':{
  see:'In Orange Mound and Binghampton: shotgun houses, churches, vacant lots, and a high school building that stood empty for decades.',
  hear:'Someone may talk with pride about a neighborhood Black families built and owned, and about the stores and neighbors that used to be there.',
  behind:'Orange Mound, platted in 1890, was one of the first communities in the U.S. built by and for African Americans. Binghampton was redlined in the 1930s. In 2025 a city survey counted 173 vacant lots in a 106-acre part of Orange Mound.',
  feel:'What would it feel like to grow up on a street your great-grandparents built, and hear visitors call it a bad neighborhood?'},
 'Pay with no safety net':{
  see:'Warehouses, fast-food counters, hospitals and hotels downtown: the jobs that keep a city running.',
  hear:'A worker may mention a second job, a shift they could not miss, or a sick child left with a neighbor.',
  behind:'Tennessee has no state minimum wage, so $7.25 an hour applies, and Memphis is not allowed to set a higher one. The state did not expand Medicaid, and there is no state paid sick leave.',
  feel:'If staying home with a feverish child meant losing a day of pay you needed for rent, what would you choose, and how would you feel about it either way?'},
 'Food':{
  see:'Corner stores and dollar stores on the main roads, lines at food pantries, and how far it is to a full grocery store.',
  hear:'Someone may mention taking two buses for groceries, or the last days of the month when the money runs out.',
  behind:'In parts of Memphis the nearest full grocery store is a bus ride away, so families buy from corner and dollar stores or rely on pantries. The most SNAP pays a family of four is $1,023 a month from October 2026, the same in Tennessee and Colorado.',
  feel:'Plan your family’s food for a week if the only store you could walk to sold chips, soda and canned goods. What would you miss first?'},
 'Starting over':{
  see:'Families new to the city at a bus stop, a clinic or a school office, with their papers in a folder and a child translating for a parent.',
  hear:'A parent may mention the work they did before, or a relative still waiting abroad. Let people tell what they choose; never ask what they survived.',
  behind:'Refugees arrive after years of screening, with a few months of help. In January 2025 refugee travel was frozen, and the ceiling for fiscal 2026 was set at 7,500 people for the whole country.',
  feel:'If you had been a nurse or an engineer at home, and the first job you could take was a night warehouse shift, what would you want your new neighbors to see in you?'},
 'Papers':{
  see:'The forms: a job application, a lease application, a clinic intake. Each one asks about records or documents.',
  hear:'Someone may mention a job they did not get after a background check, or a clinic at a church that helped clear an old record.',
  behind:'A criminal record or an eviction filing is public in Tennessee and appears on job and apartment applications. The county clerk runs free expungement clinics in churches.',
  feel:'How would you live with one mistake from ten years ago showing up every time you asked for a chance?'},
 'What a loan costs':{
  see:'Title-loan and check-cashing storefronts along the main roads.',
  hear:'Someone may mention a car that broke down, a loan against their car title, or a payment they keep renewing.',
  behind:'Tennessee allows car-title loans at up to 2% interest a month plus a fee of up to 20% of the loan, every 30 days. Borrow $500 to fix a car and each renewal can cost $110 while the $500 is still owed (our arithmetic).',
  feel:'If the car were your only way to get to work and the only thing you could borrow against, how would it feel to pay to renew every month and still owe the whole amount?'}
};
function bare(s){return String(s||'').replace(/\*/g,'')}
T.barriers.forEach(function(b){var k=Object.keys(LAYERS).filter(function(x){return bare(b.title).indexOf(x)===0})[0];if(k&&!b.layers)b.layers=LAYERS[k]});

/* ---------- three new barriers ---------- */
var DOJ='https://www.justice.gov/crt/media/1379106/dl';
var NEW=[
{title:'Stopped and watched — race, police, cameras and the vote',
 rule:'**A barrier explains a place. It never explains one family.** If someone you meet has been stopped, arrested or hurt, this page cannot tell you why. Do not guess.',
 layers:{
  see:'Police cars, National Guard members downtown, and cameras on poles at intersections.',
  hear:'Someone may mention, without being asked, being pulled over again, or a son or brother who was. Someone may say they no longer call the police. Listen; do not ask for the story.',
  behind:'Between January 2018 and August 2023, Memphis police reported 866,164 traffic stops in a city of about 630,000 people. The Justice Department found that unlawful stops and force fell most on Black Memphians, then withdrew those findings in 2025. When the city limited stops for minor violations, the state voided the limit. In 2026 the state split the city’s congressional district in three.',
  feel:'What would it do to you to be stopped every few months on the way to work, never knowing which stop would go wrong? What would you teach your younger brother before he started driving?'},
 plain:'Memphis is a majority-Black city. For years its police relied on flooding neighborhoods with traffic stops, and a federal investigation found that Black Memphians bore the most unlawful stops, searches and force. When the city tried to limit stops for minor violations, the state overrode it. Now thousands of cameras and a federal task force watch the city, and in 2026 the state divided its congressional district in three. Many decisions about how Memphis is policed and represented are made outside Memphis.',
 oneDay:'a young man driving to his warehouse shift is pulled over for a dim tag light for the third time this year; he is late again, and he has learned to keep both hands on the wheel.',
 chain:['a policing strategy that floods neighborhoods with traffic stops to fight violent crime',
  'stops for minor violations (a tag light, a tinted window) leave officers wide discretion',
  'Black drivers are stopped, searched and handled more harshly than white drivers doing the same things (Justice Department, December 2024)',
  'in January 2023 officers in a specialized unit beat Tyre Nichols after a traffic stop, and he died',
  'the city limits minor-violation stops in 2023; the state voids the limit in 2024; the federal findings are withdrawn in 2025',
  'cameras, a federal task force and new district lines arrive, decided mostly in Nashville and Washington'],
 who:'**Who decided:** the Memphis Police Department chose its stop strategy; the Tennessee General Assembly and the governor voided the city’s limit on minor stops (2024) and redrew the congressional map (2026); the U.S. Justice Department investigated, issued findings and then withdrew them; the President created the Memphis Safe Task Force (2025). **Who gains:** supporters say residents gain safety from violent crime, and point to falling crime numbers. **Who pays:** Black drivers stopped for minor violations; voters whose district was split; immigrant families caught in the task force’s arrests.',
 contested:'Whether the 2025–26 drop in crime came from the federal task force: the White House credits it, while Memphis police had already reported overall crime at a 25-year low, and murders at a six-year low, days before the task force was created. Whether cameras reduce crime: a 2021 newspaper analysis found crime rose through a decade of camera growth; police point to falling crime downtown since 2025. Whether the new congressional map is legal: lawsuits were filed in 2026. Weigh the claims yourself.',
 nlb:'Nature: nothing. Luck: which officer, which night. **Built:** the stop strategy, the state override, the camera network, the district lines.',
 doing:'Tyre Nichols’s family, civil rights groups and local organizers pushed the city’s Driving Equality Act in 2023; in its first eight months, stops for the targeted minor violations fell by about half, until the state voided it. The NAACP and other groups challenge the new congressional map in court. MLK50 and the Daily Memphian investigate police and camera spending. The National Civil Rights Museum, at the Lorraine Motel, keeps the long history in view.',
 denver:'Denver sends a mental-health clinician and a paramedic, not police, to some 911 calls (the STAR program); a Stanford study of its 2020 pilot found reports of the targeted low-level crimes fell 34%, with no rise in serious crime. In May 2025 the Denver City Council voted unanimously against extending its license-plate camera contract over fears about who could see the data; the city later moved to a new vendor and proposed cutting its cameras from 111 to 50. Colorado’s congressional districts are drawn by an independent commission rather than by the legislature.',
 denverKeys:[],
 mirrorQ:'Who decides how your neighborhood in Denver is policed and watched, and how your vote is counted? Could your state override your city the way Tennessee overrode Memphis?',
 numbers:[
  N('Memphis police reported **866,164 traffic stops** between January 2018 and August 2023, in a city of about 630,000 people. Drivers were cited or arrested in at least 296,685 of them, mostly for minor infractions.','U.S. Department of Justice, *Investigation of the Memphis Police Department*, executive summary (4 Dec 2024)',DOJ),
  N('The Justice Department found that MPD uses excessive force, conducts unlawful stops, searches and arrests, and **unlawfully discriminates against Black people**: Memphis is majority-Black, but Black people disproportionately experience these violations.','U.S. Department of Justice (4 Dec 2024)',DOJ),
  N('**21 May 2025:** the Justice Department closed the investigation and retracted its findings.','Tennessee Lookout (21 May 2025)','https://tennesseelookout.com/2025/05/21/department-of-justice-scraps-memphis-police-investigation/'),
  N('**April 2023:** the Memphis City Council unanimously passed the Driving Equality Act, ending stops for minor violations such as a broken brake light. Memphis modeled it on a Philadelphia law; in Philadelphia, stops for the covered violations fell **54%** in the law’s first eight months.','WHYY (Apr 2023), citing the Defender Association of Philadelphia','https://whyy.org/articles/driving-equality-act-traffic-stop-laws-black-drivers-memphis','care','The 54% is Philadelphia’s figure, not Memphis’s.'),
  N('**28 March 2024:** the governor signed a state law that blocks local limits on traffic stops; Memphis’s ordinance became null and void.','AP via PBS NewsHour (28 Mar 2024)','https://www.pbs.org/newshour/politics/tennessee-gov-lee-signs-bill-to-undo-memphis-traffic-stop-reforms-after-tyre-nichols-death'),
  N('SkyCop: about **2,100** police cameras, costing more than $10 million since 2010. An analysis found crime rose **57%** over that decade and cameras played a role in very few investigations.','Daily Memphian (18 Nov 2021)','https://dailymemphian.com/article/25348/memphis-skycops-investigation-crime-up-over-decade'),
  N('Connect Memphis: more than **10,000** private security cameras are registered with police, who can ask the owner for video. Nearly 1,700 are integrated, which lets police see the camera’s feed.','WREG News Channel 3, via Yahoo; Daily Memphian (Dec 2023)','https://www.yahoo.com/news/mpd-introduces-camera-based-crime-222031987.html','care','The police department’s own count.'),
  N('**April 2025:** a Downtown Command Center opened that watches more than 300 cameras in real time, including AI-powered cameras. Police reported downtown crime fell more than 55% in its first year.','Memphis Flyer, citing MPD (2026); Daily Memphian (24 Apr 2025)','https://www.memphisflyer.com/what-the-flock/','care','The crime figure is the police department’s own.'),
  N('**15 Sept 2025:** a presidential memorandum created the Memphis Safe Task Force, with federal agents and the Tennessee National Guard. By 15 Sept 2026 it reported **12,747 arrests**.','The White House (Sept 2026)','https://www.whitehouse.gov/releases/2026/09/president-trump-promised-to-make-memphis-safe-again-one-year-later-the-numbers-prove-it/','ok','The task force’s own count.'),
  N('The task force’s first months brought hundreds of immigration arrests, a sixfold increase.','NPR (27 Jul 2026)','https://npr.org/2026/07/27/nx-s1-5896284/national-guard-memphis-immigration-task-force','care'),
  N('On 9 September 2025, six days before the task force was created, Memphis police reported overall crime at a 25-year low and murders at a six-year low.','Memphis Police Department (9 Sep 2025)','https://www.memphispolice.org/?p=5013','care','The police department’s own figures.'),
  N('**7 May 2026:** the legislature enacted a new congressional map that splits Memphis, and Tennessee’s only majority-Black district, into **three** districts. The new 9th District runs about 200 miles east from Memphis before turning north toward the Nashville suburbs.','AP via WTOP (May and Aug 2026)','https://wtop.com/national/2026/08/a-new-tennessee-congressional-map-that-splits-memphis-is-making-its-debut-in-the-states-primary/'),
  N('Denver STAR pilot (June–Dec 2020): reports of the targeted low-level crimes fell **34%**, about 1,400 fewer, with no detectable effect on serious crime.','Dee and Pyne, *Science Advances* (2022)','https://pmc.ncbi.nlm.nih.gov/articles/PMC9176742'),
  N('Denver’s license-plate cameras would drop from **111 to 50** under the replacement contract.','Axios Denver (11 Mar 2026)','https://www.axios.com/local/denver/2026/03/11/new-axon-contract-details')]},

{title:'Living with illness — HIV, chronic disease and who pays for prevention',
 rule:'**A barrier explains a place. It never explains one family.** If someone you meet is sick, this page cannot tell you why or with what. Do not guess.',
 layers:{
  see:'Clinics, pharmacies and church health fairs. Most illness cannot be seen.',
  hear:'Someone may mention a clinic appointment, a prescription that ran out, or a bus they missed to get there. Most people will not name an illness, and you should never ask.',
  behind:'In 2023, 352 people in Shelby County were newly diagnosed with HIV, and from 2018 to 2023 new cases among 15- to 19-year-olds rose 40%. Tennessee turned down federal HIV prevention money in 2023, and federal cuts in 2025 took a $4 million grant. Across Shelby County, expected life spans run from 65.3 to 84.6 years depending on the neighborhood.',
  feel:'What would it take for you to take one pill every day for the rest of your life, if the pharmacy were two buses away and you could not tell your boss why you needed the afternoon off?'},
 plain:'Memphis has one of the highest rates of new HIV diagnoses of any large U.S. metro area, and the rate among teenagers has been rising. With daily medicine, HIV is now a manageable illness, but staying on that medicine takes a doctor, a pharmacy, a ride and a way to pay: the same things that decide how people live with diabetes and high blood pressure. Who pays for testing and prevention has swung between Nashville and Washington. In one county, where you live can mean nearly 20 fewer years of life.',
 oneDay:'a young mother newly diagnosed with HIV has a clinic appointment across town; the bus comes once an hour, and there is no one to watch her toddler.',
 chain:['HIV spreads fastest where testing, prevention medicine (PrEP) and treatment are hardest to reach',
  'many working adults in Tennessee have no insurance because the state did not expand Medicaid (Barrier 6)',
  'prevention money depends on who controls it: the state turned down CDC funds in 2023, the CDC rerouted some, then federal cuts in 2025 removed more',
  'clinics and nonprofits scramble to keep testing going',
  'a diagnosis comes late, and getting to care depends on a bus that comes once an hour (Barrier 13)',
  'the same gaps shape diabetes, asthma and high blood pressure, and how long people live, neighborhood by neighborhood'],
 who:'**Who decided:** the governor and the state Department of Health turned down CDC HIV prevention funds in 2023 and replaced part of them with state money, gaining control over which groups receive it; the CDC and Congress decide federal grants, which were cut in 2025; the General Assembly decided not to expand Medicaid. **Who gains:** taxpayers in the short run, and state officials, in control over which organizations are funded. **Who pays:** young Black Memphians and gay men, who carry the highest new-infection rates; clinics and nonprofits that lose staff; families who find out late.',
 contested:'State officials said state money would keep prevention at the same level, and pointed to fewer new cases in 2023 by the state’s own count (329, down from 358); federal data counted 352 in 2023, and advocates point to the rise among teens. Shelby County also left more than $3 million of federal HIV money unspent over five years: the state blamed county understaffing, and the county blamed slow state contracts. Counts differ by source and year, so check which one you are reading.',
 nlb:'Nature: a virus, and the body’s response to it. Luck: who you meet, when you get tested. **Built:** who pays for testing and medicine, who gets insurance, how far the clinic is by bus.',
 doing:'**Hope House** began in 1995 with child care so mothers living with HIV could go to the doctor, and now offers child care, counseling, housing help, a pantry and free HIV testing. **Friends For Life** and the health department’s **End HIV 901** campaign push testing. A success story with the science behind it: medicine that keeps HIV from passing from a mother to her baby has made it rare for babies to be born with HIV, so Hope House now serves mostly adults.',
 denver:'Colorado expanded Medicaid, so a working adult can be covered up to 133% of the poverty line (Barrier 6). Colorado reported 7.5 new HIV diagnoses per 100,000 people in 2022. Within Colorado, Denver has by far the highest rate of new HIV cases, so the same pattern of cities, young people and harder access to care shows up at home.',
 denverKeys:['D-HEALTH'],
 mirrorQ:'Who in Denver decides how far a person has to travel for an HIV test or a refill? Which Denver neighborhoods are farthest from care by bus?',
 numbers:[
  N('Memphis has the **second-highest** rate of newly diagnosed HIV cases among large U.S. metro areas, after Miami.','Daily Memphian (2023)','https://dailymemphian.com/article/36940/shelby-county-health-department-free-hiv-testing-2023'),
  N('**352** people in Shelby County were newly diagnosed with HIV in 2023 (338 in 2022; 258 in 2017).','MLK50, from federal data (2025)','https://mlk50.com/?p=32013'),
  N('New HIV diagnoses in Shelby County: **38.6** per 100,000 people in 2023. Tennessee as a whole: **12.7**.','Tennessee Department of Health, *Tennessee HIV Epidemiological Profile* (Oct 2025)','https://www.tn.gov/content/dam/tn/health/program-areas/hiv/Tennessee-HIV-Epidemiological-Profile.pdf','ok','County, not city: Memphis is most of Shelby County.'),
  N('United States: **13.7** new HIV diagnoses per 100,000 people aged 13 and older (2023).','CDC, HIV Surveillance Report (2023 data)','https://stacks.cdc.gov/view/cdc/177771/cdc_177771_DS1.pdf'),
  N('Colorado: **7.5** new HIV diagnoses per 100,000 (2022).','Colorado Department of Public Health and Environment, *HIV in Colorado* (2022)','https://spl.cde.state.co.us/artemis/heserials/he1946015internet/he19460152022internet.pdf'),
  N('From 2018 to 2023, HIV rates in Shelby County rose **36%** overall and **40%** among 15- to 19-year-olds.','Tennessee Department of Health and Shelby County Health Department, via Memphis Flyer (2024)','https://www.memphisflyer.com/?p=25141013'),
  N('**Jan 2023:** Tennessee said it would turn down nearly **$9 million** a year in CDC funds for HIV prevention and monitoring from 31 May 2023, including a grant of about $2.1 million a year for Shelby County. The CDC later routed some of the money directly to local groups.','Health Affairs (May 2023); Commercial Appeal (2023)','https://www.healthaffairs.org/do/10.1377/forefront.20230504.898436/'),
  N('**2025:** Tennessee lost a **$4 million** federal HIV prevention grant, about half of all federal dollars for HIV prevention and treatment in the state, in CDC cuts.','Institute for Public Service Reporting Memphis, via Tennessee Lookout (16 Jul 2025)','https://tennesseelookout.com/2025/07/16/loss-of-4m-grant-threatens-hiv-prevention-efforts-in-tennessee/'),
  N('Shelby County left more than **$3 million** of **$8.6 million** in CDC HIV prevention funds unspent over five years (2019–2023).','Tennessee Lookout (12 Sep 2024)','https://tennesseelookout.com/2024/09/12/shelby-county-a-hotspot-for-hiv-forfeited-3m-in-federal-hiv-funding/'),
  N('Life expectancy across Shelby County’s census tracts runs from **65.3** years near Presidents Island to **84.6** years in Collierville. In one pocket of Binghampton it is about **66**.','Daily Memphian, from CDC small-area estimates for 2010–2015 (2023)','https://dailymemphian.com/article/34997/shelby-county-life-expectancy-impacted-safety-housing-income-environment'),
  N('Hope House began in 1995 with short-term child care so mothers living with HIV could go to the doctor, and grew into a social-services agency for men, women and children.','High Ground News, via Tri-State Defender','https://tri-statedefender.com/?p=172819'),
  N('Hope House offers day care, preschool and play therapy for children, and support groups, counseling, housing help and a food pantry for adults.','Cause IQ (2023 filings)','https://causeiq.com/organizations/hope-house-day-care-center,621579024','care'),
  N('With treatment that prevents passing the virus from mother to baby, very few children are now born with HIV; Hope House serves more than 430 adults with HIV.','Hope House, in Focus Mid-South','https://focuslgbt.com/?p=11647','care')]},

{title:'Getting there — buses, ice and a city built for cars',
 layers:{
  see:'Bus stops: is there a shelter, a bench, a posted schedule? How many buses pass in an hour? On a cold or rainy day, who is still standing at the stop?',
  hear:'Listen for time: how long a trip took, how many buses, who gave someone a ride, the bus that never came.',
  behind:'Memphis went from 155 buses in service in 2000 to 54 in 2025, and from 10.4 million rides in 2013 to 2.9 million in 2024. Most routes now come once an hour on weekdays and every two hours on Sundays. In the January 2026 storm the city had 15 plows for 6,800 lane miles, most side streets are never treated, and the city’s schools stayed closed until 9 February.',
  feel:'Count your own week in bus time. If every errand meant an hour of waiting each way, which would you drop first: the doctor, the grocery store, church, or a visit to your grandmother?'},
 plain:'Memphis is spread out and built for cars, and about one household in eight has none. The bus system has shrunk for two decades: fewer buses, fewer routes, most of them once an hour. Ice and snow are rare, but the city has few plows, does not treat most side streets, and its water pipes are not built for deep freezes. In January 2024 so many pipes broke that the whole city had to boil its water for five days. For a family without a car, a bus that does not come or a week of ice can mean a missed shift, a missed appointment, an empty refrigerator.',
 oneDay:'a home health aide waits in 25-degree wind for a bus that never comes; when she arrives late a third time, the agency cuts her hours.',
 chain:['the city and its suburbs grew outward, around cars',
  'transit funding fell for two decades, and buses broke down without replacements',
  'service shrank and became unreliable, so ridership fell, and so did the case for funding it',
  'the people still riding are mostly the people with no other way',
  'rare but harsher winter storms hit a city with few plows, pipes not built for deep cold, and side streets that are never treated',
  'a missed bus or an iced-in week becomes a missed shift, a missed dose, a late rent payment (Barrier 1)'],
 who:'**Who decided:** the City of Memphis and the MATA board set the transit budget and the routes, and the city decides how many plows to own and which streets to treat; MLGW, the city’s utility, maintains the water system. **Who gains:** taxpayers, who spend less on buses, and on plows that sit idle most winters. **Who pays:** households without a car; home health aides and early-shift hospital and warehouse workers; older residents; people with disabilities.',
 contested:'How much to spend on equipment for storms that may come once a year: after the January 2026 storm the city said it was looking into buying more plows. Whether MATA can rebuild: a 2025 plan puts repaired buses back on the busiest routes, but the city appointed a trustee to run the agency, and riders dispute proposed 2026 changes.',
 nlb:'Nature: ice and cold. Luck: which shift, which bus, which street. **Built:** how many buses run, how many plows exist, which streets get salted, how the pipes were laid.',
 doing:'The **Memphis Bus Riders Union** and **Citizens for Better Service** organize riders and speak at MATA board meetings. In 2024, MLGW crews repaired about 70 broken water mains and restored full pressure within 72 hours. In 2025 MATA began putting repaired buses back on its ten priority routes. During storms the Hospitality Hub runs warming centers, and MATA arranges rides to them.',
 denver:'In 2016, 9.4% of Denver households had no vehicle, against 12.5% in Memphis. Denver keeps 70 large plows for about 2,050 lane miles of main streets, and in big storms sends pickup-truck plows down about 1,260 center lane miles of residential streets. Denver expects snow every winter, and its streets, schools and budget are planned around it.',
 denverKeys:['D-SCHOOL'],
 mirrorQ:'Who at your school gets there without a car? Which Denver neighbors would lose the most if RTD cut the route near them?',
 numbers:[
  N('Fixed-route buses in service: **155** in 2000, **54** in 2025. Rides: more than **10.4 million** in 2013, **2.9 million** in 2024.','Think Tennessee, *Transit at a Crossroads* (Aug 2025)','https://www.thinktennessee.org/wp-content/uploads/2025/08/thinktn-aug-2025_transit-at-a-crossroads-memphis-transit-research-report.pdf'),
  N('From 2005 to 2023, Memphis transit service was cut **39%** and ridership fell **80%**.','Think Tennessee (Aug 2025), from the National Transit Database','https://www.thinktennessee.org/wp-content/uploads/2025/08/thinktn-aug-2025_transit-at-a-crossroads-memphis-transit-research-report.pdf'),
  N('**Nov 2024:** MATA cut its bus routes from **23 to 18**.','MATA, 2024 fall service change','https://matatransit.com/assets/2/15/2024_Fall_Service_Change_Press_Release_1.pdf'),
  N('In the restructured system, most routes run every **60 minutes** on weekdays and Saturdays and every **120 minutes** on Sundays; the top five routes, including the 42 Crosstown, run every 30 minutes on weekdays.','MLK50 (Oct 2024)','https://mlk50.com/?p=29923','care','The plan as approved; check MATA for the current schedule.'),
  N('Households with no vehicle: Memphis **12.5%**, Denver **9.4%** (2016).','Governing, from Census Bureau estimates','https://www.governing.com/gov-data/car-ownership-numbers-of-vehicles-by-city-map.html','ok','An older figure; check the newest Census numbers yourself.'),
  N('About 90% of Memphis bus riders are Black, and 60% have incomes of $18,000 or less.','Memphis Bus Riders Union, via Smart City Memphis (2016)','https://www.smartcitymemphis.com/2016/12/creating-a-transit-plan-that-reduces-poverty/','care','Old, and from an advocacy group.'),
  N('**Jan 2024:** in a deep freeze, pipes and about 70 water mains broke; MLGW told all its customers, more than 600,000 people, to boil their water, and the advisory lasted **five days**. It was the fourth winter storm to hit Memphis since 2021.','AP (Jan 2024); ABC News (24 Jan 2024)','https://wtop.com/national/2024/01/memphis-utility-lifts-boil-water-advisory-after-5-days'),
  N('Memphis has **15** plows for **6,800** lane miles of streets, 330 of them on priority snow routes.','Daily Memphian (Jan 2026)','https://dailymemphian.com/article/59382/city-of-memphis-may-buy-more-plows'),
  N('Because of limited resources, residential streets are not treated during most winter weather events.','City of Memphis, winter weather page','https://memphistn.gov/snow-ice/'),
  N('**Jan 2026:** up to 6 inches of snow and sleet with extreme cold; city crews used 2,562 tons of salt on 1,816 lane miles. Memphis–Shelby County Schools reopened on **9 February**.','City of Memphis, winter weather update (Feb 2026); Daily Memphian (Feb 2026)','https://memphistn.gov/wp-content/uploads/2026/02/Winter-Weather-update.pdf'),
  N('Denver: **70** large plows for about **2,050** lane miles of main streets; a residential program covers about 1,260 center lane miles with pickup-truck plows.','Denver DOTI, Snow Removal','https://denvergov.org/Government/Agencies-Departments-Offices/Agencies-Departments-Offices-Directory/Department-of-Transportation-and-Infrastructure/Programs-Services/Snow')]}
];
NEW.forEach(function(b){var head=bare(b.title).split(' — ')[0];if(!T.barriers.some(function(x){return bare(x.title).indexOf(head)===0}))T.barriers.push(b)});

/* sources tab */
T.sources.push({h:'Police, health and getting around (added 30 Nov 2026)',items:NEW.reduce(function(a,b){b.numbers.forEach(function(n){if(n.url&&!a.some(function(x){return x.url===n.url}))a.push({t:bare(n.src),url:n.url})});return a},[])});

/* ---------- In their own words: local investigative reporting, linked (never quoted) ---------- */
function R(text,src,url){return {text:text,src:src,url:url}}
var REPORTING={
 'The eviction docket':[
  R('A Memphis tenant came home to find her dressers, bed and television already on the lawn, and could not afford a lawyer to ask whether the eviction was legal.','MLK50','https://mlk50.com/?p=24192'),
  R('Which 100 apartment complexes filed the most evictions in 2025, who owns them, and who was put out.','MLK50 (2026)','https://mlk50.com/?p=33939')],
 'No bed tonight':[
  R('After a friend was killed, people living in an encampment near Fletcher Creek watched their tents and belongings hauled to the landfill with the trash in a city sweep.','MLK50 (24 Oct 2025)','https://mlk50.com/2025/10/24/their-friend-was-killed-then-their-home-was-demolished-inside-a-memphis-homeless-encampment-sweep/')],
 'The district line':[
  R('How the six suburbs that left the merged district in 2014 fit a national pattern of towns breaking away from larger school districts.','Chalkbeat Tennessee (May 2017)','https://www.chalkbeat.org/tennessee/2017/5/12/21102802/memphis-s-new-municipal-districts-reflect-a-broader-trend-school-district-secessions')],
 'Water underneath, air above':[
  R('How the Chamber of Commerce promoted xAI to neighbors in Boxtown, including a mailer listing agencies that said they have no authority over the facility.','MLK50 and ProPublica (Aug 2025)','https://www.propublica.org/article/memphis-xai-colossus-elon-musk-chamber-messaging'),
  R('An investigation that used public satellite data to compare air pollution in South Memphis before and after the data center opened.','TIME (Aug 2025)','https://time.com/7308925/elon-musk-memphis-ai-data-center/'),
  R('Neighbors in Boxtown and Southwest Memphis ask for answers from xAI, a say before new plants are approved near them, and an end to the gas turbines.','MLK50, via Capital B (Apr 2025)','https://capitalbnews.org/?p=18872')],
 'The map drawn earlier':[
  R('How the 1930s lending map marked South Memphis, North Memphis and Downtown in red, with patches on Orange Mound and Binghampton, and what residents are doing about it now.','High Ground News, Seeing Red, parts I and II (2019)','https://highgroundnews.com/features/SeeingRedlining.aspx'),
  R('Three neighborhoods a few miles apart, and how the grade each was given in the 1930s still shows in people’s health.','Daily Memphian (May 2023)','https://dailymemphian.com/article/35310'),
  R('A long history of housing and power in Memphis, starting from the day in 1953 the city burned down the Church family’s house.','Places Journal, Memphis Burning (2016)','https://placesjournal.org/article/memphis-burning/'),
  R('After 1968, Black public-housing tenants and organizers fought poor conditions, harsh rules and urban-renewal clearance with rent strikes and lawsuits.','MLK50, series on the Memphis renters movement','https://mlk50.com/?p=28176')],
 'Pay with no safety net':[
  R('What happened when the 25 largest employers in the Memphis area were asked what they pay their workers.','MLK50 (Apr 2018)','https://mlk50.com/2018/04/02/do-memphis-25-largest-employers-pay-workers-enough-to-live-on-nearly-half-wont-say/'),
  R('Warehouse workers who packed everyday goods through the first months of the pandemic, and how little protection they say they were given.','MLK50 and ProPublica (2020)','https://www.propublica.org/article/these-workers-packed-lip-gloss-and-pandora-charm-bracelets-they-were-labeled-essential-but-didnt-feel-safe'),
  R('How the city’s largest hospital system took thousands of patients to court over unpaid bills, some of them its own workers, and what it changed after the reporting.','MLK50 and ProPublica, Profiting from the Poor (2019)','https://mlk50.com/profiting-from-the-poor/'),
  R('Workers at the FedEx hub describe pressure to work faster than felt safe, and what the state did after a temp worker died.','MLK50 and ProPublica (Dec 2020)','https://www.propublica.org/article/fedex-prioritizes-packages-over-employee-safety-workers-and-experts-say')],
 'Food':[
  R('For one Memphis woman a trip for groceries can take several hours, until a grocery truck begins stopping a few minutes from her apartment.','MLK50 (2023)','https://mlk50.com/?p=27585')],
 'Starting over':[
  R('Families forced out of Bhutan in the 1990s spent about twenty years in camps before reaching Memphis, where some of the women now make jewelry for a living while they learn English.','High Ground News (Oct 2016)','https://fromcommonground.com/BhutaneseRefugees/')],
 'Stopped and watched':[
  R('An investigation of aggressive policing across the 1,900-officer department, including how often Black Memphians are arrested on charges that start with a traffic stop.','The Marshall Project and the Institute for Public Service Reporting (Mar 2023)','https://www.themarshallproject.org/2023/03/14/memphis-police-beatings-tennessee'),
  R('Five federal judges found that Memphis officers violated residents’ rights during traffic and pedestrian stops, many of them in unmarked cars in mostly minority neighborhoods.','The Marshall Project and the Institute for Public Service Reporting (Sep 2023)','https://www.themarshallproject.org/2023/09/12/police-memphis-federal-judges'),
  R('Stops for a missing taillight or tinted windows, clustered in Orange Mound, Frayser, Hickory Hill and South and North Memphis, that led to felony charges later thrown out.','Institute for Public Service Reporting, via Tennessee Lookout (Apr 2025)','https://tennesseelookout.com/2025/04/15/are-memphis-police-over-charging-motorists-caught-with-marijuana/'),
  R('Black residents describe being stopped and searched by the federal task force; the task force says it does not count its stops.','MLK50 and ProPublica (Nov 2025)','https://propublica.org/article/memphis-safe-task-force-police-harassment'),
  R('75 vehicle chases in the task force’s first five weeks, some starting from stops for problems as small as a missing license-plate light.','Institute for Public Service Reporting and Lighthouse Reports, via Tennessee Lookout (Mar 2026)','https://tennesseelookout.com/2026/03/02/risky-high-speed-chases-explode-under-memphis-safe-task-force/')],
 'Living with illness':[
  R('Memphis clinics scramble to keep HIV testing going after a $4 million federal grant ends.','Institute for Public Service Reporting, via Tennessee Lookout (Jul 2025)','https://tennesseelookout.com/2025/07/16/loss-of-4m-grant-threatens-hiv-prevention-efforts-in-tennessee/'),
  R('New HIV infections in Shelby County rose during the five-year End HIV 901 campaign, and by about half among people aged 15 to 24, by early county figures.','MLK50 (2025)','https://mlk50.com/?p=32013')],
 'Getting there':[
  R('A rider leaves home about five hours before her shift because she cannot count on the bus to come on time.','MLK50 (Oct 2024)','https://mlk50.com/2024/10/22/for-transit-success-narrative-around-mata-must-change/'),
  R('For nearly a year, about a fifth of scheduled bus service never ran, while the published schedules still listed it.','Tri-State Defender (Mar 2025)','https://tri-statedefender.com/?p=349991'),
  R('MATA said it needed $50 million; the city budget gave it $30 million.','MLK50 (May 2025)','https://mlk50.com/2025/05/07/mata-needs-50-million-mayor-budgeted-30-million/'),
  R('Why a three-mile trip to the grocery store took one woman six hours by bus.','WREG News Channel 3','https://wreg.com/news/fewer-buses-more-poverty-and-more-crime-expert-says/amp/')]
};
T.barriers.forEach(function(b){var k=Object.keys(REPORTING).filter(function(x){return bare(b.title).indexOf(x)===0})[0];if(k&&!b.reporting)b.reporting=REPORTING[k]});

/* ---------- Thrown away (lab key PICKUP): what the street is left with, and who picks it up ---------- */
var EXPECT=['People who don’t care','Wind, rain and storm drains','Drivers passing through','People with nowhere to take it','A business or a landlord','I don’t know yet'];
var TRACE=[['made','Where was it made, and how far did it travel to get here? Look for a label.'],
 ['cost','What would it cost, in money or in time, to get rid of it the right way? Where is the nearest place that takes it?'],
 ['pickup','Who is paid to pick things up on this street, and how often do they come? How would you find out?'],
 ['why','Why might it have ended up here and not in a can? List every reason you can think of. Which reasons are about one person, and which are about how the street is served?']];
var BEHIND=[
 N('After an eviction, a landlord who sets a tenant’s belongings on a city curb must bag or box them and remove them within **72 hours**, or the city’s Solid Waste Division hauls them away. A mattress on a curb can be someone’s home.','City of Memphis code, sec. 9-56-31 to 9-56-33 (2023 council packet)','https://memphistn.gov/download/60/2023-meeting-agendas-and-documents/803227/committee-documents-92623-compressed-public','care','Ordinance text inside a council committee packet.'),
 N('Memphis Public Works has identified more than **250 illegal dumping sites** in the city; cleaning them up costs Memphians more than **$2 million a year**.','Local Memphis (ABC24)','https://www.localmemphis.com/article/news/local/search-on-for-illegal-dumping-suspects/522-5efe51bb-f2c0-4914-9ebc-c73da6dbb5c8','care'),
 N('The city picks up furniture and other bulk waste **twice a month**, on a household’s regular collection day. A family without a truck, or a tenant whose lease ends between pickups, has to keep a couch somewhere, or leave it.','Local Memphis guide to waste disposal','https://localmemphis.com/article/news/local/solution-seekers/how-properly-dispose-waste-memphis-easy-follow-guide/522-e6183649-0761-4b0c-839b-343b7199b74c','care','The second sentence is a question to think about, not a finding.'),
 N('**1968:** about 1,300 Black sanitation workers earned about **$1.60 an hour**, often working 60 hours for 40 hours of pay. On rainy days Black workers were sent home without pay while white workers were paid. After two co-workers were crushed in a garbage truck, they struck, carrying signs that read I AM A MAN.','Michael K. Honey; Wayne State University Libraries, I AM A MAN exhibit','https://projects.lib.wayne.edu/iamaman/memphis'),
 N('The strikers asked for **$2.35 an hour** for laborers. In 2018 the average Memphis solid waste worker earned about **$17 an hour**, about $2.35 in 1968 dollars: fifty years to reach the raise they asked for.','Memphis Public Library (1968 demands); MPR News (2018)','https://www.mprnews.org/story/2018/04/04/1000-words-the-sanitation-workers','care','Inflation arithmetic by MPR News.'),
 N('The surviving 1968 strikers were never put on the city pension. In 2017 the city gave each of the 14 still living a **$70,000** retirement grant.','NPR (2017)','https://www.npr.org/transcripts/540300118'),
 N('**Denver** charges $9 to $21 a month for trash, by cart size, with recycling and compost included, and an instant rebate of up to 100% for low-income households.','9News Denver','https://www.9news.com/article/money/denver-trash-pickup/73-36f5480b-66db-44f1-82ea-163afe7457ef')];
var VOICES=[
 R('Neighbors near blighted houses describe reporting illegal dumping and litter left from evictions, and the city’s slow response; some worry a new blight law could be used against Memphians who simply cannot afford repairs.','MLK50 (22 Sep 2025)','https://mlk50.com/2025/09/22/a-new-city-ordinance-would-allow-memphis-to-tear-down-blighted-buildings-how-will-it-choose-which-to-tackle/'),
 R('A Westwood neighbor called the city for months about dumping near his home, then says he was cited for cleaning it up himself.','Local Memphis (ABC24)','https://www.localmemphis.com/article/news/community/memphis-citation-dumping-faces-citations-for-cleaning-up-his-neighborhood-illegal-trash-litter-fixing-too-much-problem/522-716ca9c4-c76c-4bcc-9e8c-78de9172a522'),
 R('An apartment complex with no dumpsters for its residents became a dumping ground, until the city took the property to court.','WREG, via Yahoo News (2026)','https://www.yahoo.com/news/us/articles/memphis-complex-gets-trash-relief-205804897.html'),
 R('Frayser parents and neighbors organized to stop a demolition landfill planned next to an elementary school.','MLK50 (Aug 2017)','https://mlk50.com/2017/08/28/dontdumponfrayser-group-fights-plan-to-build-a-demolition-dump-next-to-school/'),
 R('In an encampment sweep, people’s tents and belongings were treated the same as the trash around them, and taken to the landfill.','MLK50 (24 Oct 2025)','https://mlk50.com/2025/10/24/their-friend-was-killed-then-their-home-was-demolished-inside-a-memphis-homeless-encampment-sweep/'),
 R('Fifty years on, the city paid the 14 surviving strikers what its pension never had.','NPR (2017)','https://www.npr.org/transcripts/540300118')];
var LS='https://www.vatican.va/content/francesco/en/encyclicals/documents/papa-francesco_20150524_enciclica-laudato-si.html',EG='https://www.vatican.va/content/francesco/en/apost_exhortations/documents/papa-francesco_esortazione-ap_20131124_evangelii-gaudium.html';
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function md(s){return esc(s).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\*(.+?)\*/g,'<i>$1</i>')}
function store(k,v){try{if(v===undefined)return localStorage.getItem('imm:'+k)||'';localStorage.setItem('imm:'+k,v)}catch(e){return ''}}
function box(k,label){return '<label class="ans"><span>'+esc(label)+'</span><textarea data-k="'+esc(k)+'" rows="3">'+esc(store(k))+'</textarea></label>'}
function link(u,label){var ext=u.charAt(0)!=='#';return '<a href="'+esc(u)+'"'+(ext?' target="_blank" rel="noopener"':'')+'>'+esc(label)+'</a>'}
function voicesHTML(list){return '<ul class="voices">'+list.map(function(v){return '<li>'+link(v.url,v.text)+' <span class="muted">'+esc(v.src)+'</span></li>'}).join('')+'</ul>'}
window.IMM_VOICES=voicesHTML;
/* Read the street: what each kind of trash, and each sign of care, points to. Every fact has a source; a question stands alone where we have none. */
var MEM='#memphis/bar/';
var TRASHG=[
 ['Food and drink',[
  ['soda','Soda or energy-drink cans and bottles',{q:'What does the nearest store stock, and how far is the nearest full grocery store?',bar:7,f:N('Tennessee is not one of the 10 states with a bottle deposit (Colorado isn’t either), so nobody is paid to bring cans back. Instead, since the early 1980s a tax that the soft-drink and beer industries lobbied for has paid for litter cleanup: about **$7.8 million** in fiscal 2022. Bills to change that tax are written to end it if a deposit law ever passes.','Tennessee Department of Transportation (2022); Tennessee General Assembly bill summaries','https://www.tn.gov/content/dam/tn/tdot/environmental/Litter%20Memo%20and%20Infographic%20Oct%202022.pdf','care','The repeal clause is in recent bills; check the current law.')}],
  ['water','Water bottles',{q:'Did people trust the tap that week? Is there anywhere nearby to refill a bottle?',bar:13,f:N('In January 2024 a deep freeze broke about 70 water mains, and all of Memphis had to boil its water for **five days**.','AP (Jan 2024)','https://wtop.com/national/2024/01/memphis-utility-lifts-boil-water-advisory-after-5-days')}],
  ['alcohol','Beer cans or liquor bottles',{q:'Who sells it on this block, and what else can you buy within walking distance?',f:N('Trash is real evidence: archaeologist William Rathje’s Garbage Project sorted household garbage in Tucson from 1973 and found more drinking than people reported on surveys. But household garbage belongs to one home; street litter belongs to everyone who passes by.','SAGE Encyclopedia of Consumption and Waste','https://sk.sagepub.com/ency/edvol/embed/consumption-waste/chpt/arizona-waste-characterization-study','care','The second sentence is our caution, not Rathje’s finding.')}],
  ['fastfood','Fast-food cups and wrappers',{q:'If you had no car, where could you buy a fresh meal within a ten-minute walk?',bar:7,f:N('A university group on a Serve901 trip described Midtown as a food desert.','Belmont University (2023)','https://belmont.edu/stories/articles/2023/plunge-trip-staff-reflection.html','care')}],
  ['snack','Chips, candy and single-serve sizes',{q:'Why might someone buy the small size, even when the big one is cheaper per ounce?',bar:6,f:N('Low-income households save by buying cheaper brands, but lose much of it buying **smaller packages** at a higher price per unit: they pay 5.5% more per roll of toilet paper than if they bought like high-income households. Buying in bulk could save them about 5% on groceries, if they had the cash on hand.','University of Michigan (Orhun and Palazzolo); Chicago Booth Review (Hossain)','https://www.ns.umich.edu/new/releases/23488-why-the-poor-pay-more-at-the-store')}]]],
 ['Tobacco',[
  ['smoke','Cigarette butts, packs or vape cartridges',{q:'Who advertises here, and to whom?',bar:12,f:N('Since the 1950s tobacco companies have aimed menthol marketing at Black Americans through event sponsorships, free samples and store promotions. In the 1950s fewer than 10% of Black smokers used menthols; today about **85%** do.','Campaign for Tobacco-Free Kids; CDC','https://TobaccoFreeKids.org/what-we-do/industry-watch/menthol-report')}]]],
 ['Money and ads',[
  ['lotto','Lottery tickets',{q:'What is a dollar ticket buying: a chance, a break, a hope? Who gets the money in the end?',bar:10,f:N('Lower-income areas buy a disproportionate share of lottery tickets. In Tennessee, lottery money pays for the **HOPE Scholarship**, a merit award of up to $6,000 a year for college. A Rhodes College study argues the people who buy the most tickets and the students who receive the scholarships overlap very little; a University of Tennessee study found Tennessee’s lottery less regressive than some states’.','Inside Higher Ed via Georgetown FEED; Rhodes College; University of Tennessee; Spectrum News (2026)','https://feed.georgetown.edu/?p=15492','care','Researchers disagree on how unequal it is; read both.')}],
  ['flyer','Flyers, cards or signs (fast cash, bail bonds, We buy houses)',{q:'Who is selling to this neighborhood, and what are they buying?',bar:10,f:N('As out-of-town investors bought Memphis houses and turned them into rentals, the share of homes lived in by their owners fell to about **46%**, against about 65% nationally.','Smart City Memphis, from Census figures','https://www.smartcitymemphis.com/?p=34520','care')}],
  ['paper','Mail, receipts or papers',{q:'Is it trash, or someone’s papers? If it has a name on it, don’t read it; give it to an adult.',bar:1,f:N('After an eviction, belongings set on a city curb must be bagged and removed within **72 hours**, or the city hauls them away. Papers in the gutter can be part of someone’s home.','City of Memphis code, sec. 9-56-31 to 9-56-33','https://memphistn.gov/download/60/2023-meeting-agendas-and-documents/803227/committee-documents-92623-compressed-public','care')}]]],
 ['Home and family',[
  ['baby','Diapers or baby items',{q:'Young families live here. Where is the nearest place to buy diapers in bulk, and how would you get there without a car?',bar:13}],
  ['toy','A toy',{q:'Kids play here. Where is the nearest park, and is it kept up?'}],
  ['clothes','Clothes or shoes',{q:'Was this thrown away, or left behind? What would make someone leave clothes on a curb?',bar:1}],
  ['big','Furniture or a mattress',{q:'How would you move a couch with no truck, if pickup comes twice a month?',bar:1,f:N('The city picks up furniture and other bulk waste **twice a month**, on a household’s regular collection day.','Local Memphis guide to waste disposal','https://localmemphis.com/article/news/local/solution-seekers/how-properly-dispose-waste-memphis-easy-follow-guide/522-e6183649-0761-4b0c-839b-343b7199b74c','care')}]]],
 ['Dumped here',[
  ['tire','Tires',{q:'Who has a pile of old tires to get rid of? Usually a business, not a neighbor.',f:N('In November 2026 police arrested two people for dumping about **150 tires** on a Memphis road; the investigation found thousands more at two other sites.','Yahoo News (Nov 2026)','https://www.yahoo.com/news/articles/investigation-150-dumped-tires-tennessee-195900418.html','care')}],
  ['build','Construction debris (wood, drywall, shingles, carpet)',{q:'Who renovates houses and needs somewhere cheap to dump the scraps?',f:N('A Westwood neighbor who called the city for months listed what gets dumped near his home: household trash, furniture, mattresses, carpet and contractor debris.','Local Memphis (ABC24)','https://www.localmemphis.com/article/news/community/memphis-citation-dumping-faces-citations-for-cleaning-up-his-neighborhood-illegal-trash-litter-fixing-too-much-problem/522-716ca9c4-c76c-4bcc-9e8c-78de9172a522','care')}]]],
 ['Do not touch: tell an adult',[
  ['sharps','A needle or syringe',{q:'Some needles are for insulin and some are not. Either way, it points to health care: who can get it here, and who can’t?',bar:12,safe:1}],
  ['casing','A shell casing',{q:'Someone on this street lives with the sound of gunfire. Who carries that fear here, and who works against it?',bar:11,safe:1}]]],
 ['Other',[['other','Something else',{q:'What was it, and what might it point to?'}]]]];
var CARE=[
 ['yard','A swept porch, a mowed yard or a garden',{q:'Someone keeps this up, maybe right next to a lot nobody keeps up. Who owns the lot next door?',f:N('Clean Memphis contacts owners of neglected properties to get them cleaned up, and sends volunteers to help when owners can’t.','Memphis Flyer','https://www.memphisflyer.com/?p=3950478')}],
 ['sign','A hand-made No dumping sign',{q:'A neighbor is pushing back. How long do you think they have been asking for help?',f:N('More than 30,000 volunteers turn out each year for Memphis City Beautiful cleanups, an organization founded in 1930.','Local Memphis (ABC24)','https://localmemphis.com/article/news/local/blight-memphis-illegal-dumping-crisis/522-2253095b-d419-4b39-84f4-7559af2e8c27','care')}],
 ['church','A church, a mosque or a ministry',{q:'What does this congregation do for the street beyond Sunday?',bar:2,f:N('Room in the Inn congregations host guests overnight in their own buildings through the winter.','Memphis Magazine (Aug 2020)','https://memphismagazine.com/the-memo/room-in-the-inn/')}],
 ['flyer2','A flyer for a block party, youth league, clinic, revival, voter drive or class',{q:'Who is organizing here? Could someone from your group go?'}],
 ['kids','Kids playing, chalk drawings or a ball in a yard',{q:'What do the kids on this street need that the street already has?'}],
 ['memorial','A memorial with flowers, balloons or candles',{q:'Someone is loved and remembered here. Leave it exactly as it is. What would you want a stranger to know about someone you lost?'}],
 ['shop','An open corner store, small business or food truck',{q:'Someone chose to stay and build something here. What would help that business last?'}],
 ['mural','A mural, a painted wall or a community garden',{q:'Who made it, and what were they saying about this place?',f:N('The Blight Authority of Memphis announced an Adopt-A-Lot program to let neighbors lease vacant lots for gardens and beautification.','MLK50 (May 2021)','https://mlk50.com/2021/05/27/blight-authority-of-memphis-ramps-up-programs-to-revitalize-communities/','care')}],
 ['pantry','A free pantry, a little library or a bench someone built',{q:'Who stocks it, and who uses it?'}],
 ['crew','A city crew, a neighborhood cleanup or a nonprofit at work',{q:'Who is already working on this street, and how could your group help without taking over?',f:N('With a University of Memphis law clinic, the Klondike Smokey City Community Development Corporation sued the owners of 25 blighted properties to force repairs.','Daily Memphian (Nov 2022)','https://memphis.edu/law/pdfs/dailymemphian-npclinicarticle.pdf')}],
 ['neighbor','A neighbor who stopped to talk, or joined in',{q:'This is the person who can tell you this street’s story. What did they tell you?'}],
 ['other2','Something else',{q:'What did you see, and who keeps it going?'}]];
var TRASH=[];TRASHG.forEach(function(g){g[1].forEach(function(x){TRASH.push({id:x[0],label:x[1],r:x[2],g:g[0]})})});
var CAREL=CARE.map(function(x){return {id:x[0],label:x[1],r:x[2]}});
var READQ=[['rs1','What challenges does your pile point to, and what structures are behind them?'],['rs2','What signs of care did you see, and who keeps them up?'],['rs3','Which of the two would the neighbors want you to remember, and why?']];
var ABCD=N('Two researchers, John Kretzmann and John McKnight, studied hundreds of neighborhoods and found that lasting change starts from what a community already has: the skills of its residents, the power of its associations and the resources of its institutions. They called it asset-based community development.','Asset-Based Community Development Institute, DePaul University','https://resources.depaul.edu/abcd-institute/about/Pages/History.aspx');
function card(n,cls){return '<div class="rcard '+cls+'"><b>'+esc(n.label)+'</b> <span class="muted">× '+n.n+'</span>'+(n.r.safe?' <span class="pill no">do not touch</span>':'')+'<p>'+esc(n.r.q)+'</p>'+
  (n.r.f?'<p class="rfact">'+md(n.r.f.text)+' <small>Source: '+esc(n.r.f.src)+' '+(n.r.f.mark==='care'?'<span class="pill care">read with care</span>':'<span class="pill ok">checked</span>')+(n.r.f.note?' <i>'+esc(n.r.f.note)+'</i>':'')+' · '+link(n.r.f.url,'Check it yourself')+'</small></p>':'')+
  (n.r.bar?'<p class="rbar"><a href="'+MEM+n.r.bar+'">Barrier '+n.r.bar+' →</a></p>':'')+'</div>'}
function tallyRows(list,key,color){return list.map(function(f){var n=PK[key][f.id]||0,sq='';for(var i=0;i<n;i++)sq+='<i class="'+color+(color==='pk'?' pk-'+f.id:'')+'"></i>';
  return '<div class="pk-row"><div class="pk-l"><b>'+esc(f.label)+'</b>'+(f.r.safe?' <span class="pill no">do not touch</span>':'')+' <span class="muted">'+n+'</span></div><div class="pk-sq">'+sq+'</div><div class="pm"><button data-m="'+key+':'+f.id+'" aria-label="One less: '+esc(f.label)+'"'+(n?'':' disabled')+'>−</button><button data-p="'+key+':'+f.id+'" aria-label="One more: '+esc(f.label)+'">+</button></div></div>'}).join('')}
function found(list,key){return list.filter(function(f){return PK[key][f.id]}).map(function(f){return {id:f.id,label:f.label,r:f.r,n:PK[key][f.id]}})}
function sumLine(list,key,lead){var L=found(list,key);return L.length?lead+L.map(function(f){return f.label.toLowerCase()+' '+f.n}).join(', ')+'.':''}
function beforeRecap(t){var be=store('block:exp'),f=store(t.id+':block:feel'),l=store(t.id+':block:look'),h=homeSum().line;
  if(be===''&&!f&&!l&&!h)return '<p class="muted">If you did <a href="#memphis/labs/BLOCK">Walk one block</a> before the trip on this device, your predictions will appear here.</p>';
  return '<div class="sec mirror"><p class="kick">Before the trip, you said</p>'+(be!==''?'<p data-copyline>Before the trip, my guess about who leaves the trash: '+esc(EXPECT[+be])+'.</p>':'')+
   (f?'<p data-copyline>What I expected to feel: '+esc(f)+'</p>':'')+(l?'<p data-copyline>What I planned to look for: '+esc(l)+'</p>':'')+(h?'<p data-copyline>'+esc(h)+'</p>':'')+
   '<p>Hold on to these. You will come back to them.</p></div>'}
var PK={step:0,exp:null,found:{},care:{},pick:null};
var NSTEP=7;
window.LAB_KINDS=window.LAB_KINDS||{};
window.LAB_KINDS.Pickup=function(t,c,root){
 function draw(){var s=PK.step,h='',tot=found(TRASH,'found').length,ctot=found(CAREL,'care').length;
  var prog='<div class="steps wsteps" aria-hidden="true">'+Array.apply(null,{length:NSTEP}).map(function(_,k){return '<a class="'+(k===s?'on':k<s?'done':'')+'"></a>'}).join('')+'</div>';
  if(s===0)h='<div class="claim"><b>This trash cannot tell you who lives here. The people who live here can.</b> What it can show you is what is sold, marketed and dumped here, and how the street is served. And if you look up from the ground, you will also see who is taking care of it.</div>'+
    beforeRecap(t)+'<p class="kick">Now that you have been there</p><h3 style="margin-top:0">Who do you think left most of it?</h3><p>Pick the answer closest to what you honestly think now. Nobody sees this but you.</p><div class="wchoices">'+EXPECT.map(function(e,i){return '<button data-exp="'+i+'" class="'+(PK.exp===i?'on':'')+'">'+esc(e)+'</button>'}).join('')+'</div>'+
    (PK.exp!=null?'<p class="muted" data-copyline>After the trip, my answer about who left the trash: '+esc(EXPECT[PK.exp])+'.</p><p><button class="btn" data-go="1">Start remembering →</button></p>':'');
  else if(s===1)h='<p class="kick">From memory</p><h3 style="margin-top:0">What do you remember picking up?</h3>'+
    '<p class="muted">Use your pocket card if you marked it. Rough counts are fine: one square for each thing you remember. For do-not-touch items, count what you saw and reported.</p>'+
    TRASHG.map(function(g){return '<p class="kick pk-g">'+esc(g[0])+'</p><div class="pk-grid">'+tallyRows(TRASH.filter(function(x){return x.g===g[0]}),'found','pk')+'</div>'}).join('')+
    '<p class="muted" data-copyline>'+sumLine(TRASH,'found','What I picked up: ')+'</p>'+
    (tot?'<p><button class="btn" data-go="2">Now look up →</button></p>':'');
  else if(s===2)h='<p class="kick">From memory</p><h3 style="margin-top:0">What signs of care do you remember?</h3><p>Trash is what a street is left with. Care is what people keep up anyway. Tap what you remember seeing on that street, and the people you remember.</p>'+
    '<div class="pk-grid">'+tallyRows(CAREL,'care','pkc')+'</div>'+
    '<p class="muted" data-copyline>'+sumLine(CAREL,'care','Signs of care I saw: ')+'</p>'+
    '<p><button class="btn" data-go="3">'+(ctot?'Read the street →':'I saw none of these. Read the street →')+'</button></p>';
  else if(s===3){var F=found(TRASH,'found'),C=found(CAREL,'care');
    h='<p class="kick">Read the street</p><h3 style="margin-top:0">What your two piles point to</h3>'+
     '<p>Each kind of thing you counted is a question about this street, not a verdict about its people. Read your own piles.</p>'+
     '<div class="rcols"><div><p class="kick">Challenges your trash points to</p>'+(F.length?F.map(function(n){return card(n,'rch')}).join(''):'<p class="muted">You did not count any trash.</p>')+'</div>'+
     '<div><p class="kick">Hope the care points to</p>'+(C.length?C.map(function(n){return card(n,'rho')}).join(''):'<p class="muted">You did not count any signs of care. Walk the block once more before you decide there were none.</p>')+
     '<div class="rcard rho"><b>Why look for both</b><p class="rfact">'+md(ABCD.text)+' <small>Source: '+esc(ABCD.src)+' <span class="pill ok">checked</span> · '+link(ABCD.url,'Check it yourself')+'</small></p></div></div></div>'+
     (homeSum().line?'<div class="sec mirror"><p class="kick">Your own block in Denver</p><p data-copyline>'+esc(homeSum().line)+'</p><p>What is the same on both streets? What is different, and is the difference about the people or about how the street is served?</p></div>':'')+
     '<div class="claim">What your piles can’t tell you: who the neighbors are, what they hope for, or how they would tell the story of this street.</div>'+
     READQ.map(function(q){return box(t.id+':pickup:'+q[0],q[1])}).join('')+(homeSum().line?box(t.id+':pickup:cmp','What is the same, and what is different, between your street and the Memphis street?'):'')+'<p><button class="btn" data-go="4">Trace one thing →</button></p>'}
  else if(s===4){var have=found(TRASH,'found').filter(function(f){return !f.r.safe});
    h='<p class="kick">Trace it, don’t imagine it</p><h3 style="margin-top:0">Pick one thing you held</h3><p>Don’t make up a story about who dropped it. Answer only what you can find out or reason through.</p><div class="wchoices">'+have.map(function(f){return '<button data-pick="'+f.id+'" class="'+(PK.pick===f.id?'on':'')+'">'+esc(f.label)+'</button>'}).join('')+'</div>'+
     (PK.pick?'<p class="muted" data-copyline>The thing I traced: '+esc((TRASH.filter(function(f){return f.id===PK.pick})[0]||{}).label||'')+'.</p>'+TRACE.map(function(q){return box(t.id+':pickup:'+q[0],q[1])}).join('')+'<p><button class="btn" data-go="5">What is behind it →</button></p>':'')}
  else if(s===5)h='<p class="kick">Behind what you saw</p><h3 style="margin-top:0">Trash piles up where the system leaves it</h3><p>Look back at your answer to <i>why did it end up here?</i> Now read these.</p><ul class="nums">'+BEHIND.map(function(n){return '<li class="num"><div>'+md(n.text)+'</div><div class="src">Source: '+esc(n.src)+' '+(n.mark==='care'?'<span class="pill care">read with care</span>':'<span class="pill ok">checked</span>')+(n.note?' <span class="note">'+esc(n.note)+'</span>':'')+' · '+link(n.url,'Check it yourself')+'</div></li>'}).join('')+'</ul>'+
    '<div class="sec mirror"><p class="kick">In their own words</p><p>Memphis reporters let neighbors tell this themselves. Pick one and read it.</p>'+voicesHTML(VOICES)+'</div>'+
    (PK.exp!=null?'<div class="claim">You said: <b>'+esc(EXPECT[PK.exp])+'</b>. Which of these, if any, changes that?</div>':'')+
    box(t.id+':pickup:changed','Which fact or story here changes how you see the street you cleaned?')+'<p><button class="btn" data-go="6">Feel it →</button></p>';
  else {var pick=(TRASH.filter(function(f){return f.id===PK.pick})[0]||{}).label,rec=READQ.concat([['cmp','What is the same, and what is different, between your street and the Memphis street?']],TRACE,[['changed','Which fact or story changes how you see the street?']]).map(function(q){var a=store(t.id+':pickup:'+q[0]);return a?'<p data-copyline>'+esc(q[1])+'\n'+esc(a)+'</p>':''}).join('');
   h='<p class="kick">Feel beyond what you saw</p><h3 style="margin-top:0">Things thrown away, and people thrown away</h3>'+
    '<p>Pope Francis ties the two together. A throwaway culture that turns things into rubbish quickly is the same culture that pushes people to the edge (<a href="'+LS+'" target="_blank" rel="noopener">Laudato Si’</a>, 22). He goes further: the people left out are treated not only as used, but as leftovers, as if they were the discards themselves (<a href="'+EG+'" target="_blank" rel="noopener">Evangelii Gaudium</a>, 53).</p>'+
    '<p>In 1968 the men who hauled this city’s trash carried signs to say they were men. Today the people on the street you cleaned walk past it every day. Some have called the city about it for years. Some pick it up themselves. Some planted the garden next to it.</p>'+
    '<details class="pk-rec"><summary><b>Before and after</b> (it is included when you copy)</summary>'+beforeRecap(t).replace(/<p>Hold on to these\. You will come back to them\.<\/p>/,'').replace(/<p class="muted">If you did .*?<\/p>/,'')+
     (PK.exp!=null?'<p data-copyline>After the trip, my answer about who left the trash: '+esc(EXPECT[PK.exp])+'.</p>':'')+
     (tot?'<p data-copyline>'+sumLine(TRASH,'found','What I picked up: ')+'</p>':'')+
     (ctot?'<p data-copyline>'+sumLine(CAREL,'care','Signs of care I saw: ')+'</p>':'')+
     (pick?'<p data-copyline>The thing I traced: '+esc(pick)+'.</p>':'')+rec+'</details>'+
    box(t.id+':pickup:first','What did you feel when you first saw the trash? What do you feel now? If something changed, what changed it?')+
    box(t.id+':pickup:listen','If a neighbor talked with you, what did they tell you about this street? What did they care about that you had not noticed? (If no one did, who would you want to hear from, and why?)')+
    '<p class="seenav"><button class="btn ghost" data-again>Start over</button> <a class="btn" href="#memphis/bar/1">The eviction docket: who ends up on the curb →</a></p>'}
  root.innerHTML='<div id="pk-top"></div>'+prog+'<div class="frame">'+h+'</div>';
  root.querySelectorAll('[data-exp]').forEach(function(b){b.onclick=function(){PK.exp=+b.dataset.exp;draw()}});
  root.querySelectorAll('[data-go]').forEach(function(b){b.onclick=function(){PK.step=+b.dataset.go;draw();var x=root.querySelector('#pk-top');if(x&&x.scrollIntoView)x.scrollIntoView({block:'start'})}});
  root.querySelectorAll('[data-p]').forEach(function(b){b.onclick=function(){var a=b.dataset.p.split(':');PK[a[0]][a[1]]=(PK[a[0]][a[1]]||0)+1;draw();var x=root.querySelector('[data-p="'+b.dataset.p+'"]');x&&x.focus()}});
  root.querySelectorAll('[data-m]').forEach(function(b){b.onclick=function(){var a=b.dataset.m.split(':');PK[a[0]][a[1]]=Math.max(0,(PK[a[0]][a[1]]||0)-1);if(a[0]==='found'&&!PK.found[a[1]]&&PK.pick===a[1])PK.pick=null;draw();var x=root.querySelector('[data-m="'+b.dataset.m+'"]');x&&!x.disabled&&x.focus()}});
  root.querySelectorAll('[data-pick]').forEach(function(b){b.onclick=function(){PK.pick=b.dataset.pick;draw()}});
  var ag=root.querySelector('[data-again]');if(ag)ag.onclick=function(){PK.step=0;PK.exp=null;PK.found={};PK.care={};PK.pick=null;draw()};
  root.querySelectorAll('textarea[data-k]').forEach(function(x){x.oninput=function(){store(x.dataset.k,x.value)}})}
 draw()};
T.interactive=T.interactive||{};
T.interactive.PICKUP={kind:'Pickup',title:'Thrown away: what the street is left with, and who picks it up',
 question:'If your group spends a morning picking up trash, it cannot tell you who lives on that street. It can show you what is sold, marketed and dumped there, how the street is served, and, if you look up, who is taking care of it. Use this before, during and after.',
 notice:'Litter is not a measure of how much people care. Where trash piles up usually follows how often it is collected, whether a couch has anywhere to go, who owns the vacant lot, what the corner store sells and who advertises to the neighborhood. Some of what looks like trash is someone’s eviction or someone’s tent. And on the same block there is almost always someone keeping a porch swept or a garden growing. Notice which pile you counted first, and which one you will remember.',
 yourCall:'In two or three sentences: what did your two piles show you about how this street is treated and who takes care of it, and what do you still need to hear from the people who live there?'};

/* ================= Trash pickup, in four parts =================
   1 Before: Walk one block (BLOCK)   2 Before: Your own block first (HOME)
   3 During: the pocket card (CARD)   4 After: Read the street (PICKUP, above)
   Students have no devices during the trip, so 1 to 3 set the tone and 4 makes sense of it afterward. */
function byData(id){return TRASH.filter(function(x){return x.id===id})[0]||CAREL.filter(function(x){return x.id===id})[0]}
function sget(k,d){try{var v=store(k);return v?JSON.parse(v):d}catch(e){return d}}
function sset(k,v){store(k,JSON.stringify(v))}

/* ---------- 1. Walk one block: a composite street, drawn to look real ---------- */
var BUSF=N('Most Memphis bus routes now come once an hour on weekdays and every two hours on Sundays.','MLK50 (Oct 2024)','https://mlk50.com/?p=29923','care','The plan as approved; check MATA for the current schedule.');
var SETOUT=N('After an eviction, belongings set on a city curb must be bagged and removed within **72 hours**, or the city hauls them away. Bulk pickup otherwise comes **twice a month**.','City of Memphis code, sec. 9-56-31 to 9-56-33; Local Memphis','https://memphistn.gov/download/60/2023-meeting-agendas-and-documents/803227/committee-documents-92623-compressed-public','care');
var ITEMS=[
 {id:'soda',d:'soda',k:'t',label:'Soda cans at the bus stop'},
 {id:'smoke',d:'smoke',k:'t',label:'Cigarette butts at the bus stop'},
 {id:'snack',d:'snack',k:'t',label:'Chip bags and candy wrappers'},
 {id:'water',d:'water',k:'t',label:'A water bottle in the gutter'},
 {id:'fastfood',d:'fastfood',k:'t',label:'A fast-food cup and bag'},
 {id:'lotto',d:'lotto',k:'t',label:'Scratched lottery tickets by the store door'},
 {id:'flyer',d:'flyer',k:'t',label:'A We buy houses sign on the pole'},
 {id:'mattress',d:'big',k:'t',label:'A mattress on the curb',ov:{q:'Who leaves a mattress on a curb: someone who doesn’t care, someone with no truck, or someone who was put out?',f:SETOUT,bar:1}},
 {id:'tire',d:'tire',k:'t',label:'Old tires in the vacant lot'},
 {id:'build',d:'build',k:'t',label:'Construction scraps in the lot'},
 {id:'clothes',d:'clothes',k:'x',label:'Bags with clothes in them, by the curb',ov:{q:'Is this trash, or someone’s things? On the real street, leave it and tell an adult.',f:SETOUT,bar:1}},
 {id:'sharps',d:'sharps',k:'x',label:'A syringe in the grass'},
 {id:'porch',d:'yard',k:'c',label:'A swept porch with flower pots'},
 {id:'neighbor',d:'neighbor',k:'c',label:'A neighbor on the porch, waving'},
 {id:'church',d:'church',k:'c',label:'A church with a sign board'},
 {id:'pantry',d:'pantry',k:'c',label:'A little free pantry on a post'},
 {id:'flyer2',d:'flyer2',k:'c',label:'A flyer for youth football sign-ups'},
 {id:'kids',d:'kids',k:'c',label:'Chalk drawings and a ball in a yard'},
 {id:'sign',d:'sign',k:'c',label:'A hand-painted No dumping sign'},
 {id:'memorial',d:'memorial',k:'c',label:'Flowers and balloons tied to the fence'},
 {id:'garden',d:'mural',k:'c',label:'Garden beds at the back of the lot'},
 {id:'shop',d:'shop',k:'c',label:'The corner store is open'},
 {id:'mural',d:'mural',k:'c',label:'A mural on the store wall'},
 {id:'bus',k:'s',label:'A bus stop with no bench and no trash can',ov:{q:'Where would you put your empty can while you wait an hour for the bus?',f:BUSF,bar:13}}];
var KIND={t:['Picked up','trash'],x:['Flagged: do not touch','flag'],c:['Noticed: someone takes care of this','care'],s:['How the street is served','served']};
function itemCard(it){var base=it.d?byData(it.d):null,r={q:(it.ov&&it.ov.q)||(base&&base.r.q)||'',f:(it.ov&&it.ov.f)||(base&&base.r.f),bar:(it.ov&&it.ov.bar)||(base&&base.r.bar),safe:it.k==='x'};
  return '<div class="rcard '+(it.k==='c'?'rho':'rch')+'"><p class="kick" style="margin:0">'+esc(KIND[it.k][0])+'</p><b>'+esc(it.label)+'</b>'+(r.safe?' <span class="pill no">do not touch</span>':'')+'<p>'+esc(r.q)+'</p>'+
   (r.f?'<p class="rfact">'+md(r.f.text)+' <small>Source: '+esc(r.f.src)+' '+(r.f.mark==='care'?'<span class="pill care">read with care</span>':'<span class="pill ok">checked</span>')+(r.f.note?' <i>'+esc(r.f.note)+'</i>':'')+' · '+link(r.f.url,'Check it yourself')+'</small></p>':'')+
   (r.bar?'<p class="rbar"><a href="'+MEM+r.bar+'">Barrier '+r.bar+' →</a></p>':'')+'</div>'}
/* the drawing: viewBox 1200 x 560. Each item is a <g class="hs"> with an invisible hit area. */
function hs(id,x,y,w,h,inner){var it=ITEMS.filter(function(i){return i.id===id})[0];return '<g class="hs k-'+it.k+'" data-it="'+id+'" tabindex="0" role="button" aria-label="'+esc(it.label)+'">'+inner+'<rect class="hit" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="8"/><g class="tick" transform="translate('+(x+w-12)+','+(y+12)+')"><circle r="11"/><path d="M-5 0l3.5 4 6.5-8"/></g></g>'}
function scene(){var s='<svg class="block" viewBox="0 0 1200 560" role="group" aria-label="A composite Memphis block: a church, two houses, a vacant lot and a corner store with a bus stop">'+
 '<defs><linearGradient id="bk-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bcd5e6"/><stop offset="1" stop-color="#eaf0f2"/></linearGradient>'+
 '<pattern id="bk-mesh" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M0 0L10 10M10 0L0 10" stroke="#8d9296" stroke-width=".8"/></pattern>'+
 '<pattern id="bk-brick" width="24" height="12" patternUnits="userSpaceOnUse"><rect width="24" height="12" fill="#8c4535"/><path d="M0 0H24M0 6H24M6 0V6M18 6V12" stroke="#74382b" stroke-width="1"/></pattern></defs>'+
 '<rect width="1200" height="560" fill="url(#bk-sky)"/>'+
 /* distant trees and wires */
 '<g fill="#6f8a5c" opacity=".55"><ellipse cx="80" cy="235" rx="90" ry="60"/><ellipse cx="560" cy="225" rx="120" ry="70"/><ellipse cx="830" cy="250" rx="140" ry="80"/><ellipse cx="1110" cy="190" rx="70" ry="50"/></g>'+
 '<path d="M0 132 Q345 150 688 126 T1200 136" stroke="#2f2f33" stroke-width="1.4" fill="none"/><path d="M0 146 Q345 166 688 140 T1200 150" stroke="#2f2f33" stroke-width="1.2" fill="none"/>'+
 /* ground */
 '<rect y="392" width="1200" height="14" fill="#87a564"/><rect y="404" width="1200" height="42" fill="#d6d2c9"/>'+
 Array.apply(null,{length:21}).map(function(_,i){return '<path d="M'+(i*60)+' 404V446" stroke="#c2bdb2"/>'}).join('')+
 '<rect y="446" width="1200" height="7" fill="#b9b3a7"/><rect y="453" width="1200" height="107" fill="#56585d"/><path d="M0 512H1200" stroke="#d9c76a" stroke-width="3" stroke-dasharray="40 30"/>'+
 /* church */
 '<rect x="30" y="196" width="200" height="196" fill="url(#bk-brick)"/><path d="M20 198L130 126L240 198Z" fill="#3f3633"/>'+
 '<rect x="110" y="68" width="40" height="78" fill="#8c4535"/><path d="M102 70L130 14L158 70Z" fill="#3f3633"/><path d="M130 0V22M122 9H138" stroke="#d7c48a" stroke-width="3"/>'+
 '<path d="M50 300V246a16 16 0 0132 0V300Z M178 300V246a16 16 0 0132 0V300Z" fill="#e6d7a2" stroke="#5a3022" stroke-width="3"/><path d="M103 392V326a27 27 0 0154 0V392Z" fill="#5a3022"/><rect x="98" y="384" width="64" height="8" fill="#a39b8d"/>'+
 /* house 1 */
 '<rect x="290" y="232" width="160" height="160" fill="#b7c9d5"/><path d="M280 234L370 172L460 234Z" fill="#5b5e65"/><path d="M300 248H440" stroke="#9fb3c0" stroke-width="2"/>'+
 '<rect x="280" y="300" width="180" height="8" fill="#e8e3d8"/><rect x="286" y="308" width="6" height="52" fill="#e8e3d8"/><rect x="448" y="308" width="6" height="52" fill="#e8e3d8"/>'+
 '<rect x="302" y="316" width="34" height="34" fill="#dbe7ee" stroke="#f3f0ea" stroke-width="4"/><rect x="352" y="306" width="34" height="54" fill="#6d4c3a"/><rect x="278" y="358" width="184" height="9" fill="#9b8f7e"/>'+
 '<rect x="352" y="367" width="36" height="8" fill="#a79c8b"/><rect x="352" y="375" width="36" height="8" fill="#b2a796"/><rect x="352" y="383" width="36" height="9" fill="#bdb3a3"/>'+
 /* house 2 */
 '<rect x="500" y="244" width="160" height="148" fill="#e1d4b6"/><path d="M490 246L580 186L670 246Z" fill="#6c6961"/><path d="M512 262h40M600 280h30M520 350h24" stroke="#cbbd9c" stroke-width="5"/>'+
 '<rect x="512" y="300" width="36" height="38" fill="#a8865e"/><path d="M512 309h36M512 320h36M512 331h36" stroke="#8a6c48" stroke-width="2"/><rect x="566" y="300" width="34" height="62" fill="#4f4a44"/>'+
 '<rect x="614" y="304" width="34" height="34" fill="#cfd8dc" stroke="#efe9dd" stroke-width="4"/><rect x="496" y="362" width="168" height="8" fill="#9b8f7e"/>'+
 /* utility pole */
 '<rect x="684" y="118" width="9" height="290" fill="#6b5a48"/><rect x="664" y="128" width="50" height="6" fill="#6b5a48"/>'+
 /* vacant lot */
 '<rect x="700" y="318" width="232" height="86" fill="#97ad6a"/>'+Array.apply(null,{length:40}).map(function(_,i){var x=704+i*5.7;return '<path d="M'+x+' 404l'+(i%3-1)*3+' -'+(10+(i*7)%14)+'" stroke="#6f8a4a" stroke-width="1.5"/>'}).join('')+
 '<rect x="700" y="330" width="232" height="70" fill="url(#bk-mesh)"/><path d="M700 330H932" stroke="#7d8286" stroke-width="3"/>'+Array.apply(null,{length:6}).map(function(_,i){return '<rect x="'+(700+i*46)+'" y="326" width="4" height="78" fill="#7d8286"/>'}).join('')+
 /* corner store */
 '<rect x="950" y="198" width="232" height="194" fill="#c9b48d"/><rect x="944" y="190" width="244" height="12" fill="#a8946d"/><rect x="964" y="210" width="150" height="26" fill="#2f3b4a"/><text x="1039" y="228" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" font-weight="700" fill="#f3e6c4">CORNER MARKET</text>'+
 Array.apply(null,{length:9}).map(function(_,i){return '<rect x="'+(954+i*19)+'" y="252" width="19" height="22" fill="'+(i%2?'#f4efe6':'#b5322e')+'"/>'}).join('')+
 '<rect x="962" y="282" width="100" height="72" fill="#9fb6c3" stroke="#6f6553" stroke-width="4"/><rect x="1072" y="288" width="40" height="104" fill="#5f6b73" stroke="#6f6553" stroke-width="4"/><rect x="972" y="322" width="26" height="22" fill="#e7d27a"/><rect x="1004" y="318" width="22" height="28" fill="#f0f0ea"/>'+
 /* --- hot spots --- */
 hs('church',24,8,222,384,'')+
 hs('pantry',236,340,46,64,'<rect x="252" y="374" width="5" height="30" fill="#5b4a3a"/><rect x="240" y="350" width="30" height="26" fill="#5f8a55"/><path d="M237 351l18-12 18 12Z" fill="#3f5f39"/><rect x="246" y="356" width="18" height="14" fill="#e7efe1"/><rect x="249" y="360" width="5" height="9" fill="#d9a441"/><rect x="256" y="362" width="5" height="7" fill="#b5322e"/>')+
 hs('porch',288,322,62,44,'<path d="M298 356l4-14h14l4 14Z M324 356l4-14h14l4 14Z" fill="#b86b3c"/><circle cx="309" cy="338" r="9" fill="#5b8f45"/><circle cx="304" cy="334" r="3" fill="#e05a8a"/><circle cx="335" cy="338" r="9" fill="#5b8f45"/><circle cx="340" cy="334" r="3" fill="#f2c94c"/><path d="M296 364h48" stroke="#c9c1b2" stroke-width="2"/>')+
 hs('neighbor',394,300,62,64,'<rect x="402" y="330" width="34" height="5" fill="#7a5c43"/><rect x="404" y="335" width="4" height="22" fill="#7a5c43"/><rect x="430" y="335" width="4" height="22" fill="#7a5c43"/><path d="M410 330v-18a9 9 0 0118 0v18Z" fill="#3e5f86"/><circle cx="419" cy="304" r="8" fill="#6b4a37"/><path d="M427 316l12-14" stroke="#6b4a37" stroke-width="5" stroke-linecap="round"/>')+
 hs('kids',292,396,170,48,'<g fill="none" stroke-width="3" stroke-linecap="round"><path d="M304 432h18v-18h-18zM322 432h18v-18h-18zM340 423h18" stroke="#f2a7c3"/><circle cx="388" cy="424" r="9" stroke="#f2d16b"/><path d="M388 410v-5M388 438v5M374 424h-5M402 424h5" stroke="#f2d16b"/><path d="M414 434c6-12 18-12 24 0" stroke="#8fd0e8"/></g><circle cx="452" cy="396" r="7" fill="#d9534f"/><path d="M445 396h14" stroke="#fff" stroke-width="1.5"/>')+
 hs('mattress',524,406,96,40,'<rect x="530" y="414" width="84" height="26" rx="5" fill="#ece6d7" stroke="#b6ad9b" stroke-width="2"/><path d="M544 414v26M558 414v26M572 414v26M586 414v26M600 414v26" stroke="#d5ccb9" stroke-width="1.5"/><path d="M536 424c8 6 14-4 22 2" stroke="#c9a67a" stroke-width="2" fill="none"/>')+
 hs('clothes',622,400,60,46,'<path d="M628 442c-6-18 6-30 20-30 10 0 18 8 16 30Z" fill="#26292d"/><path d="M652 444c-4-14 4-24 14-24 8 0 14 8 12 24Z" fill="#33373b"/><path d="M640 414c6-6 14-2 18 4l-6 6c-4-4-8-4-12 0Z" fill="#4f7cb8"/><path d="M664 424l10-6 4 8-8 4Z" fill="#c9524a"/>')+
 hs('flyer',672,286,38,34,'<rect x="676" y="290" width="30" height="26" fill="#fbfbf7" stroke="#999" stroke-width="1"/><text x="691" y="300" text-anchor="middle" font-family="Arial,sans-serif" font-size="6.5" font-weight="700" fill="#b5322e">WE BUY</text><text x="691" y="308" text-anchor="middle" font-family="Arial,sans-serif" font-size="6.5" font-weight="700" fill="#b5322e">HOUSES</text><text x="691" y="314" text-anchor="middle" font-family="Arial,sans-serif" font-size="5" fill="#333">CASH 555-0199</text>')+
 hs('flyer2',672,330,38,38,'<rect x="676" y="334" width="28" height="30" fill="#f6e27a" stroke="#b9a43e" stroke-width="1"/><text x="690" y="344" text-anchor="middle" font-family="Arial,sans-serif" font-size="5.5" font-weight="700" fill="#2b2b2b">YOUTH</text><text x="690" y="351" text-anchor="middle" font-family="Arial,sans-serif" font-size="5.5" font-weight="700" fill="#2b2b2b">FOOTBALL</text><text x="690" y="358" text-anchor="middle" font-family="Arial,sans-serif" font-size="4.6" fill="#2b2b2b">SIGN-UPS SAT</text>')+
 hs('sign',704,334,74,40,'<rect x="710" y="340" width="62" height="28" fill="#f1ede2" stroke="#7c6a52" stroke-width="2"/><text x="741" y="352" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="10" font-weight="700" fill="#b5322e">NO DUMPING</text><text x="741" y="363" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="7" fill="#333">kids play here</text>')+
 hs('memorial',784,286,56,72,'<path d="M800 330l-6-34M818 330l6-38" stroke="#777" stroke-width="1"/><ellipse cx="794" cy="292" rx="9" ry="11" fill="#c9a3e6"/><ellipse cx="824" cy="288" rx="9" ry="11" fill="#f2f2f2" stroke="#ccc"/><circle cx="798" cy="336" r="5" fill="#e05a8a"/><circle cx="808" cy="333" r="5" fill="#f2c94c"/><circle cx="818" cy="337" r="5" fill="#ffffff"/><circle cx="812" cy="342" r="5" fill="#9b59b6"/><rect x="803" y="344" width="10" height="12" fill="#efe6cf" stroke="#8a7a5a"/>')+
 hs('tire',736,370,64,34,'<ellipse cx="752" cy="392" rx="15" ry="8" fill="#2a2b2e"/><ellipse cx="752" cy="392" rx="6" ry="3" fill="#5c5e62"/><ellipse cx="774" cy="388" rx="15" ry="8" fill="#232427"/><ellipse cx="774" cy="388" rx="6" ry="3" fill="#56585c"/><ellipse cx="764" cy="380" rx="15" ry="8" fill="#2d2e31"/><ellipse cx="764" cy="380" rx="6" ry="3" fill="#5f6165"/>')+
 hs('build',806,368,64,36,'<rect x="812" y="384" width="50" height="7" fill="#a67c52" transform="rotate(-8 837 387)"/><rect x="818" y="378" width="40" height="6" fill="#8c6440" transform="rotate(10 838 381)"/><rect x="828" y="388" width="26" height="14" fill="#efede6" stroke="#bbb"/><path d="M846 396l10 6" stroke="#555" stroke-width="2"/>')+
 hs('garden',866,320,64,44,'<rect x="872" y="346" width="52" height="12" fill="#7a5638"/><circle cx="880" cy="342" r="6" fill="#4f8a3b"/><circle cx="892" cy="340" r="7" fill="#5b9a45"/><circle cx="905" cy="342" r="6" fill="#4f8a3b"/><circle cx="916" cy="341" r="6" fill="#5b9a45"/><path d="M898 340V322" stroke="#3f6b2f" stroke-width="2"/><circle cx="898" cy="320" r="5" fill="#f2c94c"/><circle cx="898" cy="320" r="2" fill="#7a5638"/>')+
 hs('sharps',860,388,40,22,'<rect x="866" y="397" width="22" height="3.5" fill="#f4f6f8" stroke="#9aa3ab" stroke-width=".8" transform="rotate(-12 877 398)"/><rect x="884" y="394" width="7" height="4" fill="#f39c12" transform="rotate(-12 887 396)"/><path d="M864 401l-6 1.5" stroke="#9aa3ab" stroke-width=".8"/>')+
 hs('shop',958,278,108,80,'<rect x="972" y="292" width="46" height="18" rx="3" fill="#1d1f22"/><text x="995" y="305" text-anchor="middle" font-family="Arial,sans-serif" font-size="12" font-weight="700" fill="#ff5c8a">OPEN</text>')+
 hs('mural',1116,204,68,188,'<rect x="1120" y="210" width="60" height="180" fill="#3a6f8f"/><circle cx="1150" cy="246" r="18" fill="#f2c94c"/><path d="M1124 390c10-50 26-70 26-70s16 20 26 70Z" fill="#c0533f"/><path d="M1138 300c4-10 20-10 24 0-2 10-12 14-12 20 0-6-10-10-12-20Z" fill="#f2a7c3"/><path d="M1120 350h60" stroke="#9fd0e8" stroke-width="5"/>')+
 hs('lotto',1068,404,52,24,'<rect x="1074" y="412" width="12" height="8" fill="#e8b23a" transform="rotate(-15 1080 416)"/><rect x="1090" y="416" width="12" height="8" fill="#5bb8d6" transform="rotate(20 1096 420)"/><rect x="1104" y="410" width="12" height="8" fill="#e05a8a" transform="rotate(-5 1110 414)"/>')+
 hs('fastfood',972,404,60,40,'<path d="M984 440l-5-26h18l-5 26Z" fill="#c8312b"/><rect x="978" y="412" width="20" height="4" fill="#f4f0e8"/><path d="M990 412l4-12" stroke="#f4f0e8" stroke-width="2"/><path d="M1004 442l2-18h18l2 18Z" fill="#b78b5a"/><path d="M1006 424l3-4h12l3 4" fill="#c99b68"/>')+
 hs('water',1096,444,56,16,'<rect x="1102" y="448" width="34" height="9" rx="4" fill="#cfe8f5" stroke="#8fb9cf" stroke-width="1"/><rect x="1136" y="450" width="6" height="5" fill="#2f78b7"/>')+
 hs('bus',1150,300,40,150,'<rect x="1168" y="306" width="4" height="140" fill="#7a7f85"/><rect x="1154" y="306" width="32" height="24" rx="3" fill="#1f5fa8"/><text x="1170" y="322" text-anchor="middle" font-family="Arial,sans-serif" font-size="8" font-weight="700" fill="#fff">MATA</text>')+
 hs('soda',1118,422,40,24,'<rect x="1124" y="430" width="7" height="12" rx="1.5" fill="#c8312b" transform="rotate(70 1127 436)"/><rect x="1138" y="432" width="7" height="12" rx="1.5" fill="#cfd4d8" transform="rotate(-20 1141 438)"/><rect x="1146" y="428" width="7" height="12" rx="1.5" fill="#2a8c4a"/>')+
 hs('smoke',1174,430,26,18,'<rect x="1178" y="438" width="6" height="2" fill="#f4f0e8"/><rect x="1184" y="438" width="2" height="2" fill="#d98a3a"/><rect x="1186" y="443" width="6" height="2" fill="#f4f0e8" transform="rotate(30 1189 444)"/><rect x="1180" y="444" width="5" height="2" fill="#f4f0e8" transform="rotate(-20 1182 445)"/>')+
 hs('snack',1090,384,48,22,'<path d="M1096 400c2-10 12-12 18-8 4 6-2 12-10 12Z" fill="#e8b23a"/><path d="M1116 402c4-8 14-8 16-2-2 6-10 8-16 2Z" fill="#7b3fa0"/>')+
 '</svg>';return s}
var BK={seen:{},last:null,list:false};
window.LAB_KINDS.Block=function(t,c,root){
 function counts(){var o={t:[0,0],x:[0,0],c:[0,0],s:[0,0]};ITEMS.forEach(function(it){o[it.k][1]++;if(BK.seen[it.id])o[it.k][0]++});return o}
 function draw(){var o=counts(),n=Object.keys(BK.seen).length,last=BK.last&&ITEMS.filter(function(i){return i.id===BK.last})[0];
  root.innerHTML='<div class="claim"><b>This block is a composite.</b> It is drawn from things Memphis data and reporting say you could find on many streets: a church, two houses, a vacant lot, a corner store and a bus stop. It is not a picture of any one street or any one family.</div>'+
   '<p>Click anything that catches your eye. <b>Pick up</b> the trash, <b>flag</b> what you should never touch, and <b>notice</b> what people take care of. Each one tells you something about this street.</p>'+
   '<div class="bk-wrap">'+scene()+'</div>'+
   '<div class="bk-count"><span><b>'+o.t[0]+'</b> of '+o.t[1]+' picked up</span><span><b>'+o.x[0]+'</b> of '+o.x[1]+' flagged</span><span class="g"><b>'+o.c[0]+'</b> of '+o.c[1]+' signs of care noticed</span><span><b>'+o.s[0]+'</b> of '+o.s[1]+' about the street itself</span></div>'+
   '<div id="bk-card">'+(last?itemCard(last):'<p class="muted">Pick something on the street to read what it points to.</p>')+'</div>'+
   '<p><button class="linkish" data-list>'+(BK.list?'Hide the list':'Can’t click the picture, or on a phone? Use a list instead')+'</button></p>'+
   (BK.list?'<div class="wchoices bk-list">'+ITEMS.map(function(it){return '<button data-li="'+it.id+'" class="'+(BK.seen[it.id]?'on':'')+'">'+esc(it.label)+'</button>'}).join('')+'</div>':'')+
   (n>=8?'<div class="sec"><p class="kick">Before you go</p><h3 style="margin-top:0">What will you look for?</h3>'+
     '<p data-copyline>On the block I picked up '+o.t[0]+' kinds of trash, flagged '+o.x[0]+', and noticed '+o.c[0]+' signs of care.</p>'+
     '<p>Now, honestly: who do you think leaves most of the trash on a block like this?</p><div class="wchoices">'+EXPECT.map(function(e,i){return '<button data-bexp="'+i+'" class="'+(store('block:exp')===String(i)?'on':'')+'">'+esc(e)+'</button>'}).join('')+'</div>'+
     (store('block:exp')!==''?'<p class="muted" data-copyline>Before the trip, my guess about who leaves the trash: '+esc(EXPECT[+store('block:exp')])+'.</p>':'')+
     box(t.id+':block:feel','What do you expect to feel when you pick up trash in Memphis?')+
     box(t.id+':block:look','What will you look for on the real street that you would not have looked for before?')+
     '<p class="muted">These stay on this device. After the trip, the reflection will show them to you again.</p>'+
     '<p class="seenav"><a class="btn ghost" href="#memphis/labs/HOME">Next: try it on your own block →</a> <a class="btn" href="#memphis/labs/CARD">Print the pocket card →</a></p></div>':
     '<p class="muted">Look at '+(8-n)+' more thing'+(8-n===1?'':'s')+' on the block to finish.</p>');
  root.querySelectorAll('.hs').forEach(function(g){var go=function(){BK.seen[g.dataset.it]=1;BK.last=g.dataset.it;draw();var cd=root.querySelector('#bk-card');if(cd&&cd.scrollIntoView&&window.innerWidth<760)cd.scrollIntoView({block:'nearest'})};
   g.onclick=go;g.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();go();var x=root.querySelector('[data-it="'+g.dataset.it+'"]');x&&x.focus()}};if(BK.seen[g.dataset.it])g.classList.add('done')});
  root.querySelectorAll('[data-li]').forEach(function(b){b.onclick=function(){BK.seen[b.dataset.li]=1;BK.last=b.dataset.li;draw()}});
  var lb=root.querySelector('[data-list]');lb.onclick=function(){BK.list=!BK.list;draw()};
  root.querySelectorAll('[data-bexp]').forEach(function(b){b.onclick=function(){store('block:exp',b.dataset.bexp);draw()}});
  root.querySelectorAll('textarea[data-k]').forEach(function(x){x.oninput=function(){store(x.dataset.k,x.value)}})}
 draw()};

/* ---------- 2. Your own block first ---------- */
var HOMEQ=[
 ['h1','How often is trash picked up on this street, and who pays for it?',N('**Denver** charges $9 to $21 a month for trash, by cart size, with recycling and compost included, and an instant rebate of up to 100% for low-income households.','9News Denver','https://www.9news.com/article/money/denver-trash-pickup/73-36f5480b-66db-44f1-82ea-163afe7457ef')],
 ['h2','Is there a trash can at the nearest bus stop? Is there a bus stop at all? How often does the bus come?'],
 ['h3','If your family had a couch to get rid of, how would you do it here?',N('Denver picks up large items once a month for households on city trash service.','Mile High on the Cheap','https://www.milehighonthecheap.com/denver-trash-collection-fee','care')],
 ['h4','Who keeps this street clean: the city, a homeowners association, school custodians, neighbors, you?'],
 ['h5','What surprised you about your own street?']];
var HM=sget('home:tally',{found:{},care:{}});
function homeRows(list,key,cls){return list.map(function(f){var n=HM[key][f.id]||0,sq='';for(var i=0;i<n;i++)sq+='<i class="'+cls+(cls==='pk'?' pk-'+f.id:'')+'"></i>';
  return '<div class="pk-row"><div class="pk-l"><b>'+esc(f.label)+'</b>'+(f.r.safe?' <span class="pill no">do not touch</span>':'')+' <span class="muted">'+n+'</span></div><div class="pk-sq">'+sq+'</div><div class="pm"><button data-hm="'+key+':'+f.id+'" aria-label="One less: '+esc(f.label)+'"'+(n?'':' disabled')+'>−</button><button data-hp="'+key+':'+f.id+'" aria-label="One more: '+esc(f.label)+'">+</button></div></div>'}).join('')}
function homeSum(){var a=TRASH.filter(function(f){return HM.found[f.id]}).map(function(f){return f.label.toLowerCase()+' '+HM.found[f.id]}),b=CAREL.filter(function(f){return HM.care[f.id]}).map(function(f){return f.label.toLowerCase()+' '+HM.care[f.id]});
  return {t:a,c:b,line:(a.length?'On my own block I picked up: '+a.join(', ')+'. ':'')+(b.length?'Signs of care I saw: '+b.join(', ')+'.':'')}}
window.LAB_KINDS.Home=function(t,c,root){
 function draw(){var s=homeSum(),where=store('home:where');
  root.innerHTML='<div class="claim"><b>Start with your own street.</b> Every street has trash and every street has care. The difference between streets is mostly how often trash is picked up, who is paid to do it, and what it costs to get rid of things. Looking at home first is how you will see Memphis fairly.</div>'+
   '<p class="muted">Go in daylight, with family or a group. Wear gloves. <b>Do not touch</b> needles, broken glass or anything medical, and leave anything that looks like someone’s belongings. This is for your own street or the streets around RJ, not someone else’s neighborhood.</p>'+
   '<p><b>Where did you walk?</b></p><div class="wchoices">'+['My own street','The streets around RJ','Another street I know well'].map(function(w){return '<button data-where="'+esc(w)+'" class="'+(where===w?'on':'')+'">'+esc(w)+'</button>'}).join('')+'</div>'+
   (where?'<p class="muted" data-copyline>Where I walked: '+esc(where)+'.</p>':'')+
   '<h3>What you picked up</h3>'+TRASHG.map(function(g){return '<p class="kick pk-g">'+esc(g[0])+'</p><div class="pk-grid">'+homeRows(TRASH.filter(function(x){return x.g===g[0]}),'found','pk')+'</div>'}).join('')+
   '<h3>Signs of care you saw</h3><div class="pk-grid">'+homeRows(CAREL,'care','pkc')+'</div>'+
   '<p class="muted" data-copyline>'+esc(s.line)+'</p>'+
   '<h3>How is your street served?</h3>'+HOMEQ.map(function(q){return (q[2]?'<p class="rfact" style="margin-bottom:0">'+md(q[2].text)+' <small>Source: '+esc(q[2].src)+' '+(q[2].mark==='care'?'<span class="pill care">read with care</span>':'<span class="pill ok">checked</span>')+' · '+link(q[2].url,'Check it yourself')+'</small></p>':'')+box(t.id+':home:'+q[0],q[1])}).join('')+
   '<p class="muted">Your counts stay on this device. After the trip, the reflection puts your street next to the Memphis street.</p>'+
   '<p class="seenav"><a class="btn" href="#memphis/labs/CARD">Print the pocket card →</a></p>';
  root.querySelectorAll('[data-where]').forEach(function(b){b.onclick=function(){store('home:where',b.dataset.where);draw()}});
  root.querySelectorAll('[data-hp],[data-hm]').forEach(function(b){b.onclick=function(){var plus=!!b.dataset.hp,a=(b.dataset.hp||b.dataset.hm).split(':');HM[a[0]][a[1]]=Math.max(0,(HM[a[0]][a[1]]||0)+(plus?1:-1));sset('home:tally',HM);draw();var x=root.querySelector('[data-h'+(plus?'p':'m')+'="'+a.join(':')+'"]');x&&!x.disabled&&x.focus()}});
  root.querySelectorAll('textarea[data-k]').forEach(function(x){x.oninput=function(){store(x.dataset.k,x.value)}})}
 draw()};

/* ---------- 3. The pocket card: printed, because there are no phones on the street ---------- */
function pcard(){var tl=TRASHG.filter(function(g){return g[0]!=='Other'}).map(function(g){return '<li><b>'+esc(g[0])+':</b> '+g[1].map(function(x){return esc(x[1].replace(/ \(.*\)/,''))}).join(' · ')+'</li>'}).join('');
 var cl=CARE.filter(function(x){return x[0]!=='other2'}).map(function(x){return '<li>▢ '+esc(x[1])+'</li>'}).join('');
 return '<div class="pcard"><div class="pc-side"><p class="pc-h">Trash pickup · Memphis</p>'+
  '<p class="pc-k">Safety first</p><ul><li>Gloves on.</li><li><b>Do not touch</b> a needle, a shell casing, broken glass or anything medical. Tell an adult.</li><li>Clothes, papers or a blanket by a tent may be someone’s belongings, not trash. Leave them. Tell an adult.</li><li>A memorial is never trash. Leave it as it is.</li></ul>'+
  '<p class="pc-k">Notice three things</p><ol><li>What is <b>sold</b> and <b>advertised</b> here?</li><li>How is the street <b>served</b>? Cans, pickup, the bus stop, the vacant lot.</li><li>Who is <b>taking care</b> of it?</li></ol>'+
  '<p class="pc-k">If a neighbor talks to you</p><p>Stop and listen. Let them lead. Ask about the street, not about their life.</p>'+
  '<p class="pc-k">Remember one thing</p><p>Pick one thing you held and one sign of care you saw. You will write about both when you get home.</p></div>'+
  '<div class="pc-side"><p class="pc-k">What I picked up (mark with a pen)</p><ul class="pc-t">'+tl+'</ul>'+
  '<p class="pc-k">Signs of care I saw</p><ul class="pc-c">'+cl+'</ul><p class="pc-f">Raider Immersions · rjedtech.github.io/Raider-Immersions · After the trip: Labs → Read the street</p></div></div>'}
window.LAB_KINDS.Card=function(t,c,root){
 root.innerHTML='<p>Students will not have phones on the street, so this goes in a pocket. Each card is a half-sheet with everything on one side; one printed page makes two cards. Cut along the middle and fold.</p>'+
  '<p><button class="btn" data-print>Print the pocket cards</button> <span class="muted">Print one-sided, portrait.</span></p>'+
  '<div class="pc-sheet">'+pcard()+pcard()+'</div>';
 root.querySelector('[data-print]').onclick=function(){document.body.classList.add('print-pcard');window.print();setTimeout(function(){document.body.classList.remove('print-pcard')},500)}};

T.interactive.BLOCK={kind:'Block',title:'Trash pickup 1 · Before: walk one block',question:'A composite Memphis street. Pick up the trash, flag what you should never touch, and notice what people take care of. Each thing points to something about the street. Do this in class before the trip.',
 notice:'On this block the trash points to what is sold, advertised and dumped here, and to how the street is served. The care points to the people who keep it going anyway. Neither pile tells you who the neighbors are; only they can.',
 yourCall:'In two sentences: what is one thing on the block that you would have judged before, and what is behind it?'};
T.interactive.HOME={kind:'Home',title:'Trash pickup 2 · Before: your own block first',question:'The same two lists, on your own street or the streets around RJ. Every street has trash and care; what differs is how it is served.',
 notice:'Most students find trash on their own street too. What usually differs is how often it is collected, who is paid to collect it, and what it costs to get rid of a couch.',
 yourCall:'What did your own street teach you that you want to remember in Memphis?'};
T.interactive.CARD={kind:'Card',title:'Trash pickup 3 · During: the pocket card',question:'No phones on the street. Print the half-sheet: safety, three things to notice, what to do if a neighbor talks to you, and two lists to mark in pen. One page makes two cards.',
 notice:'The card is short on purpose. The thinking happens before and after; on the street, the job is to notice and to listen.',yourCall:'Leaders: anything to add for your group?'};
T.interactive.PICKUP.title='Trash pickup 4 · After: read the street';T.interactive.PICKUP.afterOnly=true;

/* ---------- Different households, a different mix (14 Dec 2026) ----------
   No barrier is ranked. Each composite household meets its own mix of barriers; changing one thing changes the mix.
   Households are composites drawn from each barrier's "One day" line. They are not real families and not people students will meet.
   No numbers here: every line points to the barrier page, where each number has its source, mark and link.
   Barriers are found by the start of their title, so the lab survives any change in barrier order. */
var MIXB={evict:'The eviction docket',bed:'No bed tonight',school:'The district line',air:'Water underneath',map:'The map drawn earlier',pay:'Pay with no safety net',food:'Food',
 start:'Starting over',papers:'Papers',loan:'What a loan costs',stop:'Stopped and watched',ill:'Living with illness',bus:'Getting there'};
function mixIdx(k){for(var i=0;i<T.barriers.length;i++)if(bare(T.barriers[i].title).indexOf(MIXB[k])===0)return i;return -1}
function mixName(k){var i=mixIdx(k);return i<0?MIXB[k]:bare(T.barriers[i].title).split(/ [—:] |: | — /)[0]}
var MIXH=[
 {id:'renter',label:'A mother who rents, paid by the hour at a warehouse',
  facts:['Rents an apartment in a large complex','Paid by the hour, with no paid sick days','Drives an older car to work','Two children in public school'],
  on:{pay:'When a child is sick she stays home, and the day is not paid.',
      evict:'One short paycheck can make the rent a week late, and a late week can become a court filing that stays on her record.',
      loan:'When the car needs a repair, the fastest money is a loan against the car itself.',
      school:'Her children’s school is old and half full, the kind the district is deciding whether to close.',
      stop:'She drives every day. A dim light or an expired tag can mean a traffic stop, and stops like these fall hardest on Black drivers.'},
  ifs:[{t:'The car breaks down for good',add:{bus:'Now the trip to work depends on a bus that may come once an hour.',food:'Groceries are now as far as she can carry them from the nearest store.'},drop:['loan','stop'],note:'Two barriers leave and two arrive. Losing the car did not make the week easier.'},
       {t:'Her employer starts offering paid sick days',drop:['pay'],note:'This was one employer’s choice. No Tennessee law requires it, so the next job may not have it.'}]},
 {id:'record',label:'A man with a conviction from ten years ago, staying with a cousin',
  facts:['A felony record that is ten years old','No lease in his own name','No car','Applying for warehouse work'],
  on:{papers:'Job and apartment applications both ask about a record, however old it is.',
      pay:'The jobs still open to him pay by the hour and come with few protections.',
      bus:'Without a car, the warehouses with openings are an hour or more away by bus.'},
  ifs:[{t:'His cousin has to move out',add:{bed:'With no lease and a record, he may have nowhere to sleep, and sleeping outside can bring a new charge.'},note:'One change in someone else’s life brings a new barrier into his.'},
       {t:'A free clinic clears his record',drop:['papers'],note:'Memphis court clerks and volunteers already run clinics like this.'}]},
 {id:'arrived',label:'A father who arrived as a refugee last year, with his family',
  facts:['Came with legal status, after years of screening','Trained in a profession in his home country','Works a night shift, the first job he was offered','Learning English'],
  on:{start:'Help from the resettlement agency lasts only a few months, and the first job offered has to be taken.',
      pay:'The night shift pays by the hour, far below what his training earned at home.',
      papers:'Which benefits his family can use depends on the exact papers they hold.',
      bus:'Few buses run when a night shift ends.'},
  ifs:[{t:'The first months of support end',add:{evict:'Now the whole rent comes from one hourly paycheck.',loan:'With no credit history here, a bank is unlikely to lend, so a costly lender is what is left.'},note:'Nothing about the family changed. A deadline passed.'},
       {t:'A coworker sells him a used car',add:{loan:'The car is bought on credit from the kind of lender that will take a new arrival.',stop:'He now drives at night, when a small equipment problem is most likely to be noticed.'},drop:['bus'],note:'One barrier leaves and two arrive.'}]},
 {id:'owner',label:'A grandmother who owns her home in a neighborhood marked red on the 1930s lending map',
  facts:['Owns the house her parents bought','Lives on a fixed income','Does not drive','Raising a grandchild'],
  on:{map:'Lenders were told for decades not to lend on her street, and houses there are still worth less than the same house a few miles away.',
      food:'The nearest full grocery store is two bus rides away.',
      bus:'Every errand and appointment is planned around the bus.',
      school:'Her grandchild’s school is one of the old buildings waiting for repairs.'},
  ifs:[{t:'A grocery store opens within walking distance',drop:['food'],note:'Neighbors in several Memphis neighborhoods have worked for exactly this.'},
       {t:'The roof starts to leak',add:{loan:'A low-value house and a fixed income make a bank loan hard to get, which leaves lenders that charge far more.'},note:'The map drawn before she was born shows up in what a roof repair costs her now.'}]},
 {id:'boxtown',label:'A family in Southwest Memphis, near the industrial corridor',
  facts:['Own a home that has been in the family for generations','One parent works at a hospital, paid by the hour','A child with asthma','One car'],
  on:{air:'Refineries, a power plant and now a data center’s turbines are close to their home and school.',
      ill:'A child’s asthma means regular medicine and sometimes the emergency room.'},
  ifs:[{t:'The parent’s hours are cut and the job’s insurance ends',add:{pay:'Tennessee did not expand Medicaid, so a working parent can earn too much for TennCare and too little to buy insurance.'},note:'The illness did not change. Who pays for it did.'},
       {t:'The car is in the shop for a month',add:{bus:'Clinic visits and the pharmacy now depend on the bus.'},note:'Count how many households on this page are one car repair away from a different week.'}]},
 {id:'outside',label:'A man who has had no home of his own for a year',
  facts:['Sleeps in a shelter when there is a bed, and outside when there is not','Does day labor when he can get it','Lost his ID','Has a long-term illness and no regular doctor'],
  on:{bed:'Shelter beds run out, and sleeping on public land can be charged as a crime.',
      papers:'Without an ID he cannot be hired on the books, rent a room or pick up a prescription.',
      pay:'Day labor pays in cash, by the day, with nothing if he is hurt.',
      ill:'An illness that needs steady care is hard to manage without a doctor, a fridge or a place to rest.',
      bus:'The shelter, the clinic and the day-labor corner are in three different parts of the city.'},
  ifs:[{t:'A housing program places him in an apartment',drop:['bed'],note:'Memphis agencies do this now. The other barriers do not leave when the keys arrive, but each one gets easier to work on.'},
       {t:'A clinic near the shelter takes him as a patient',drop:['ill'],note:'Church-based and free clinics in Memphis already do this work.'}]}];
/* The same household under Colorado and Denver rules (14 Dec 2026). Reasons come only from each barrier's own Denver note
   and from the loan lab; no numbers are repeated here. leave:1 = the barrier leaves this household's week. */
var MIXD={
 pay:{leave:1,t:'Colorado sets a higher minimum wage, requires paid sick days at every employer and covers low-income working adults through Medicaid. A rule helps only where it is enforced.'},
 loan:{leave:1,t:'Colorado voters capped what a small loan can cost, so the fastest cash is far cheaper there. The loan lab shows the difference.',href:'#memphis/labs/E'},
 evict:{t:'Rent is high in Denver too, and many Colorado renters are stretched to pay it.'},
 bed:{t:'Colorado does not make camping a felony, but Denver bans it by city ordinance, and people still sleep outside.'},
 school:{t:'Denver families can choose a school outside their zone, but getting there limits who can use the choice. Denver had its own fight over a district line.'},
 air:{t:'Denver has its own industrial corridor, along I-70, beside homes and a refinery.'},
 map:{t:'Denver was graded by the same federal lending maps, and the neighborhoods marked worst were later cut by highways.'},
 food:{t:'Food assistance is a federal program, so the benefit is the same in both states. Where the grocery stores are is not set by the state.'},
 start:{t:'Refugee support follows federal rules, so the deadlines are the same in Colorado.'},
 papers:{t:'A record or a missing ID follows a person across a state line.'},
 stop:{t:'Denver has changed who answers some 911 calls and cut back its license-plate cameras. Traffic stops are still part of policing there.'},
 ill:{t:'Colorado’s Medicaid covers more working adults, which changes who pays. The illness and the trip to the clinic stay.'},
 bus:{t:'Fewer Denver households go without a car, but a household with no car depends on the bus there too.'}};
var MIXDH={outside:{pay:{t:'Cash day labor sits outside wage and sick-leave rules in Denver too. A rule helps only where it is enforced.'}}};
function mixDen(hid,k){return (MIXDH[hid]&&MIXDH[hid][k])||MIXD[k]}
window.LAB_KINDS.Mix=function(t,c,root){
 var st={h:store('memphis:mix:h')||'',w:{},dv:false};
 function draw(){
  var mine=store('memphis:mix:mine')||'',H=MIXH.filter(function(x){return x.id===st.h})[0],h='';
  h+='<div class="claim"><b>These households are composites.</b> Each one is put together from what the numbers and local reporting on this site say is common in Memphis. They are not real families, and they are not people you will meet. No household meets every barrier, and no two meet the same mix.</div>'+
   '<p><b>When you meet someone in Memphis, they are not one of these households. Do not fit a person to a page.</b></p>';
  h+='<div class="sec"><p class="kick">Researching one barrier with a partner?</p><p class="muted" style="margin-top:0">Choose it, and each household will ask you about it. You can skip this.</p><p>'+
   Object.keys(MIXB).map(function(k){return '<button class="btn'+(mine===k?'':' ghost')+'" style="margin:0 6px 6px 0;padding:6px 10px;font-size:14px" data-mine="'+k+'">'+esc(mixName(k))+'</button>'}).join('')+'</p></div>';
  h+='<h3>Pick a household</h3><div class="wchoices">'+MIXH.map(function(x){return '<button data-h="'+x.id+'" class="'+(st.h===x.id?'on':'')+'">'+esc(x.label)+'</button>'}).join('')+'</div>';
  if(H){
   var w=st.w[H.id]||{},on={},added={},dropped=[],notes=[];
   Object.keys(H.on).forEach(function(k){on[k]=H.on[k]});
   H.ifs.forEach(function(f,i){if(!w[i])return;notes.push(f.note);(f.drop||[]).forEach(function(k){if(on[k]){delete on[k];dropped.push(k)}});Object.keys(f.add||{}).forEach(function(k){if(!on[k]){on[k]=f.add[k];added[k]=1}})});
   var keys=Object.keys(MIXB).filter(function(k){return on[k]}),rest=Object.keys(MIXB).filter(function(k){return !on[k]&&dropped.indexOf(k)<0});
   var changed=H.ifs.filter(function(f,i){return w[i]}).map(function(f){return f.t});
   h+='<div class="fam walked"><h4>'+esc(H.label)+'</h4><ul>'+H.facts.map(function(f){return '<li>'+esc(f)+'</li>'}).join('')+'</ul></div>';
   h+='<p class="kick">Change one thing</p><div class="wchoices">'+H.ifs.map(function(f,i){return '<button data-if="'+i+'" class="'+(w[i]?'on':'')+'" aria-pressed="'+!!w[i]+'">'+(w[i]?'✓ ':'')+esc(f.t)+'</button>'}).join('')+'</div>'+
    (notes.length?notes.map(function(n){return '<p class="rfact">'+esc(n)+'</p>'}).join(''):'');
   function bcard(k,txt,extra){var i=mixIdx(k);return '<a class="area-btn" href="'+((extra&&extra.href)||MEM+(i+1))+'"'+(mine===k?' aria-current="true"':'')+'><span class="n">'+(i+1)+'</span><b>'+esc(mixName(k))+(added[k]?' <span class="pill care">new</span>':'')+(mine===k?' <span class="pill ok">yours</span>':'')+'</b><span style="display:block;margin-top:6px">'+esc(txt)+'</span></a>'}
   h+='<p><button class="btn'+(st.dv?'':' ghost')+'" data-dv aria-pressed="'+st.dv+'">'+(st.dv?'✓ ':'')+'The same household under Colorado and Denver rules</button></p>';
   if(!st.dv){
    h+='<p class="kick">The barriers in this household’s week: '+keys.length+' of '+T.barriers.length+'</p><div class="areas">'+keys.map(function(k){return bcard(k,on[k])}).join('')+'</div>';
    if(dropped.length)h+='<p><b>No longer in the mix:</b> '+dropped.map(function(k){return esc(mixName(k))}).join(', ')+'.</p>';
    h+='<p class="muted">Not in this household’s week, as far as these facts tell us: '+rest.map(function(k){return link(MEM+(mixIdx(k)+1),mixName(k))}).join(' · ')+'.</p>';
   }else{
    var lv=keys.filter(function(k){return mixDen(H.id,k).leave}),sy=keys.filter(function(k){return !mixDen(H.id,k).leave});
    h+='<p class="rfact">This is the same household with one thing changed: the state it lives in. Some rules are different there. Many things are not.</p>';
    h+='<p class="kick">Leave the week under Colorado and Denver rules: '+lv.length+'</p>'+(lv.length?'<div class="areas">'+lv.map(function(k){return bcard(k,mixDen(H.id,k).t,mixDen(H.id,k))}).join('')+'</div>':'<p class="muted">None of this household’s barriers leave.</p>');
    h+='<p class="kick">Stay in the week: '+sy.length+'</p>'+(sy.length?'<div class="areas">'+sy.map(function(k){return bcard(k,mixDen(H.id,k).t,mixDen(H.id,k))}).join('')+'</div>':'<p class="muted">None stay.</p>');
    h+='<p class="muted">Each card opens the barrier page, where the note on Denver gives the sources.</p>';
    h+='<p class="muted" data-copyline>Under Colorado and Denver rules: '+(lv.length?'leave: '+esc(lv.map(mixName).join(', ')):'none leave')+'; '+(sy.length?'stay: '+esc(sy.map(mixName).join(', ')):'none stay')+'.</p>';
    h+='<label class="ans"><span>Which barriers stayed, and why would a state line not move them?</span><textarea data-k="memphis:mix:den:'+H.id+'" rows="3">'+esc(store('memphis:mix:den:'+H.id))+'</textarea></label>'}
   h+='<p class="muted" data-copyline>Household: '+esc(H.label)+'. '+(changed.length?'I changed: '+esc(changed.join('; '))+'. ':'')+'Barriers in its week: '+esc(keys.map(mixName).join(', '))+'.</p>';
   if(mine){var q=on[mine]?'Your barrier, '+mixName(mine)+', is in this household’s week. What do you understand about this household’s week now that you would have missed before your research?'
      :'Your barrier, '+mixName(mine)+', is not in this household’s week. What one change in their life would bring it in?';
    h+='<label class="ans"><span>'+esc(q)+'</span><textarea data-k="memphis:mix:q:'+H.id+':'+mine+'" rows="3">'+esc(store('memphis:mix:q:'+H.id+':'+mine))+'</textarea></label>'}
   h+='<label class="ans"><span>Which two barriers in this household’s week make each other worse? How?</span><textarea data-k="memphis:mix:pair:'+H.id+'" rows="3">'+esc(store('memphis:mix:pair:'+H.id))+'</textarea></label>';
   h+='<p class="muted">Now pick a different household. Notice which barriers come back, and which ones only one household meets.</p>'}
  root.innerHTML=h;
  root.querySelectorAll('[data-mine]').forEach(function(b){b.onclick=function(){store('memphis:mix:mine',mine===b.dataset.mine?'':b.dataset.mine);draw()}});
  root.querySelectorAll('[data-h]').forEach(function(b){b.onclick=function(){st.h=b.dataset.h;store('memphis:mix:h',st.h);draw()}});
  var dvb=root.querySelector('[data-dv]');if(dvb)dvb.onclick=function(){st.dv=!st.dv;draw();var x=root.querySelector('[data-dv]');x&&x.focus()};
  root.querySelectorAll('[data-if]').forEach(function(b){b.onclick=function(){var w=st.w[st.h]=st.w[st.h]||{};w[b.dataset.if]=!w[b.dataset.if];draw();var x=root.querySelector('[data-if="'+b.dataset.if+'"]');x&&x.focus()}});
  root.querySelectorAll('textarea[data-k]').forEach(function(x){x.oninput=function(){store(x.dataset.k,x.value)}})}
 draw()};
T.interactive.MIX={kind:'Mix',title:'Different households, a different mix',question:'No two households in Memphis meet the same barriers. Pick a household, see which barriers are in its week, then change one thing and watch the mix change.',
 notice:'No barrier came first or mattered most for everyone. What mattered was the mix, and how one barrier made another worse. A single change (a car, a deadline, a cousin moving) could bring in a barrier that was not there the week before. Changing the state changed part of this household’s week. It did not change all of it.',
 yourCall:'After looking at three households: which barrier showed up most often, and which one would you have missed if you had only met one household?'};

/* pointers: Before you go (parts 1 to 3) and After you return (part 4) */
var prevBefore=T.beforeExtra;
T.beforeExtra=function(p){if(prevBefore)prevBefore(p);var d=document.createElement('div');
 d.innerHTML='<div class="sec"><p class="kick">If your group does a trash pickup</p><div class="grid">'+
  '<a class="card seefirst" href="#memphis/labs/BLOCK"><span class="badge ready">1 · In class</span><h3>Walk one block</h3><div class="meta">A composite Memphis street. Pick up, flag, notice, and see what each thing points to.</div></a>'+
  '<a class="card" href="#memphis/labs/HOME"><span class="badge ready">2 · At home</span><h3>Your own block first</h3><div class="meta">The same two lists on your own street, so you see Memphis fairly.</div></a>'+
  '<a class="card" href="#memphis/labs/CARD"><span class="badge ready">3 · On the street</span><h3>The pocket card</h3><div class="meta">Print it. No phones on the street.</div></a></div></div>';
 p.insertBefore(d.firstChild,p.firstChild)};
T.afterExtra=function(p){var d=document.createElement('div');
 d.innerHTML='<a class="card seefirst" href="#memphis/labs/PICKUP" style="display:block;margin:0 0 16px"><span class="badge ready">4 · If your group did a trash pickup</span><h3>Read the street</h3><div class="meta">From memory: what you picked up, the care you saw, what each points to, and what the neighbors would want you to remember. Your predictions from before the trip are waiting.</div></a>';
 p.insertBefore(d.firstChild,p.firstChild)};
var pkMove=T.interactive.PICKUP;delete T.interactive.PICKUP;T.interactive.PICKUP=pkMove;
})();

/* ---- Memphis addendum (15 Dec 2026): Before you go: read, watch, look; three fences; two theology connections.
   Teacher-only items (Part F, Feed sixty, D-UTILITY and D-COURTS anchors, Tour of Possibilities) are NOT here:
   they are in the private Memphis teacher notes. Cards are tagged by barrier, never by site. ---- */
(function(){'use strict';
var T=window.TRIPS&&window.TRIPS.memphis;if(!T)return;
var HOUSING='Who in Denver is one rent increase away from moving, and how would you know?',
    SCHOOL='Which Denver-area high schools would be big green circles on EdGap, and which wouldn’t? Where is RJ?';
T.resources={
 title:'Before you go: read, watch, look',
 lede:'Pick from these before the week. Each card says what it is, how long it takes, which barrier it helps you see, and a question to bring home to Denver.',
 groups:[
 {h:'For everyone',items:[
  {kind:'Read',title:'Memphis Burning',by:'Preston Lauterbach, Places Journal (7 Mar 2016)',url:'https://placesjournal.org/article/memphis-burning/',time:'About 25 minutes',mark:'ok',
   what:'A long article arguing that inequality in Memphis was built on purpose, through housing policy and who held political power, starting with the Crump machine. It runs from the burning of the Church family’s mansion in 1953, through slum clearance and segregated public housing, to the suburbs leaving the merged school district after 2011.',
   care:'Historical figures are quoted using racial slurs. It describes a bombing and a mob, and mentions an abuse allegation against a city official. Its facts are as of 2016.',
   bars:['The map drawn earlier','The district line'],d:[['D-HOUSING',HOUSING],['D-SCHOOL',SCHOOL]]},
  {kind:'Watch',title:'Black Ice',by:'Reel Rock, Season 7, Episodes 9 and 10 (Red Bull TV)',url:'https://www.redbull.com/za-en/episodes/reel-rock-s7-e10',time:'Two parts, 25 and 23 minutes',mark:'ok',
   what:'Climbers from Memphis Rox, a Memphis climbing gym, travel to Montana to learn ice climbing with mentors Manoah Ainuu, Conrad Anker and Fred Campbell. It meets young Memphians doing something hard and new, not as a list of what they lack. (Not the 2022 hockey film with the same name.)',
   note:'The link opens Part 2; Part 1 is listed on the same page.',
   d:[['D-LADDER','What does it cost to climb in Colorado, and who gets to?'],['D-COMMON','Who in Denver gets the mountains for free?']]},
  {kind:'Watch',title:'The Memphis 13',by:'Documentary by Daniel Kiel, with a classroom discussion guide; listed by Choose901 (Jul 2020)',url:'https://choose901.com/4-racial-reconciliation-resources-for-kids-in-memphis/',time:'35 minutes',mark:'ok',
   what:'In October 1961, thirteen Black first graders desegregated four all-white Memphis elementary schools. As adults, they tell what it was like.',
   bars:['The district line'],d:[['D-SCHOOL',SCHOOL]]}]},
 {h:'For research',items:[
  {kind:'Look',title:'EdGap',by:'Memphis Teacher Residency',url:'https://www.edgap.org#11/35.1143/-89.9437',time:'Explore it',mark:'care',
   what:'A map of high schools in 31 states. Each circle is a high school: bigger and greener means a higher average SAT or ACT score. The blue behind the circles is household income: darker means higher.',
   care:'The site does not say what years its scores come from, so use it for the pattern, not for today’s numbers. States test differently, so compare schools within one state.',
   ask:'Find Memphis. Where are the big green circles, and where is the blue darkest? Then read the next card.',
   bars:['The district line'],d:[['D-SCHOOL',SCHOOL],['D-LADDER']]},
  {kind:'Read',title:'Local schools reach 100% college acceptance',by:'Choose901 (8 Jun 2022)',url:'https://choose901.com/local-schools-reach-100-college-acceptance/',time:'Short read',mark:'care',
   what:'Two charter high schools that serve students from the city’s poorest zip codes, Collegiate School of Memphis and Soulsville Charter School, reported that **100%** of their graduates were accepted to college. The story counts **over $8 million** in scholarships and grants, from Soulsville’s numbers.',
   care:'Choose901 is run by City Leadership, the same nonprofit that runs Serve901, our host. This is a promotional story about schools it supports.',
   ask:'What does the EdGap map show? What does this story show? What does neither show?',
   bars:['The district line'],d:[['D-LADDER']]},
  {kind:'Read',title:'MLK50: Justice Through Journalism',by:'A nonprofit Memphis newsroom on poverty, power and policy, founded in 2017 by Wendi C. Thomas',url:'https://mlk50.com/',time:'Pick one story',mark:'ok',
   what:'Start with one of these:',
   stories:[
    {t:'1 in 5 Memphis households had its utilities cut off in 2025',u:'https://mlk50.com/2026/08/12/1-in-5-memphis-households-had-its-utilities-cut-off-in-2025-and-disconnections-are-on-the-rise/',mark:'ok',
     s:'MLGW’s own records, obtained by MLK50: **75,378** of **379,420** households lost power, gas or water at least once for nonpayment, a rate of **19.9%** (MLK50, Aug 2026).',
     d:[['D-UTILITY','Who in your house would know what to do if the gas were shut off in February?']]},
    {t:'These 100 Memphis apartment complexes filed nearly 10,000 evictions in 2025',u:'https://mlk50.com/2026/06/02/these-100-memphis-apartment-complexes-filed-for-nearly-10000-evictions-in-2025-is-your-home-among-them/',mark:'care',
     s:'The top 100 complexes filed **9,781** evictions. About **81%** of Memphis renters facing eviction (Apr 2024 to Apr 2025) were Black, against **67%** of all renters; the 81% is an Eviction Lab estimate (MLK50, Jun 2026).',
     bars:['The eviction docket'],d:[['D-HOUSING',HOUSING]]}]},
  {kind:'Research',title:'Memphis nonprofits to know about',by:'Choose901 (Dec 2024, updated Dec 2025)',url:'https://choose901.com/memphis-non-profits-to-know-about/',time:'One organization each',mark:'ok',
   what:'A long list of Memphis nonprofits, sorted by what they do. Split it up: each of you takes one organization and finds out what it does, who it serves and which barrier it works on. Some to start with: Advance Memphis (jobs), Church Health (faith-based health care), Community Alliance for the Homeless, Hospitality Hub, Just City, Latino Memphis and the other immigration and refugee groups on the list, Memphis Athletic Ministries, Mid-South Food Bank, Neighborhood Christian Center, Streets Ministries.',
   bars:['No bed tonight','Pay with no safety net','Food','Starting over','Stopped and watched','Living with illness'],
   d:[['D-HEALTH'],['D-HOUSING'],['D-WAGE'],['D-IMMIGRATION'],['D-LANGUAGE']]}]},
 {h:'Go deeper',items:[
  {kind:'Read',title:'Books from our host’s reading list',by:'Serve901, recommended reading (Dec 2026)',time:'Longer',
   what:'*The Last Segregated Hour* (Stephen R. Haynes, 2012), on the kneel-ins at Memphis churches. *Just Mercy* (Bryan Stevenson, 2014). *The American Plague* (Molly Caldwell Crosby, 2003), on the 1878 yellow fever epidemic. *Beale Street Dynasty* (Preston Lauterbach, 2015). Also on the list: *The New Jim Crow* (Michelle Alexander), *Hellhound on His Trail* (Hampton Sides), *Respect Yourself* and *It Came from Memphis* (Robert Gordon), *Why Are All the Black Kids Sitting Together in the Cafeteria?* (Beverly Daniel Tatum), *Country Soul* (Charles Hughes).'},
  {kind:'Read',title:'Court Watch',by:'Just City, Judicial Report (Nov 2022), as covered by the Memphis Flyer',url:'https://www.memphisflyer.com/just-citys-court-watch-grades-county-judges',time:'Short read',mark:'care',
   what:'Volunteers sit in Shelby County criminal courtrooms and score each judge from 1 to 4: Is court on time? Does the judge seem neutral? Are the accused and the victims treated with dignity? People with a hearing sometimes ask Court Watch to send someone, because they feel they are treated with more respect when someone is watching.',
   care:'This report is from 2022.',
   bars:['Stopped and watched'],d:[['D-COURTS','Have you ever been treated differently because someone was watching?']]}]}
 ]};

T.fences=(T.fences||[]).concat([
 {h:'I already know this',text:'Many of us grew up on Selma and Birmingham, and the civil rights story can feel like history we have already covered. In Memphis the 1968 sanitation strike is often only a footnote to Dr. King’s death, and the city’s present (evictions, utility cutoffs) is not in the textbook. Boredom can pass for knowledge.'},
 {h:'A trip at home counts less',text:'Classmates go to Honduras, Ecuador and Peru. It is easy to decide that Memphis is the lesser immersion, or that poverty in the United States is less real.'},
 {h:'The tourist’s Memphis',text:'Beale Street, barbecue, Graceland, the Pyramid. The city is sold as a place to visit, and that is the Memphis we meet first. *Memphis Burning* names the Pyramid as a business project that drew redevelopment money.'}]);

if(T.theology&&T.theology.readings)T.theology.readings=T.theology.readings.concat([
 '**Presence as witness.** People with a court date in Memphis sometimes ask a court-watch volunteer to sit in, because they are treated with more respect when someone is watching (Court Watch, on the *Before you go* tab). Encounter starts with showing up and seeing. Being present is already a way of honoring a person’s dignity.',
 '**Profit over people.** In 1892 a white mob destroyed the People’s Grocery because a Black-owned store was succeeding. Today the xAI turbines in Boxtown put a data center’s power ahead of the air its neighbors breathe. Both put what something earns ahead of who it harms. Encounter refuses that trade: it starts with the person in front of you, not with what they are worth.']);
})();

/* ---- Lab: Who gets cut off (Memphis addendum D2, 15 Dec 2026). One February bill, two cities.
   Every number carries its source and link; interest is simple monthly interest, our arithmetic. ---- */
(function(){'use strict';
var T=window.TRIPS&&window.TRIPS.memphis;if(!T||!window.LAB_KINDS)return;
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function store(k,v){try{if(v===undefined)return localStorage.getItem('imm:'+k)||'';localStorage.setItem('imm:'+k,v)}catch(e){return ''}}
function money(x){return '$'+(Math.round(x*100)/100).toFixed(2).replace(/\.00$/,'')}
function src(t,u,m){return ' <span class="muted">('+(u?'<a href="'+esc(u)+'" target="_blank" rel="noopener">'+esc(t)+'</a>':esc(t))+')</span> <span class="pill '+(m==='care'?'care':'ok')+'">'+(m==='care'?'read with care':'checked')+'</span>'}
var HOW='https://mlk50.com/2026/08/13/mlgw-utility-cutoffs-hit-low-income-memphians-the-hardest-how-do-they-actually-work/',
    RATE='https://mlk50.com/2026/08/12/1-in-5-memphis-households-had-its-utilities-cut-off-in-2025-and-disconnections-are-on-the-rise/';
var BILL=287,
    WAGE={m:{w:7.25,t:'U.S. Department of Labor',u:'https://www.dol.gov/agencies/whd/minimum-wage/state',l:'Tennessee uses the federal minimum, $7.25 an hour'},
          d:{w:19.29,t:'Denver Department of Finance',u:'https://denvergov.org/Government/Agencies-Departments-Offices/Agencies-Departments-Offices-Directory/Department-of-Finance/News/2025/Denver-Local-Minimum-Wage-Adjusts-to-19.29-per-Hour-for-2026',l:'Denver’s minimum wage, $19.29 an hour (2026)'}},
    LEND={m:[{id:'flex',l:'A flex loan',apr:2.795,s:'Tennessee allows flex loans up to 279.5% a year',t:'ProPublica',u:'https://www.propublica.org/article/flex-loans-tennessee-advance-financial'},
             {id:'card',l:'A credit card, if the credit file allows',apr:0.2119,s:'Average credit-card rate, 21.19% a year (Q3 2026)',t:'Federal Reserve G.19',u:'https://www.federalreserve.gov/releases/g19/20261106/g19.pdf'}],
          d:[{id:'pay',l:'A payday loan',apr:0.36,s:'Colorado caps payday loans at 36% a year (since 2019)',t:'CPR News',u:'https://cpr.org/2018/10/15/proposition-111-new-limitations-on-payday-lenders-explained'},
             {id:'card',l:'A credit card, if the credit file allows',apr:0.2119,s:'Average credit-card rate, 21.19% a year (Q3 2026)',t:'Federal Reserve G.19',u:'https://www.federalreserve.gov/releases/g19/20261106/g19.pdf'}]};
window.LAB_KINDS.Cutoff=function(t,c,root){
 var st={m:store('memphis:cut:m')||'flex',d:store('memphis:cut:d')||'pay',n:+(store('memphis:cut:n')||1)};
 function pick(city){return LEND[city].filter(function(x){return x.id===st[city]})[0]||LEND[city][0]}
 function cost(L){return BILL*L.apr/12*st.n}
 function draw(){
  var M=pick('m'),D=pick('d'),cm=cost(M),cd=cost(D),hm=(BILL+cm)/WAGE.m.w,hd=(BILL+cd)/WAGE.d.w,h='';
  h+='<div class="claim"><b>The household is a composite.</b> It is not a real family and not someone you will meet. The numbers are real.</div>';
  h+='<p>Say the February bill from MLGW, the city’s public utility for power, gas and water, comes to <b>'+money(BILL)+'</b>, the average monthly MLGW bill as of July 2025'+src('MLK50',HOW,'ok')+'. A winter bill can run higher. This month there is no money for it.</p>';
  h+='<h3>If they wait</h3><ol class="tl">'+
   '<li>After a cutoff notice, the household has <b>10 business days</b> to pay down the balance.</li>'+
   '<li>Then the <b>electricity</b> is cut first.</li>'+
   '<li><b>7 days</b> later, if nothing is paid, the <b>gas</b> is cut. In February, that is the heat.</li>'+
   '<li>From <b>20 days</b> after the electricity, the <b>water</b> can be cut.</li>'+
   '<li>Getting service back costs a <b>$58</b> reconnection fee, on top of the bill.</li></ol>'+
   '<p class="muted">All from MLGW’s policies as reported by'+src('MLK50',HOW,'ok')+'</p>'+
   '<p>MLGW has a winter shutoff pause, but only for seniors and disabled customers who owe <b>under $200</b>, and only if they are under $200 by 30 November'+src('MLK50',HOW,'ok')+'. A '+money(BILL)+' balance is over that line (our arithmetic).</p>'+
   '<p>In 2025, <b>75,378</b> of <b>379,420</b> MLGW households were cut off at least once for not paying, <b>19.9%</b>, about 1 in 5'+src('MLK50, from MLGW records',RATE,'ok')+'. The Denver figure is not on this site yet.</p>';
  h+='<h3>If they borrow</h3><p>How many months until they can pay it back? '+[1,2,3].map(function(n){return '<button class="btn'+(st.n===n?'':' ghost')+'" style="margin:0 6px 6px 0;padding:6px 12px" data-n="'+n+'" aria-pressed="'+(st.n===n)+'">'+n+'</button>'}).join('')+'</p>';
  function col(city,name,L,c2,hrs){return '<div class="fam walked"><h4>'+esc(name)+'</h4><div class="wchoices">'+LEND[city].map(function(x){return '<button data-'+city+'="'+x.id+'" class="'+(x.id===L.id?'on':'')+'" aria-pressed="'+(x.id===L.id)+'">'+esc(x.l)+'</button>'}).join('')+'</div>'+
   '<p>'+esc(L.s)+src(L.t,L.u,'ok')+'</p>'+
   '<p>Interest on '+money(BILL)+' for '+st.n+' month'+(st.n>1?'s':'')+': <b>'+money(c2)+'</b>. Paid back in all: <b>'+money(BILL+c2)+'</b>.</p>'+
   '<p>Hours of work at the minimum wage to pay it back: <b>'+(Math.round(hrs*10)/10)+'</b>. '+esc(WAGE[city].l)+src(WAGE[city].t,WAGE[city].u,'ok')+'</p></div>'}
  h+='<div class="rlist">'+col('m','In Memphis',M,cm,hm)+col('d','In Denver',D,cd,hd)+'</div>';
  h+='<p class="muted">Interest here is simple interest at the yearly rate, divided by 12, for each month borrowed. Hours are before taxes. Real loans add fees and terms, so real costs can be higher (our arithmetic).</p>';
  h+='<p class="muted" data-copyline>Who gets cut off: borrowing '+money(BILL)+' for '+st.n+' month'+(st.n>1?'s':'')+'. Memphis, '+esc(M.l.toLowerCase())+': '+money(cm)+' in interest, '+(Math.round(hm*10)/10)+' hours at $7.25. Denver, '+esc(D.l.toLowerCase())+': '+money(cd)+' in interest, '+(Math.round(hd*10)/10)+' hours at $19.29.</p>';
  h+='<label class="ans"><span>The bill is the same. What made keeping the heat on cost more in one city than the other, and who decided it?</span><textarea data-k="memphis:cut:why" rows="3">'+esc(store('memphis:cut:why'))+'</textarea></label>';
  h+='<label class="ans"><span>Who in your house would know what to do if the gas were shut off in February?</span><textarea data-k="memphis:cut:home" rows="3">'+esc(store('memphis:cut:home'))+'</textarea></label>';
  root.innerHTML=h;
  root.querySelectorAll('[data-n]').forEach(function(b){b.onclick=function(){st.n=+b.dataset.n;store('memphis:cut:n',String(st.n));draw();var x=root.querySelector('[data-n="'+st.n+'"]');x&&x.focus()}});
  ['m','d'].forEach(function(city){root.querySelectorAll('[data-'+city+']').forEach(function(b){b.onclick=function(){st[city]=b.dataset[city];store('memphis:cut:'+city,st[city]);draw();var x=root.querySelector('[data-'+city+'="'+st[city]+'"]');x&&x.focus()}})});
  root.querySelectorAll('textarea[data-k]').forEach(function(x){x.oninput=function(){store(x.dataset.k,x.value)}})}
 draw()};
T.interactive.CUTOFF={kind:'Cutoff',title:'Who gets cut off',question:'A household gets a February utility bill it can’t cover this month. What does it take to keep the heat on, in Memphis and in Denver?',
 notice:'The bill was the same in both cities. What changed was the rules around it: how fast the power goes off, who the winter pause protects, and how much a lender may legally charge to cover the gap.',
 yourCall:'If you could change one rule in Memphis so fewer households lose their heat in February, which would it be, and who would have to agree?'};
})();
