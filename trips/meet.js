/* "Meet it": the opening tab for every immersion (hand-written, 30 Nov 2026; tools/packet2js.py never touches this file).
   Why: a place is more than its barriers. Students meet what people here have built, kept and love BEFORE they read
   what presses on it, so the barriers read as pressure on something real, not as the whole story.
   Rules kept: every number has a source, a mark and its own check-it-yourself link; no quotes from people;
   tourism or an organization's own figures are marked "read with care".
   trip.js renders window.MEET[trip.id] as the first tab. tools/check-public.py checks this file too. */
(function(){
function N(text,src,url,mark,note){return {text:text,src:src,url:url,mark:mark||'ok',note:note||''}}
var M=window.MEET=window.MEET||{};

/* ---------------- Memphis ---------------- */
var DM_RED='https://dailymemphian.com/article/35310';
M.memphis={
 lede:'Memphis gave the world the blues on Beale Street, rock and roll at Sun, and soul at Stax. Its kitchens fed a movement. Its churches held the sanitation workers. Meet that city first. Every barrier on the next tab presses on something here that people love and keep going.',
 cards:[
  {k:'music',t:'The music came from these streets',where:'Soulsville, South Memphis: the Stax museum, the Stax Music Academy and the Soulsville Charter School share a few city blocks, a short walk from the Four Way.',
   text:'Memphis sound did not come from a studio district. It came from neighborhoods, churches and high-school bands. In Soulsville the old Stax Records site is now a museum, an after-school music academy and a public charter school, side by side. The neighborhood kept its music and turned it into a way into college.',
   n:[N('Since **2008**, every senior in the Stax Music Academy has been accepted to college; since **2021**, every senior has also earned a music scholarship.','Wikipedia, Stax Museum of American Soul Music (summarizing the Academy)','https://en.wikipedia.org/wiki/Stax_Museum_of_American_Soul_Music','care','The academy reports these figures itself.'),
      N('The Soulsville Charter School opened in **2005** with sixty 6th graders and now serves more than **650** students in grades 6–12. Every senior since its first graduating class in 2012 has been accepted to college or another post-secondary school.','The Soulsville Charter School','https://soulsvillecharterschool.org/','care','The school\'s own figures.')],
   ask:'Who taught these students to play? Ask where Memphis kids play music now, and who pays for the instruments.'},
  {k:'food',t:'The Four Way: a table that held a movement',where:'998 Mississippi Boulevard, Soulsville. If your group eats here, you are eating where Dr. King ate.',
   text:'A soul-food restaurant on a corner in South Memphis. For decades it fed neighbors, Stax musicians and the organizers of the civil rights movement. When it nearly closed for good, a neighborhood family brought it back and refused to move it. A mural on the wall now shows the women and the family who kept it open.',
   n:[N('Irene and Clint Cleaves opened the Four Way Grill in **1946**, borrowing against their own home to buy it.','Resy (2022)','https://blog.resy.com/2022/04/the-four-way-memphis/','care'),
      N('Dr. King ate there on his visits to Memphis. Stax musicians, civil rights organizers and politicians did too. A mural unveiled on the building shows Irene Cleaves, the Bates family who reopened it, and today\'s owner, Patrice Bates Thompson.','The Commercial Appeal, via Yahoo News','https://news.yahoo.com/four-way-mural-honors-past-214041606.html'),
      N('In **1996** the state shut the Four Way for unpaid taxes. The Bates family reopened it, and kept it at its original corner when people urged a move.','The Commercial Appeal (3 Apr 2018); Associated Press (7 Apr 2018)','https://m.washingtontimes.com/news/2018/apr/7/soul-food-eatery-fed-bellies-souls-of-civil-rights/')],
   ask:'Eat slowly. Ask who has worked here longest, and what the corner was like when they started.'},
  {k:'faith',t:'Mason Temple: a church built by working people',where:'Mason Street, South Memphis, near the National Civil Rights Museum. On your trip you will stand where the sanitation strike ended its story.',
   text:'The headquarters church of the Church of God in Christ, the largest African American Pentecostal church. It was built during World War II, a little at a time, by its own members. Twenty-three years later it was the meeting hall of the sanitation workers on strike, and the place Dr. King gave his last speech.',
   n:[N('Mason Temple was built **1940–1945**, while wartime rules limited steel. Church members, the Women\'s Department and Memphis neighbors raised the money. On completion it was the largest church owned and run by African Americans in the country.','Tennessee Encyclopedia','https://tennesseeencyclopedia.net/?p=1196'),
      N('It was the center of civil rights work in Memphis in the 1950s and 1960s. On **3 April 1968** Dr. King gave his last speech there, the night before he was killed.','National Park Service','https://www.nps.gov/places/tennessee-mason-temple-memphis.htm')],
   ask:'Where do people in Memphis gather when something has to change? Ask your guide which churches still play that role.'},
  {k:'care',t:'St. Jude: the hospital that sends no bills',where:'North of downtown, a short drive from the National Civil Rights Museum. You may pass it on the way in from the airport.',
   text:'One of the most famous children\'s hospitals in the world is in Memphis, and it was built on small gifts. Its founder raised the money from Arab-American families across the country. It opened in a city whose hospitals were still segregated, and it took every child.',
   n:[N('St. Jude opened in Memphis in **1962**, when the overall survival rate for childhood cancer was **20%** and hospitals in much of the South were still segregated. Treatments developed there helped push that rate past **80%**.','St. Jude Children\'s Research Hospital','https://www.stjude.org/get-involved/holidays/founders-day.html','care','The hospital\'s own summary of its history.'),
      N('Families never receive a bill from St. Jude for treatment, travel, housing or food. More than half its patients are under- or uninsured.','St. Jude, unique operating model','https://stjude.org/about-st-jude/unique-operating-model.html','care')],
   ask:'A world-class hospital and a neighborhood with a 66-year life expectancy are in the same city. What does it take to get one to reach the other?'},
  {k:'land',t:'An old forest that neighbors saved, and a railroad turned trail',where:'Overton Park is in Midtown, a few minutes from the bunkhouse. The Greenline starts at Tillman Street in Binghampton.',
   text:'In the 1960s Interstate 40 was planned straight through Overton Park and its old-growth forest. A group of Memphis neighbors took the highway all the way to the U.S. Supreme Court and won. About forty years later, an abandoned freight line was turned into a trail that runs from Binghampton out to the edge of the county.',
   n:[N('In *Citizens to Preserve Overton Park v. Volpe* (decided **2 March 1971**), the Supreme Court held that federal money could not route a highway through a public park if a feasible and prudent alternative existed. The 172-acre Old Forest stayed whole.','U.S. Reports, 401 U.S. 402 (1971); Wikipedia, Old Forest Arboretum','https://www.govinfo.gov/app/details/USREPORTS-401/USREPORTS-401-402'),
      N('The Shelby Farms Greenline runs **10.6 miles** on a former railroad line, from Tillman Street in Binghampton to the old Cordova station. About **200,000** people use it each year.','TrailLink (Rails-to-Trails Conservancy)','https://www.traillink.com/trail/shelby-farms-greenline/','care')],
   ask:'Which neighborhoods got to keep their park when the highways came? Which did not? Look for the answer when you drive in on the interstate.'},
  {k:'build',t:'Crosstown: a dead building brought back to life',where:'Crosstown Concourse, Midtown. Your group spends time here.',
   text:'A ten-story Sears warehouse sat empty for years. A few Memphians who rented a tiny room next door decided it could hold a whole village. It now holds a public high school, a health clinic, a YMCA, a free art gallery, a theater, a radio station and apartments.',
   n:[N('Crosstown Concourse opened in **2017** after a **$200 million** redevelopment, raised from about 30 different sources and seven years of planning.','Urban Land Institute; e-architect','https://urbanland.uli.org/development-business/from-a-retail-ruin-a-mixed-use-vertical-village-brings-needed-density-to-memphis?p=10'),
      N('The building has **265** apartments, **20%** of them affordable.','Congress for the New Urbanism','https://cnu.org/node/7037'),
      N('The plan started in a 400-square-foot room rented for $700 a month next to the empty building.','Crosstown Concourse','https://crosstownconcourse.com/news/page/7','care')],
   ask:'Who gets to live in the affordable apartments, and who decides? A building can be an asset for a whole neighborhood or only for the people who can afford it.'},
  {k:'people',t:'Carpenter Art Garden: neighbors build on their own block',where:'Carpenter Street, Binghampton, east of Midtown, where the Greenline begins. Not on every itinerary; ask your guide.',
   text:'When art was cut from the neighborhood school, a few neighbors turned one blighted lot into an outdoor art classroom. It grew into murals and mosaics taught by local artists, a tutoring house, a bike shop, gardens and a farm stand. Several staff members live on the same street as the kids.',
   n:[N('Carpenter Art Garden began in **July 2012** with a single blighted lot on Carpenter Street.','I Love Memphis (2023)','https://ilovememphisblog.com/carpenter-art-garden','care'),
      N('Its youth mosaic apprentices made the **Welcome to Binghampton** sign at the Binghampton Gateway Center.','Tennessee Arts Commission','https://tnartscommission.org/?p=22957'),
      N('Food grown on its community farms is sold back to the neighborhood and to restaurants across Memphis.','Memphis Magazine','https://memphismagazine.com/the-memo/carpenter-art-garden-provides-social-empowerment-in-binghamt/','care')],
   ask:'This is what asset-based means: start with what neighbors already have and can do. What would that look like on your own street?'},
  {k:'guide',t:'Your guides start with what is strong',where:'Serve901, with City Leadership, plans your week.',
   text:'Serve901 takes groups to the neighborhood leaders and the organizations Memphians built themselves. Its staff live in the city. They will show you hard things, and they will show you who is already working on them. Listen for both.',
   n:[],url:'https://serve901-memphis.squarespace.com/your-guides',
   ask:'Ask your guide: if you only had one hour to show a visitor Memphis, where would you take them first?'}
 ],
 both:{t:'Cross the tracks',
  lede:'In many parts of Memphis you can cross a set of tracks, or one wide street, and the houses change. Old beautiful homes on one side; struggling blocks on the other. The music, the food and the churches cross the line. So far, the years of life do not.',
  a:{name:'Chickasaw Gardens',short:'Chickasaw Gdns.',sub:'Rated A on the 1930s federal lending map',v:81,plus:true},
  b:{name:'Binghampton, one pocket (tract 14)',short:'Binghampton',sub:'Redlined in the 1930s',v:66.2},
  gap:'more than 14.8 years',gapNote:'our arithmetic: more than 81 minus 66.2',
  dist:'a little more than a mile apart',
  n:[N('In one pocket of Binghampton (census tract 14) life expectancy at birth is **66.2** years. A little more than a mile south, in Chickasaw Gardens, a neighborhood rated A on the 1930s lending map, it is more than **81** years.','Daily Memphian (4 May 2023), from CDC small-area estimates',DM_RED),
     N('Binghampton was redlined in the 1930s. The Daily Memphian ties that history to shorter lives and some of the highest local rates of asthma, diabetes, high blood pressure and kidney disease.','Daily Memphian (4 May 2023)',DM_RED)],
  shared:[
   {t:'An old railroad everyone shares',text:'The Greenline begins in Binghampton, on an old freight line. Now about 200,000 people a year walk and ride it.'},
   {t:'Kids who make the neighborhood beautiful',text:'Carpenter Art Garden is on the redlined side. Its young artists made the sign that welcomes you in.'},
   {t:'The same food, the same music',text:'Barbecue, gospel and soul belong to the whole city. They cross the lines the maps drew.'}],
  ask:'The line was drawn on purpose, by people with maps. What would it take to draw people across it on purpose?'}
};

/* ---------------- Peru ---------------- */
M.peru={
 lede:'The South Valley of Quispicanchi holds one of the most beautiful churches in the Americas, a pilgrimage the whole world has recognized, and fields that keep thousands of kinds of potatoes alive.',
 cards:[
  {k:'faith',t:'A painted church: the Sistine Chapel of the Americas',where:'San Pedro Apóstol, on the plaza in Andahuaylillas. Your group is here.',
   text:'Plain whitewashed walls outside; inside, every surface painted. Andean painters worked beside a Spanish master, and you can find Andean signs inside the Bible scenes. The parish still runs social programs from it. Look up slowly.',
   n:[N('Jesuits built San Pedro Apóstol in the late 1500s over an Andean *huaca*, a sacred place. Its murals were painted in the **1620s** by Luis de Riaño with Indigenous collaborators.','Smarthistory; World Monuments Fund','https://www.wmf.org/node/13871'),
      N('The church was on the **2008** World Monuments Watch; the parish also supports social programs and economic development.','World Monuments Fund','https://www.wmf.org/node/13871')],
   ask:'Find one Andean sign inside a Bible scene. Who do you think chose to put it there?'},
  {k:'faith',t:'Qoyllur Rit\'i: a pilgrimage up the mountain',where:'The sanctuary is in the Sinakara valley below Ausangate, in Quispicanchi. It happens near Corpus Christi, not during your trip; ask families who goes.',
   text:'Every year pilgrims climb toward the snow below Ausangate to honor the Lord of Qoyllur Rit\'i. They come organized by home village, with dancers, music and crosses carried up and down the mountain. It joins Catholic faith and older Andean devotion to the mountains.',
   n:[N('UNESCO inscribed the pilgrimage in **2011** on its list of the world\'s intangible heritage. Pilgrims come in **eight** nations by village of origin; Quispicanchi is one.','UNESCO Intangible Cultural Heritage','https://ich.unesco.org/en/RL/pilgrimage-to-the-sanctuary-of-the-lord-of-qoyllurritti-00567')],
   ask:'Ask someone who has gone: what do you carry up, and what do you bring back down?'},
  {k:'land',t:'Thousands of potatoes, kept by families',where:'On the family plots and in the markets of the valley.',
   text:'The potato was first grown in these mountains. Andean farmers still plant many kinds in one field, chosen for taste, color, cold and storage, and pass the seed down in families. A farmer who keeps rare varieties is a custodian of food for the whole planet.',
   n:[N('More than **4,000** native potato varieties grow in the Andean highlands of Peru, Bolivia and Ecuador. Wild tubers were first domesticated about **8,000** years ago near Lake Titicaca.','International Potato Center (CIP)','https://cipotato.org/potato/native-potato-varieties/')],
   ask:'Ask a family how many kinds of potato they grow, and which one they would never stop planting.'},
  {k:'people',t:'A living language',where:'In homes, fields and the bilingual Fe y Alegría schools.',
   text:'Quechua was the language of the Inca state and is still the first language of most families in the valley. Bilingual schools teach children to read in it as well as in Spanish. A few words from you in Quechua will be noticed.',
   n:[N('In Andahuaylillas district, **56%** of residents learned Quechua as their first language; 43% learned Spanish first.','2007 Peru census, via MDWiki (Andahuaylillas District)','https://www.mdwiki.org/wiki/Andahuaylillas','care')],
   ask:'Learn three words before you go: hello, thank you, and the name of one food.'}
 ]};

/* ---------------- Quito ---------------- */
M.quito={
 lede:'Quito is a city of volcanoes, painted churches and long memory. It was the first city on earth recognized as world heritage, and Ecuador is the first country to write the rights of nature into its constitution.',
 cards:[
  {k:'faith',t:'The first city named world heritage',where:'The colonial center, including La Compañía, the Jesuit church where the Center began.',
   text:'Quito\'s old center is one of the largest and best preserved in the Americas: plazas, cloisters and churches built by Indigenous and mestizo artisans of the Quito School of art. La Compañía, covered in gold leaf inside, is the Jesuit church where your partner organization started in 1964.',
   n:[N('In **1978**, Quito and Kraków were the first places UNESCO listed as cultural World Heritage.','UNESCO World Heritage Centre','https://whc.unesco.org/en/list/2')],
   ask:'Who built these churches? Look for the hands and faces of the artisans in the carving.'},
  {k:'land',t:'A country that gave nature rights',where:'In the mountains you can see from the city, and in the cloud forest just northwest of it.',
   text:'Ecuador\'s constitution says nature itself has the right to exist and regenerate, an idea rooted in the Andean ideal of *sumak kawsay*, living well together. In 2023 Ecuadorians voted to keep oil in the ground in the Amazon, and Quito voters protected the forest at the edge of their own city.',
   n:[N('Ecuador\'s **2008** constitution was the first in the world to recognize legally enforceable rights of nature.','Wikipedia, Rights of nature in Ecuador','https://en.wikipedia.org/wiki/Rights_of_nature_in_Ecuador','care'),
      N('On **20 August 2023**, more than **58%** of voters chose to stop oil extraction in Yasuní National Park; turnout neared 83%.','International IDEA Democracy Tracker','https://www.idea.int/democracytracker/report/ecuador/august-2023-0'),
      N('In the same vote, people in Quito chose to stop mining in the Chocó Andino biosphere reserve, the cloud forest at the city\'s northwest edge.','Common Dreams','https://www.commondreams.org/tag/yasuni-national-park','care')],
   ask:'What would change at home if a river could go to court?'},
  {k:'people',t:'A family of families',where:'The Center\'s campus in Cotocollao, north Quito.',
   text:'Your partner began with a lunch for shoeshine boys in the attic of La Compañía. It grew into schools, child care and job training run on one idea: families who work hard together can leave poverty together, and each family gives back. Parents take classes; children study; everyone works.',
   n:[N('Fr. John Halligan, SJ, opened a lunch program for shoeshine boys in **1964**, in the attic of La Compañía.','The Center: A Family of Families','https://www.c4wf.org/our-work','care','The Center\'s own history.')],
   ask:'Ask a parent at the Center what they have learned there, and what they now teach others.'},
  {k:'history',t:'The first cry of independence',where:'The Plaza Grande, at the heart of the old city.',
   text:'Quiteños are proud that their city spoke first. On 10 August 1809, local leaders in Quito declared self-government from Spain, a year before most of Latin America followed.',
   n:[N('On **10 August 1809**, Quito\'s criollos called for independence from Spain, first among the peoples of Latin America.','Wikipedia, Ecuador','https://en.wikipedia.org/wiki/Ecuador','care')],
   ask:'Ask someone in Quito what 10 de Agosto means to them.'}
 ]};

/* ---------------- Kentucky ---------------- */
M.kentucky={
 lede:'Floyd County sits on the Country Music Highway, in hills where neighbors still show up with a truck and a casserole. When the 2022 flood came, people who had lost everything turned around and helped the next town.',
 cards:[
  {k:'music',t:'The Country Music Highway',where:'U.S. 23 runs through Prestonsburg, a few minutes from Auxier. The Mountain Arts Center is in Prestonsburg.',
   text:'So many singers grew up along this road that Kentucky named it for them. Loretta Lynn, Ricky Skaggs, Patty Loveless and others came from these counties. In Prestonsburg a local music teacher dreamed up a concert hall, and her Kentucky Opry still plays there.',
   n:[N('On **1 March 1994**, Kentucky named U.S. 23 the Country Music Highway, about **150** miles through counties that each produced country stars.','Country Music Highway; Kentucky Today','https://www.countrymusichighway.com/about.html','care'),
      N('The **$7 million** Mountain Arts Center in Prestonsburg, home of Billie Jean Osborne\'s Kentucky Opry, opened in **1996** and drew more than 20,000 people in its first four months.','Kentucky Living','https://www.kentuckyliving.com/archives/modern-mountain-cities','care')],
   ask:'Ask the person you are working for what music they grew up on, and who played it.'},
  {k:'people',t:'Neighbors who already know',where:'Every house you work on.',
   text:'When the July 2022 flood hit, help from far away came slowly and unevenly. Neighbors fed, sheltered and gave cash to one another, through churches and mutual-aid groups. Two years later, flood survivors collected supplies and money for western North Carolina after Hurricane Helene. They knew what it was like.',
   n:[N('After the July 2022 flood, which killed more than **40** people, neighbors across eastern Kentucky organized their own aid as government help came unevenly.','NPR (Aug 2022)','https://www.npr.org/transcripts/1116455530'),
      N('Eastern Kentucky flood survivors later organized supply runs and donations for towns hit by Hurricane Helene in 2024.','Grist (2025)','https://grist.org/extreme-weather/we-know-what-its-like-how-appalachian-towns-are-learning-to-help-each-other-after-floods/')],
   ask:'Who showed up for this family first? Ask.'},
  {k:'art',t:'Quilts: a tradition you can hold',where:'In homes, churches and craft fairs across the region.',
   text:'Quilting is how many Appalachian families kept warm and kept their stories. After the flood, quilters across Kentucky sewed for families who had lost theirs. Some families dried out and kept quilts the water reached.',
   n:[N('The Appalachian Quilt Project set out to give about **80** handmade quilts to families who lost their homes in the July 2022 flood.','Louisville Courier Journal','https://dacdb.com/Rotary/Accounts/6710/Downloads/3735/Appalachian%20Quilt%20Project.pdf','care')],
   ask:'If a family shows you something they saved from the water, ask about it.'},
  {k:'build',t:'Builders who come back',where:'Hand in Hand Ministries, Auxier.',
   text:'Your crews will rebuild decks and steps so that people can stay in homes they own. Hand in Hand works house by house, with local site leaders and builders. Notice how much of the skill on your crew is local.',
   n:[N('Hand in Hand Ministries was founded in **1999** by brothers Wayne Fowler and Fr. Joe Fowler.','Hand in Hand Ministries','https://myhandinhand.org/about/','care')],
   ask:'Ask your site leader what they learned growing up here that no school taught them.'}
 ]};

/* ---------------- Washington, D.C. ---------------- */
M.dc={
 lede:'D.C. is a hometown before it is a capital: Chocolate City, home of go-go, Howard University and churches that fed the city. The men at the McKenna Center are neighbors in it.',
 cards:[
  {k:'music',t:'Go-go: the city\'s own beat',where:'On corner speakers, at Howard, and on the walk from Union Station.',
   text:'Go-go is funk that never stops: congas, cowbells and call-and-response, born in D.C. in the 1970s with Chuck Brown. When a store was told to turn its go-go down in 2019, the city answered by making go-go its official music.',
   n:[N('The Go-Go Official Music of the District of Columbia Designation Act of **2020** made go-go D.C.\'s official music and required the Mayor to plan to support, preserve and archive it.','D.C. Law 23-71','https://code.dccouncil.gov/us/dc/council/laws/23-71'),
      N('The Mayor signed the bill on **19 February 2020**, almost a year after the Don\'t Mute D.C. movement began.','Executive Office of the Mayor','https://mayor.dc.gov/release/mayor-bowser-signs-bill-designate-go-go-music-official-music-dc')],
   ask:'Ask a Washingtonian what changed in their neighborhood, and what music still plays there.'},
  {k:'faith',t:'The priest to the poor, and those who carry it on',where:'The basement of St. Aloysius, where you sleep and serve.',
   text:'Fr. Horace McKenna spent more than two decades at St. Aloysius, working for the dignity of poor Washingtonians, especially Black residents of the city. The center named for him is run in his spirit. Some of its staff once came through its doors needing help themselves.',
   n:[N('St. Aloysius parish opened the Father McKenna Center in its basement in **1983**, after Fr. McKenna died in 1982.','Father McKenna Center; Ignatian Volunteer Corps','https://fathermckennacenter.org/?p=7039'),
      N('Some staff members were once in the same situation as the men who come each day.','Street Sense Media','https://streetsensemedia.org/article/the-father-mckenna-center-more-than-a-soup-kitchen/')],
   ask:'Ask a staff member how they came to work here.'},
  {k:'people',t:'A newspaper by the people the city walks past',where:'Street Sense Media; your group visits.',
   text:'Street Sense vendors have experienced homelessness. They write, photograph, film and sell the paper, and keep the profit from each copy they sell. They are reporters on their own city.',
   n:[],url:'https://streetsensemedia.org/article/the-father-mckenna-center-more-than-a-soup-kitchen/',
   ask:'Buy a paper. Ask the vendor which story in it they would want you to read first.'}
 ]};

/* ---------------- Dominican Republic ---------------- */
M.dr={
 lede:'The Cibao is the green valley in the north of the Dominican Republic. It is where merengue was born, where families grow cacao and tobacco on small farms, and where each *campo* (farming village) chooses one of its own neighbors to be its health leader.',
 cards:[
  {k:'music',t:'Merengue from the Cibao',where:'At any village get-together: accordion, a metal scraper called the güira, and a two-sided drum called the tambora.',
   text:'The old-school accordion merengue (also called *perico ripiao*) comes from this valley. Bachata started as guitar songs in poor neighborhoods. Both began as the music of ordinary people and became the sound of the whole country.',
   n:[N('UNESCO inscribed Dominican merengue on its list of humanity\'s intangible heritage in **2016**, and bachata in **2019**.','UNESCO Intangible Cultural Heritage','https://ich.unesco.org/en/RL/merengue-music-and-dance-of-the-dominican-republic-01162'),
      N('Bachata is learned spontaneously from a young age, and more than **100** academies and schools also teach it.','UNESCO Intangible Cultural Heritage','https://ich.unesco.org/en/RL/bachata-music-and-dance-01514')],
   ask:'If someone offers to teach you to dance, say yes.'},
  {k:'land',t:'Cacao grown by small farmers',where:'Farms in the hills; ask your host family what they grow.',
   text:'Cacao is the bean chocolate is made from, and a lot of the world\'s organic chocolate starts on small Dominican farms. In 1988 farmers started their own cooperative, a business they own together, so they could get better prices and sell overseas as a group.',
   n:[N('The Dominican Republic is the largest exporter of certified organic cocoa in the world; about **40,000** farm families depend on cocoa.','UNDP, remarks of the Minister of Agriculture (2016)','https://www.undp.org/sites/g/files/zskgke326/files/migration/gcp/UNDP-GCP-DRNAP-2016.pdf','care'),
      N('CONACADO, founded in **1988**, has more than **9,000** members and exports about a quarter of the country\'s cacao.','Equal Exchange','https://equalexchange.coop/sites/default/files/CoopProfile_CONACADO.pdf','care')],
   ask:'Ask who decides the price of what this family grows.'},
  {k:'people',t:'Each campo chooses its health leader',where:'In the villages ILAC and its Dominican partner (CESI) work with.',
   text:'Since 1982, each village has picked one of its own people to be trained as its health leader (*cooperador de salud*). The person who checks on the sick and teaches families about clean water is a neighbor, not an outsider.',
   n:[N('Since **1982**, each campo chooses a community health leader (*cooperador*), trained at CESI.','Creighton University ILAC','https://www.creighton.edu/geo/ilac/missionpartnership','care')],
   ask:'Meet the health leader. Ask what they wish visitors understood.'}
 ]};

/* ---------------- Honduras (shared facts) ---------------- */
var SUYAPA=N('A small cedar statue of the Virgin, found by a farmer on **3 February 1747**, is honored as patroness of Honduras every 3 February.','Salesian news agency ANS (Feb 2022)','https://www.infoans.org/en/component/k2/item/14689');
var COPAN=N('The Maya site of Copán in western Honduras is a UNESCO World Heritage site (**1980**). Its Hieroglyphic Stairway holds the longest known Maya inscription.','UNESCO World Heritage Centre','https://whc.unesco.org/en/list/129');
var GARI=N('UNESCO proclaimed the language, dance and music of the Garífuna a masterpiece of humanity\'s heritage in **2001**. Garífuna communities live in about 43 villages in Honduras, mainly in Cortés and Gracias a Dios.','Minority Rights Group','https://minorityrights.org/communities/garifuna-2/','care');
function hondurasCards(city){return [
  {k:'faith',t:'La Morenita: the Virgin of Suyapa',where:city==='teg'?'The basilica is on the east side of Tegucigalpa.':'Families in San Pedro Sula keep her feast too, far from the basilica in the capital.',
   text:'A tiny dark statue of Mary, small enough to hold in one hand, is the most loved religious image in Honduras. Every February, pilgrims walk to her basilica in Tegucigalpa, some on their knees.',n:[SUYAPA],
   ask:'Ask someone what they would ask the Virgin of Suyapa for.'},
  {k:'history',t:'Copán and the Maya',where:'Western Honduras, near the Guatemalan border.',
   text:'Honduras holds one of the great cities of the ancient Maya. Its stone stairway records the history of its kings in more than two thousand glyphs. Maya descendants still live in the region.',n:[COPAN],
   ask:'What do Honduran kids learn about Copán in school? Ask.'},
  {k:'music',t:'Garífuna drums',where:'Punta on the radio; Garífuna villages on the north coast, not far from San Pedro Sula.',
   text:'The Garífuna are an Afro-Indigenous people of the Caribbean coast with their own language, drums and dance. Their punta is music the whole country dances to.',n:[GARI],
   ask:'Listen for punta. Ask who taught the dancers.'}]}
M['honduras-sps']={
 lede:'San Pedro Sula is the hardworking industrial heart of Honduras, in a country of Maya cities, Garífuna drums and deep Marian faith. The families of El Ocotillo are part of it.',
 cards:[
  {k:'people',t:'Scholars from El Ocotillo',where:'The school International Samaritan scholars attend.',
   text:'Children from the community beside the dump are going to school, and some are going on to college, on scholarships that cover tuition, supplies and support. The community welcomes visitors with food it cooks itself.',
   n:[N('International Samaritan has worked in El Ocotillo since **2013**.','International Samaritan','https://www.internationalsamaritan.org','care')],
   ask:'Ask a scholar what they want to study, and why.'}].concat(hondurasCards('sps'))};
M['honduras-teg']={
 lede:'Tegucigalpa is a city of hills, the home of the Virgin of Suyapa, and the capital of a country with Maya cities and Garífuna drums. Buen Samaritano is a neighborhood in it, building what it needs.',
 cards:[
  {k:'build',t:'Water, and a place to learn',where:'Buen Samaritano.',
   text:'Neighbors and International Samaritan built a large water tank for the community and, in 2024, a family life center with computers, a library, art and tutoring.',
   n:[N('Water from a **20,000-gallon** tank, meant to supply about **400** homes, began flowing in **April 2023**.','ClickOnDetroit (13 Feb 2023)','https://www.clickondetroit.com/all-about-ann-arbor/2023/02/13/former-university-of-michigan-athletic-director-donates-100k-for-clean-water-access-in-honduras/','care')],
   ask:'Ask who carried water before the tank, and what they do with that time now.'}].concat(hondurasCards('teg'))};

/* ---------------- Kansas City ---------------- */
M.jfarm={
 lede:'The Historic Northeast is one of the most mixed neighborhoods in the Midwest: old mansions and bungalows, Somali and Salvadoran kitchens, and a park older than most of the city.',
 cards:[
  {k:'people',t:'Dozens of languages on one avenue',where:'Independence Avenue, a few blocks from Jerusalem Farm.',
   text:'Families from Mexico, Central America, Vietnam, Bosnia, Somalia, Sudan and many other places live beside longtime Black and white homeowners. Local businesses have branded the avenue an international marketplace.',
   n:[N('Northeast High School says its students speak more than **50** languages and come from more than **60** countries.','Wikipedia, Lykins (citing the school)','https://en.wikipedia.org/wiki/Lykins,_Kansas_City','care'),
      N('The Northeast Kansas City Chamber of Commerce created the International Marketplace to highlight immigrant- and refugee-owned businesses on Independence Avenue.','Startland News (May 2026)','https://startlandnews.com/2026/05/flatland-world-cup-languages/')],
   ask:'Eat one meal on Independence Avenue from a country you have never been to.'},
  {k:'land',t:'Old parks and a free museum',where:'Budd Park, Kessler Park and the Kansas City Museum, all in the Northeast.',
   text:'The Northeast was laid out with grand boulevards and parks. A lumber baron\'s mansion is now the city\'s museum, free to everyone.',
   n:[N('Budd Park, **26** acres with a public pool, was established in **1890**, the third-oldest public park in Kansas City.','Kansas City Star, via AOL','https://www.aol.com/venture-indian-mound-northeast-kc-130000808.html','care'),
      N('The Kansas City Museum reopened in **2021** after a seven-year renovation; general admission is free.','KCUR (2022); Visit KC','https://www.kcur.org/arts-life/2022-11-05/kansas-city-historic-northeast-pendleton-heights-scarritt-renaissance-neighborhood-guide')],
   ask:'Ask a neighbor which park they go to, and what it was like when they were a kid.'},
  {k:'build',t:'Homeowners who stay',where:'The houses your crew repairs.',
   text:'Jerusalem Farm repairs homes so that the people who own them can stay. Its community lives simply in the neighborhood, all year, on four cornerstones: prayer, community, service and simplicity.',
   n:[],url:'https://www.jerusalemfarm.org/',
   ask:'Ask the homeowner how long they have lived on this street.'}
 ]};

/* ---------------- Denver ---------------- */
M.denver={
 lede:'Tennyson Center began with two teachers, a farm and a lot of pennies. It has cared for Colorado children for more than 120 years.',
 cards:[
  {k:'history',t:'Built from a farm and pennies',where:'2950 Tennyson Street, Berkeley, northwest Denver.',
   text:'John and Mary Warren, both teachers, gave their own farm near Loveland to open a home for children. Church members across the region saved pennies to pay for it. It moved to Denver to reach more kids.',
   n:[N('John and Mary Warren founded the home in **1904** on their **219-acre** farm near Loveland; it moved to Denver in **1907**. Church members ran penny campaigns to fund it.','Tennyson Center history','https://www.childabuse.org/champions1.html','care')],
   ask:'Who in your own life gave something they could have kept?'},
  {k:'care',t:'Firsts in caring for kids',where:'The school and day-treatment program where you work.',
   text:'Tennyson changed as children\'s needs changed, from orphanage to treatment center to a school that combines teaching and therapy so kids can go home and back to their own schools.',
   n:[N('In **1981** Tennyson became the first licensed day-treatment program in Colorado.','Tennyson Center history','https://www.childabuse.org/page_pid-220.html','care')],
   ask:'Ask a staff member what a good day looks like here.'},
  {k:'faith',t:'Mother Cabrini, patron of immigrants',where:'The Mother Cabrini Shrine, in the foothills at Golden.',
   text:'St. Frances Xavier Cabrini ran an orphanage in Denver; the shrine in Golden was its summer camp. Denver\'s care for children has deep religious roots.',
   n:[],
   ask:'Who cared for children who had no one in Denver 100 years ago? Who does now?'}
 ]};

/* ---------------- Panama ---------------- */
M.panama={
 lede:'Tierras Altas grows some of the most prized coffee and vegetables in Panama on the slopes of Volcán Barú. Ngäbe families, whose own comarca is nearby, bring its harvest in.',
 cards:[
  {k:'land',t:'Coffee the world bids on',where:'The farms of Tierras Altas and nearby Boquete.',
   text:'The cool mist and volcanic soil of the Chiriquí highlands grow Geisha coffee, which sells for record prices. Every cherry is picked by hand, mostly by Ngäbe workers.',
   n:[N('At the **2025** Best of Panama auction, a washed Geisha from Boquete sold for a record **$30,204** per kilogram.','Global Coffee Report (Aug 2025)','https://www.gcrmag.com/best-of-panama-auction-sees-world-record-price'),
      N('Most of the coffee in these highlands is harvested by Ngäbe-Buglé pickers.','El Heraldo (2020)','https://www.elheraldo.co/mundo/2020/02/03/cafe-geisha-el-exotico-y-carisimo-lujo-panameno-698909/','care')],
   ask:'Ask who picks the coffee here, and where they come from.'},
  {k:'people',t:'The Ngäbe: a people with their own land',where:'Host families and neighbors in Tierras Altas.',
   text:'The Ngäbe are Panama\'s largest Indigenous people. After decades of protest they won their own self-governing comarca. Women wear the bright *nagua* dress; beaded *chaquira* collars are made by hand.',
   n:[N('After years of protest beginning in **1972**, the Ngäbe-Buglé won their own comarca in **1997**.','Minority Rights Group','https://minorityrights.org/communities/ngabe-bugle-guaymi'),
      N('Ngäbe-Buglé artisans sell hats, *chaquira* necklaces and *naguas* throughout the comarca.','Tourism Panama','https://www.tourismpanama.com/things-to-do/indigenous-communities/ngabe-bugle/','care')],
   ask:'Ask what a chaquira pattern means.'},
  {k:'land',t:'Two oceans from one mountain',where:'Volcán Barú and La Amistad park, above Cerro Punta.',
   text:'Tierras Altas sits beside an international park Panama shares with Costa Rica. On a clear day the top of Volcán Barú shows both the Atlantic and the Pacific.',
   n:[N('The summit of Volcán Barú is one of the few places in the world where you can see the Atlantic and Pacific oceans at the same time.','Smithsonian magazine','https://www.smithsonianmag.com/travel/experience-panamas-coffee-farming-tradition-in-the-chiriqui-highlands-180980663/','care')],
   ask:'Ask your host family what the mountain is called in Ngäbere.'}
 ]};

/* ---------------- Tijuana (both trips) ---------------- */
var TJ=[
  {k:'food',t:'A city that invents',where:'Avenida Revolución, downtown Tijuana.',
   text:'Tijuana is a city of people from somewhere else, and its kitchens show it. An Italian immigrant made the Caesar salad here a century ago; today Tijuana chefs mix Mexican, Mediterranean and Asian cooking into Baja Med.',
   n:[N('The Caesar salad was created in Tijuana in **1924** at Caesar Cardini\'s restaurant; in 2024 the city celebrated its 100th anniversary with a statue on Avenida Revolución.','Mexico News Daily','https://mexiconewsdaily.com/lifestyle/food/state-by-plate-baja-californias-history-of-the-caesar-salad/')],
   ask:'Ask where the cook\'s family is from.'},
  {k:'faith',t:'Worship across the wall',where:'Friendship Park, where the border meets the Pacific at Playas de Tijuana.',
   text:'For decades, families split by the border met here through the fence. A binational church still worships here, and the Mexican side of the wall is covered in murals of peace. Every Christmas, the Posada sin Fronteras is celebrated on both sides at once.',
   n:[N('First Lady Pat Nixon opened the park on **18 August 1971** and crossed to greet the people gathered on the Tijuana side.','American Friends Service Committee','https://afsc.org/blogs/friendship-park'),
      N('The fence on the Mexican side is painted with murals of peace and cross-cultural understanding.','The Cultural Landscape Foundation','https://www.tclf.org/friendship-park')],
   ask:'Who comes to the wall on a Sunday? Ask why.'},
  {k:'people',t:'Neighbors who carry health door to door',where:'The colonias your group visits with *promotoras*.',
   text:'*Promotoras* are neighbors trained to bring health information, screenings and help to the families around them. They know every street because they live on it.',
   n:[],url:'https://peaceworkstravel.com/student-travel-destinations/educational-california-border-travel-abroad-programs/',
   ask:'Ask a promotora how she started.'}];
M['tijuana-doc']={lede:'Tijuana is a young city of newcomers, one of the busiest crossings on earth, and a kitchen the world copies. Meet the people who make it home before you film anything.',cards:TJ};
M['tijuana-toe']={lede:'Tijuana is a young city of newcomers, one of the busiest crossings on earth, and a kitchen the world copies. Meet the people who make it home.',cards:TJ};
})();
