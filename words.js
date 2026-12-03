/* Raider Immersions: Words that see strengths (asset-based vocabulary), shared by every trip.
   Hand-written. Shown on each trip's Before you go tab, linked from Meet it.
   Asset kinds follow Asset-Based Community Development (Kretzmann and McKnight, Northwestern University, 1993). */
(function(){
var SWAPS=[
 ['the poor, poor people','families with low incomes, people living in poverty','Poverty is something that happens to people. It is not who they are.'],
 ['needy, less fortunate','people shut out of something: name it (clean water, a bank loan, a high school close by)','Naming what is missing points to the cause, not to a flaw in the person.'],
 ['third-world, underdeveloped','the country’s name, or lower-income country','Old labels rank whole countries and hide their history.'],
 ['helping them, serving them, saving them','working alongside, learning from, partnering with','People there are already doing the work. We join it.'],
 ['the locals, these people, the villagers','neighbors, families, residents, or a role: farmer, health leader, teacher, pastor','Use the words you would want used about your own family.'],
 ['uneducated','kept out of school, or name a skill: farmer, builder, healer, translator','School is not the only place people learn. Many people you meet know things you don’t.'],
 ['illegal (about a person)','immigrant, undocumented, without papers','An action can break a rule. A person is not illegal.'],
 ['voiceless, giving them a voice','listening to, sharing what they already say','People are already speaking. The question is who is listening.'],
 ['they have so little but they are so happy','name what they do have: family close by, faith, music, neighbors who share the work','The first version hides both the real joy and the real reasons for the hardship.'],
 ['bad neighborhood, sketchy area, inner city','the neighborhood’s name','A name carries a place’s history. A label carries a judgment.'],
 ['at-risk kids','young people facing something: name it','Describe the risk around them, not a risk inside them.'],
 ['a broken family (when a parent works far away)','a family living in two places','Many families stay close across long distances, and sacrifice to do it.']];
var KINDS=[
 ['People','What individuals know and can do: skills, trades, languages, wisdom.'],
 ['Groups','Committees, prayer groups, cooperatives, teams, savings circles.'],
 ['Institutions','Schools, parishes, clinics, local government, nonprofits.'],
 ['Places','Land, water, gardens, parks, churches, buildings people built.'],
 ['Work and trade','Shops, markets, small businesses, money sent home by family.'],
 ['Culture and story','Music, food, faith, language, history, celebrations.']];
var PRACTICE=[
 ['We went to help the poor villagers who don’t have clean water.','We worked alongside families in a farming village who are building their own water system, because no water company reaches them.'],
 ['The kids there are uneducated because their parents don’t care about school.','Many teenagers there stop school around 15 because the high school is in another town and the fare costs more than a day’s pay.'],
 ['They have nothing, but they’re so happy.','They have close family, a strong church and neighbors who share the work. They also face low pay and few safety nets.']];
function e(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function card(s){return '<div class="swap"><p class="sw-no"><span>Instead of</span><i>'+e(s[0])+'</i></p><p class="sw-yes"><span>Try</span><b>'+e(s[1])+'</b></p><p class="sw-why">'+e(s[2])+'</p></div>'}
window.ASSET_WORDS=function(t,answerBox){
  return '<section class="words" id="words"><h3>Words that see strengths</h3>'+
   '<p class="lede">The words you use shape what you notice. Some words describe people by what they lack. Better words describe people by what they have, know and do, and name the cause of what is missing. You are going to meet people with skills, faith, families, history and plans. Talk about them the way they would describe themselves.</p>'+
   '<div class="swaps">'+SWAPS.slice(0,6).map(card).join('')+'</div>'+
   '<details class="more"><summary><b>Six more</b></summary><div class="swaps">'+SWAPS.slice(6).map(card).join('')+'</div></details>'+
   '<h4>Six kinds of strengths to look for</h4><p class="muted" style="margin-top:0">Every community has these, even when money is short. On the trip, try to spot one of each.</p>'+
   '<div class="kinds">'+KINDS.map(function(k){return '<div><b>'+e(k[0])+'</b><span>'+e(k[1])+'</span></div>'}).join('')+'</div>'+
   answerBox(t.id+':assets','My list of strengths: name one of each kind you expect to see (fill it in again after the trip).')+
   '<h4>Practice: rewrite it</h4><p class="muted" style="margin-top:0">Each sentence below describes people by what they lack. Rewrite it so it names their strengths and the real cause. Then compare with one possible answer.</p>'+
   PRACTICE.map(function(p,i){return '<div class="rw"><p class="rw-bad"><span>Rewrite:</span> <i>'+e(p[0])+'</i></p>'+answerBox(t.id+':rewrite:'+i,'Your version')+
     '<details><summary>Show one way to say it</summary><p>'+e(p[1])+'</p></details></div>'}).join('')+
   '<div class="claim"><b>Strengths and barriers are both true.</b> Seeing what a community has does not mean it has everything it needs. Critics of the strengths-first approach make exactly that point. A village can dig its own water line and still deserve a government that brings it safe water. Hold both.</div>'+
   '<p class="muted">The six kinds come from asset-based community development, worked out by John Kretzmann and John McKnight at Northwestern University in their 1993 book <i>Building Communities from the Inside Out</i>. <a href="https://resources.depaul.edu/abcd-institute/about/Pages/History.aspx" target="_blank" rel="noopener">ABCD Institute, DePaul University</a>.</p></section>'};
})();
