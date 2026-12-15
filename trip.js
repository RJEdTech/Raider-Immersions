/* Raider Immersions: trip pages built from the research packets (trips/<id>.js) and the shared Denver mirror (trips/denver-mirror.js).
   Every number shows its source and a mark: checked, or read-with-care (with the caveat). Nothing unverified is in the data files.
   Each lab has its own address (#peru/labs/E) so the page counter records which labs are used. */
(function(){'use strict';
var T=window.TRIPS||{},M=window.DMIRROR||{},D=window.DENVER,$=function(s,r){return (r||document).querySelector(s)};
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function md(s){return esc(s).replace(/\*\*\*(.+?)\*\*\*/g,'<b><i>$1</i></b>').replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\*(.+?)\*/g,'<i>$1</i>')
  .replace(/✅/g,'<span class="pill ok" title="Checked against the source">checked</span>').replace(/⚠️?/g,'<span class="pill care" title="Not double-checked against the original source. Check it yourself.">read with care</span>')}
function store(k,v){try{if(v===undefined)return localStorage.getItem('imm:'+k)||'';localStorage.setItem('imm:'+k,v)}catch(e){return ''}}
function fmt(n,d){return Number(n).toLocaleString('en-US',{maximumFractionDigits:d==null?0:d,minimumFractionDigits:d||0})}
function miles(a){var R=3958.8,r=Math.PI/180,dl=(a.lat-D.lat)*r,dn=(a.lon-D.lon)*r,h=Math.sin(dl/2)*Math.sin(dl/2)+Math.cos(D.lat*r)*Math.cos(a.lat*r)*Math.sin(dn/2)*Math.sin(dn/2);return Math.round(2*R*Math.asin(Math.sqrt(h))/10)*10}
function answerBox(k,label){return '<label class="ans"><span>'+esc(label||'Your answer')+'</span><textarea data-k="'+esc(k)+'" rows="3">'+esc(store(k))+'</textarea></label>'}
function wireAnswers(root){root.querySelectorAll('textarea[data-k]').forEach(function(t){t.oninput=function(){store(t.dataset.k,t.value)}})}
function copyBtn(id){return '<p><button class="btn" data-copy="'+id+'">Copy my answers</button> <span class="muted" data-copied="'+id+'"></span></p>'}
function wireCopy(root,title){wireCopy1(root);root.querySelectorAll('[data-copy]').forEach(function(b){b.onclick=function(){
  var parts=[];root.querySelectorAll('[data-copyline]').forEach(function(l){if(l.textContent)parts.push(l.textContent)});root.querySelectorAll('label.ans').forEach(function(l){var t=$('textarea',l);parts.push(l.querySelector('span').textContent+'\n'+(t.value||'(blank)'))});
  var txt=title+'\n\n'+parts.join('\n\n'),out=root.querySelector('[data-copied="'+b.dataset.copy+'"]');
  try{navigator.clipboard.writeText(txt).then(function(){out.textContent='Copied. Paste it into Canvas.'},function(){out.textContent='Select the text and copy it instead.'})}catch(e){out.textContent='Select the text and copy it instead.'}}})}

/* Class tools (14 Dec 2026), on only for a trip that sets t.classTools. Every copy starts with one line naming the piece;
   single answers can be copied on their own; a barrier page copies all of its work in one paste. */
function ct(t){return !!(t&&t.classTools)}
/* Before-the-trip view: the address carries ?view=before. It hides tabs; it does not protect anything. */
var PRETABS=['walk','see','bar','cush','labs','before'];
function pre(t){return ct(t)&&/(^|[?&])view=before(&|$)/.test(String(location.search||'').slice(1))}
function pname(t,n){return (ct(t)?t.short:t.name)+' · '+n}
function bshort(t,i){return bare(t.barriers[i].title).split(/ [—:] |: | — /)[0]}
function bname(t,i){return 'Barrier '+(i+1)+(ct(t)?': '+bshort(t,i):'')}
function copyText(txt,out){var ok=function(){if(out)out.textContent='Copied. Paste it into Canvas.'},no=function(){if(out)out.textContent='Select the text and copy it instead.'};
  try{navigator.clipboard.writeText(txt).then(ok,no)}catch(e){no()}}
function copy1(label){return '<p><button class="btn ghost" data-copy1>'+esc(label||'Copy this answer')+'</button> <span class="muted" data-copied1></span></p>'}
function wireCopy1(root){root.querySelectorAll('[data-copy1]').forEach(function(b){b.onclick=function(){var w=b.closest('[data-piece]');if(!w)return;var parts=[];
  w.querySelectorAll('[data-copyline]').forEach(function(l){if(l.textContent)parts.push(l.textContent)});
  w.querySelectorAll('label.ans').forEach(function(l){var x=$('textarea',l);parts.push(l.querySelector('span').textContent+'\n'+(x.value||'(blank)'))});
  copyText(w.dataset.piece+'\n\n'+parts.join('\n\n'),w.querySelector('[data-copied1]'))}})}
function numsOf(b){return b.numbers.filter(function(n){return n.src||!/:\s*$/.test(n.text)})}
function numPick(t,i){var nums=numsOf(t.barriers[i]);if(!nums.length)return '';var sel=store(t.id+':numsel:'+i);
  return '<div class="sec"><p class="kick">One number</p><p>Open the list of numbers just above and pick one.</p>'+
   '<select data-numsel aria-label="The number you picked" style="max-width:100%;font:inherit;padding:8px;border-radius:8px"><option value="">Choose a number…</option>'+
   nums.map(function(n,k){var x=first(n.text);return '<option value="'+k+'"'+(sel===String(k)?' selected':'')+'>'+esc(x.length>110?x.slice(0,107)+'…':x)+'</option>'}).join('')+'</select>'+
   answerBox(t.id+':num:'+i,'What does this number show?')+answerBox(t.id+':numnot:'+i,'What does it not show?')+'</div>'}
var SORTL={Nature:'Nature (weather, land, disease)',Luck:'Bad luck (timing, one event)',Built:'People made it (laws, prices, who pays)'};
function wireBarWork(t,i,box){var b=t.barriers[i],nums=numsOf(b),s=box.querySelector('[data-numsel]');if(s)s.onchange=function(){store(t.id+':numsel:'+i,s.value)};
  var btn=box.querySelector('[data-barwork]');if(!btn)return;
  btn.onclick=function(){var P=[],sel=store(t.id+':numsel:'+i),n=sel!==''?nums[+sel]:null,v=hrs(t,i),left=10-v[0]-v[1]-v[2],why=store(t.id+':hrswhy:'+i),fl=store(t.id+':feel:'+i);
   P.push('The number I chose: '+(n?first(n.text)+(n.src?' (Source: '+first(n.src)+')':''):'(none chosen)')+'\nWhat does this number show? '+(store(t.id+':num:'+i)||'(blank)')+'\nWhat does it not show? '+(store(t.id+':numnot:'+i)||'(blank)'));
   if(b.mirrorQ)P.push(bare(b.mirrorQ)+'\n'+(store(t.id+':mirror:'+i)||'(blank)'));
   P.push('What causes it? My answer: '+(SORTL[store(t.id+':sort:'+i)]||'(not chosen)'));
   P.push((left>0?left+' of 10 blocks left to place. So far: ':'My 10 blocks: ')+'help today '+v[0]+', change the rule '+v[1]+', stand with '+v[2]+'.'+(why?'\nWhy I split it that way: '+why:''));
   if(b.layers&&b.layers.feel)P.push('Feel it: '+bare(b.layers.feel)+'\n'+(fl||'(blank)'));
   copyText(pname(t,bname(t,i))+'\n\n'+P.join('\n\n'),box.querySelector('[data-barcopied]'))}}
function guessLine(t,x){var p=x.p,xi=-1,g=store('pic:'+t.id+':'+(x.bi+1)+':'+x.k),d=dec(p);p.rows.forEach(function(r,k){if(r[2]==='x')xi=k});
  var head=bare(p.t)+': ';if(xi<0||p.k==='split')return head+'no guess on this one.';
  var real=val(p,p.rows[xi][1],d)+(p.of?' of '+p.of:'');
  return head+(g===''?'not guessed yet.':g==='-'?'I did not move the slider. The number: '+real+'.':'my guess '+val(p,+g,d)+'; the number '+real+'.')}

/* find a link for a source line, so every number has a "Check it yourself" */
function srcUrl(t,src){if(!src)return '';var words=src.replace(/[*,().]/g,' ').split(/\s+/).filter(function(w){return w.length>3}).slice(0,3);
  var best='';(t.sources||[]).forEach(function(g){g.items.forEach(function(it){if(!it.url||best)return;var hit=words.filter(function(w){return it.t.indexOf(w)>=0}).length;if(hit>=Math.min(2,words.length))best=it.url})});return best}
function numberCard(t,n){var u=n.url||srcUrl(t,n.src);
  return '<li class="num"><div>'+md(n.text)+'</div><div class="src">'+(n.src?'Source: '+md(n.src)+' ':'')+
   (n.mark==='ok'?'<span class="pill ok">checked</span>':n.mark==='care'?'<span class="pill care">read with care</span>':'')+
   (n.note?' <span class="note">'+md(n.note)+'</span>':'')+(u?' · <a href="'+esc(u)+'" target="_blank" rel="noopener">Check it yourself</a>':'')+'</div></li>'}

var TABS=[['meet','Meet it'],['walk','Walk it'],['see','See it'],['bar','Barriers'],['cush','Safety nets'],['labs','Labs'],['act','Respond'],['before','Before you go'],['after','After you return'],['over','The place'],['src','Sources']];

function page(t,tab,sub){
  document.title=t.name+' · Raider Immersions';if(!t.meet&&window.MEET&&MEET[t.id])t.meet=MEET[t.id];if(tab==='meet'&&!t.meet)tab=null;tab=tab||(t.meet?'meet':t.weekIntro?'over':obwOf(t)?'walk':allPics(t).length?'see':'over');if(tab==='faith')tab='act';if(pre(t)&&PRETABS.indexOf(tab)<0)tab=obwOf(t)?'walk':'bar';if(tab==='see'&&!allPics(t).length)tab='over';
  var app=$('#app');
  app.innerHTML='<a class="back" href="#">← All immersions</a><p class="kick">Immersion · '+(pre(t)?'before the trip · ':'')+'research as of '+esc(t.asOf)+'</p><h2 style="margin-top:0">'+esc(t.name)+'</h2>'+(pre(t)&&t.preNote?'<p class="muted">'+md(t.preNote)+'</p>':'')+
   '<div class="tabs" role="tablist">'+TABS.filter(function(x){return (x[0]!=='meet'||t.meet)&&(!pre(t)||PRETABS.indexOf(x[0])>=0)}).map(function(x){return '<button role="tab" aria-selected="'+(x[0]===tab)+'" data-tab="'+x[0]+'">'+x[1]+'</button>'}).join('')+'</div><div id="pane"></div>';
  app.querySelectorAll('[data-tab]').forEach(function(b){b.onclick=function(){location.hash=t.id+'/'+b.dataset.tab}});
  var pane=$('#pane');
  ({meet:meet,walk:walk,see:see,over:over,bar:barriers,cush:cushion,labs:labs,before:before,after:after,act:respond,src:sources}[tab]||over)(t,pane,sub);
  var tn=(TABS.filter(function(x){return x[0]===tab})[0]||TABS[0])[1];
  if(ct(t)&&tab==='labs'&&sub!=null){var lb=labList(t).filter(function(l){return l.key===sub})[0];if(lb)tn=bare(lb.title)}
  if(ct(t)&&tab==='bar'&&typeof sub==='number'&&t.barriers[sub])tn=bname(t,sub);
  wireAnswers(pane);wireCopy(pane,pname(t,tn));
  if(sub==null||tab==='see')window.scrollTo(0,0)}

function over(t,p){var up=t.ft-D.ft;
  p.innerHTML=(t.weekIntro||'')+'<p class="lede">'+esc(t.region)+'.</p><div class="stats">'+
   (miles(t)<30?'<div class="stat"><b>Here</b><span>in the Denver metro</span></div>':'<div class="stat"><b>'+fmt(miles(t))+' mi</b><span>from Denver, in a straight line</span></div>')+
   '<div class="stat"><b>'+fmt(t.ft)+' ft</b><span>'+(Math.abs(up)<300?'about the same as Denver':up>0?fmt(up)+' ft higher than Denver':fmt(-up)+' ft lower than Denver')+'</span></div>'+
   '<div class="stat"><b style="font-size:19px">'+esc(t.lang)+'</b><span>what you will hear</span></div></div>'+
   (t.partner?'<h3>Who we go with</h3><p>'+(t.partner.url?'<a href="'+esc(t.partner.url)+'" target="_blank" rel="noopener"><b>'+esc(t.partner.name)+'</b></a>':'<b>'+esc(t.partner.name)+'</b>')+'</p>':'')+
   t.place.map(function(b){return '<h3>'+md(b.h)+'</h3>'+(b.text?'<p>'+md(b.text)+'</p>':'')+(b.items.length?'<ul class="tl">'+b.items.map(function(i){return '<li>'+md(i)+'</li>'}).join('')+'</ul>':'')}).join('')+
   (t.web?'<h3>How the barriers stack</h3><div class="claim">'+md(t.web)+'</div><p><a class="btn" href="#'+t.id+'/bar">See the barriers →</a></p>':'')}

/* Meet it: what the place and its people give, BEFORE the barriers (data: trips/meet.js -> window.MEET) */
var MICON={
 music:'<path d="M18 34V10l20-4v24" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><circle cx="13" cy="34" r="5" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="33" cy="30" r="5" fill="none" stroke="currentColor" stroke-width="3"/>',
 food:'<path d="M6 24h36a18 14 0 01-36 0z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M16 18c0-4 4-4 4-8M26 18c0-4 4-4 4-8" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>',
 faith:'<path d="M24 4v12M18 10h12M10 44V24l14-8 14 8v20z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M20 44v-9a4 4 0 018 0v9" fill="none" stroke="currentColor" stroke-width="3"/>',
 care:'<path d="M24 42S6 31 6 18a9 9 0 0118-3 9 9 0 0118 3c0 13-18 24-18 24z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M24 20v10M19 25h10" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>',
 land:'<path d="M3 40l14-22 9 13 6-8 13 17z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><circle cx="36" cy="10" r="4" fill="none" stroke="currentColor" stroke-width="3"/>',
 build:'<path d="M6 22L24 8l18 14M11 18v24h26V18" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M20 42V30h8v12" fill="none" stroke="currentColor" stroke-width="3"/>',
 people:'<circle cx="16" cy="15" r="6" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="33" cy="17" r="5" fill="none" stroke="currentColor" stroke-width="3"/><path d="M4 40c0-8 6-13 12-13s12 5 12 13M26 40c1-6 4-10 8-10s8 4 9 10" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>',
 guide:'<circle cx="24" cy="24" r="18" fill="none" stroke="currentColor" stroke-width="3"/><path d="M30 18l-4 9-8 3 4-9z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>',
 art:'<rect x="7" y="7" width="34" height="34" rx="3" fill="none" stroke="currentColor" stroke-width="3"/><path d="M7 24h34M24 7v34M7 7l34 34" fill="none" stroke="currentColor" stroke-width="2"/>',
 history:'<path d="M6 16h36L24 6zM10 20v16M19 20v16M29 20v16M38 20v16M6 40h36" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>'};
function micon(k){return '<svg viewBox="0 0 48 48" aria-hidden="true">'+(MICON[k]||MICON.people)+'</svg>'}
function meet(t,p){var M=t.meet;
  p.innerHTML='<p class="lede"><b>Start with what is good here.</b> '+md(M.lede)+'</p>'+
   '<p class="muted">Get to know the people, their culture and what they have built before you read about what makes life hard. The hard parts mean more once you know who and what they affect.</p>'+
   '<div class="meet-grid">'+M.cards.map(function(c,i){return '<article class="mcard"><div class="mhead"><span class="mic">'+micon(c.k)+'</span><h3>'+md(c.t)+'</h3></div>'+
     (c.where?'<p class="mwhere"><b>Where you will see it:</b> '+md(c.where)+'</p>':'')+'<p>'+md(c.text)+'</p>'+(c.why?'<p class="mwhere"><b>Why it matters:</b> '+md(c.why)+'</p>':'')+
     (c.n&&c.n.length?'<ul class="nums">'+c.n.map(function(n){return numberCard(t,n)}).join('')+'</ul>':'')+
     (c.url?'<p class="mlink"><a href="'+esc(c.url)+'" target="_blank" rel="noopener">Read more from them</a></p>':'')+
     (c.ask?'<p class="mask"><b>'+esc(M.askLabel||'On the trip:')+'</b> '+md(c.ask)+'</p>':'')+'</article>'}).join('')+'</div>'+
   (M.both?bothHTML(t,M.both):'')+
   '<h3>Before you move on</h3>'+
   answerBox(t.id+':meet:1',M.q1||'Which of these do you most want to see in person? What would you ask the people who keep it going?')+
   answerBox(t.id+':meet:2','Name two things this place has that your own neighborhood could learn from.')+copyBtn('meet')+
   '<p class="muted">How you talk about people shapes what you see. <a href="#'+t.id+'/before">Words that see strengths</a> (on Before you go) shows how.</p>'+
   '<p><a class="btn" href="#'+t.id+'/bar">Next: what makes life hard here →</a> <span class="muted">Keep these in mind. Each barrier makes something on this page harder to keep going.</span></p>';
  if(M.both)wireBoth(t,p,M.both)}
function bothHTML(t,B){var X=function(y){return 60+Math.round(y/90*880)},g=store(t.id+':meet:gap');
  var houses=function(x0,n,w,h,gap){var o='';for(var i=0;i<n;i++){var x=x0+i*(w+gap),y=140-h;o+='<path class="bh" d="M'+x+' '+(y+h*.42)+'L'+(x+w/2)+' '+y+'L'+(x+w)+' '+(y+h*.42)+'V140H'+x+'Z"/><rect class="bw" x="'+(x+w*.2)+'" y="'+(y+h*.55)+'" width="'+(w*.18)+'" height="'+(h*.2)+'"/><rect class="bw" x="'+(x+w*.62)+'" y="'+(y+h*.55)+'" width="'+(w*.18)+'" height="'+(h*.2)+'"/>'}return o};
  var ties='';for(var y=38;y<150;y+=12)ties+='<line x1="474" y1="'+y+'" x2="526" y2="'+y+'"/>';
  var ticks='';[0,20,40,60,80].forEach(function(v){ticks+='<line class="tk" x1="'+X(v)+'" y1="300" x2="'+X(v)+'" y2="306"/><text class="tt" x="'+X(v)+'" y="322" text-anchor="middle">'+v+'</text>'});
  return '<section class="both"><h3>'+md(B.t)+'</h3><p class="lede">'+md(B.lede)+'</p>'+
   '<svg class="tracks" viewBox="0 0 1000 352" role="img" aria-label="Two neighborhoods '+esc(B.dist)+' on either side of the tracks, and how long people live in each">'+
    '<line class="ground" x1="20" y1="140" x2="980" y2="140"/>'+houses(70,3,104,96,34)+houses(560,6,54,58,16)+
    '<g class="rail">'+ties+'<line class="r" x1="484" y1="32" x2="484" y2="150"/><line class="r" x1="516" y1="32" x2="516" y2="150"/></g>'+
    '<text class="bn full" x="250" y="172" text-anchor="middle">'+esc(B.a.name)+'</text><text class="bn short" x="250" y="180" text-anchor="middle">'+esc(B.a.short||B.a.name)+'</text><text class="bs sub" x="250" y="190" text-anchor="middle">'+esc(B.a.sub)+'</text>'+
    '<text class="bn full" x="760" y="172" text-anchor="middle">'+esc(B.b.name)+'</text><text class="bn short" x="760" y="180" text-anchor="middle">'+esc(B.b.short||B.b.name)+'</text><text class="bs sub" x="760" y="190" text-anchor="middle">'+esc(B.b.sub)+'</text>'+
    '<text class="bs" x="500" y="20" text-anchor="middle">'+esc(B.dist)+'</text>'+
    '<g class="life" data-life style="display:none"><rect class="la" x="60" y="206" width="'+(X(B.a.v)-60)+'" height="38" rx="4"/><text class="lv in" x="'+(X(B.a.v)-12)+'" y="233" text-anchor="end">'+(B.a.plus?'more than ':'')+B.a.v+' years</text>'+
     '<rect class="lb" x="60" y="252" width="'+(X(B.b.v)-60)+'" height="38" rx="4"/><text class="lv in" x="'+(X(B.b.v)-12)+'" y="279" text-anchor="end">'+B.b.v+' years</text>'+
     '<rect class="lgap" x="'+X(B.b.v)+'" y="252" width="'+(X(B.a.v)-X(B.b.v))+'" height="38" rx="4"/></g>'+
    '<g class="guessmark" data-gm style="display:none"><line x1="0" y1="248" x2="0" y2="294"/><text x="6" y="276">your guess</text></g>'+
    '<line class="ax" x1="60" y1="300" x2="940" y2="300"/>'+ticks+'<text class="tt axt" x="500" y="346" text-anchor="middle">years of life expected at birth</text></svg>'+
   '<div class="guess"><label for="gap-in"><b>Guess first.</b> How many more years, on average, do people in '+esc(B.a.name)+' live than people in this pocket of '+esc(B.b.name.split(',')[0])+'?</label>'+
    '<div class="grow"><input id="gap-in" type="range" min="0" max="25" step="1" value="'+(g||5)+'"><output data-gv>'+(g||5)+' years</output><button class="btn" data-reveal>Show me</button></div>'+
    '<p class="reveal" data-copyline data-rv>'+(g?revealText(B,g):'')+'</p></div>'+
   '<ul class="nums">'+B.n.map(function(n){return numberCard(t,n)}).join('')+'</ul>'+
   '<h4>What crosses the line</h4><div class="shared">'+B.shared.map(function(x){return '<div><b>'+md(x.t)+'</b><p>'+md(x.text)+'</p></div>'}).join('')+'</div>'+
   answerBox(t.id+':meet:both',B.ask)+'</section>'}
function revealText(B,g){return 'You guessed '+g+' years. The gap is '+B.gap+' ('+B.gapNote+').'}
function wireBoth(t,p,B){var inp=$('#gap-in',p),out=$('[data-gv]',p),X=function(y){return 60+Math.round(y/90*880)};
  function show(g){$('[data-life]',p).style.display='';var gm=$('[data-gm]',p),x=X(B.b.v+Number(g));gm.style.display='';gm.setAttribute('transform','translate('+Math.min(x,940)+',0)');var gt=$('text',gm);gt.setAttribute('x',x>820?-6:6);gt.setAttribute('text-anchor',x>820?'end':'start');$('[data-rv]',p).textContent=revealText(B,g)}
  inp.oninput=function(){out.textContent=inp.value+' years'};
  $('[data-reveal]',p).onclick=function(){store(t.id+':meet:gap',inp.value);show(inp.value)};
  if(store(t.id+':meet:gap'))show(store(t.id+':meet:gap'))}

function barriers(t,p,sub){
  var i=sub==null?null:sub;
  p.innerHTML=(t.meet&&!pre(t)?'<p class="muted">Read <a href="#'+t.id+'/meet">Meet it</a> first, so you know the people and places these barriers affect.</p>':'')+'<p class="lede">A barrier is something about how life is set up here that makes ordinary things (clean water, a doctor, a loan, school) harder or more expensive for families. It is not about anyone being lazy: if a family worked twice as hard, the barrier would still be there. Pick one to read.</p>'+(t.barRule?'<div class="rulebox" role="note">'+md(t.barRule)+'</div>':'')+
   '<div class="areas">'+t.barriers.map(function(b,k){return '<a class="area-btn" href="#'+t.id+'/bar/'+(k+1)+'" aria-current="'+(k===i)+'"><span class="n">'+(k+1)+'</span><b>'+md(b.title)+'</b></a>'}).join('')+'</div><div id="bar"></div>';
  if(i!=null&&t.barriers[i])barrier(t,i,$('#bar',p))}

/* Look closer: see -> hear -> behind it -> feel it, opened one step at a time (data: b.layers in the trip file or an add-on) */
var LSTEPS=[['see','See','What you might see',
   '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M4 24s7-12 20-12 20 12 20 12-7 12-20 12S4 24 4 24z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><circle cx="24" cy="24" r="6" fill="none" stroke="currentColor" stroke-width="3"/></svg>'],
  ['hear','Hear','What someone might mention, without being asked',
   '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M16 20a10 10 0 0120 0c0 7-6 8-6 14a6 6 0 01-12 0" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M22 20a4 4 0 018 0" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>'],
  ['behind','Behind it','The structure under what you saw and heard',
   '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 6l18 9-18 9-18-9z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M6 24l18 9 18-9M6 33l18 9 18-9" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/></svg>'],
  ['feel','Feel it','What it can weigh on a person',
   '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 40S6 29 6 17a9 9 0 0118-3 9 9 0 0118 3c0 12-18 23-18 23z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/></svg>']];
function layersHTML(t,i,b){var L=b.layers;if(!L)return '';var raw=+store('lay:'+t.id+':'+i)||1,n=Math.max(1,Math.min(4,raw));
  return '<div class="lay sec"><p class="kick">Look closer</p><p class="muted" style="margin-top:0">You will only have a short time with people here. Start with what you will see, then go underneath it.</p><div class="lsteps">'+
   LSTEPS.map(function(s,k){var open=k<n;return '<div class="lstep l-'+s[0]+(open?' open':'')+(open&&k===n-1&&raw>1?' new':'')+'">'+s[3]+'<b>'+s[1]+'</b><span class="lsub">'+s[2]+'</span>'+
     (open?'<p>'+md(L[s[0]]||'')+'</p>'+(s[0]==='feel'?(ct(t)?'<div data-piece="'+esc(pname(t,bname(t,i)+' · Feel it'))+'"><span data-copyline hidden>'+esc(bare(L.feel||''))+'</span>'+answerBox(t.id+':feel:'+i,'Sit with it, then write:')+copy1()+'</div>':answerBox(t.id+':feel:'+i,'Sit with it, then write:')):'')
       :(k===n?'<button class="btn" data-lay="'+(k+1)+'">Open</button>':''))+'</div>'}).join('')+'</div></div>'}
function barrier(t,i,box,keep){
  var b=t.barriers[i],k=t.id+':sort:'+i,mine=store(k);
  var keys=(b.denverKeys||[]).filter(function(x){return M[x]}),nums=b.numbers.filter(function(n){return n.src||!/:\s*$/.test(n.text)}),pics=picsHTML(t,i,true);
  box.innerHTML='<div class="area" id="bar-top"><p class="kick">Barrier '+(i+1)+' of '+t.barriers.length+'</p><h3 style="margin-top:0">'+md(b.title)+'</h3>'+(b.rule?'<div class="rulebox" role="note">'+md(b.rule)+'</div>':'')+layersHTML(t,i,b)+
   (b.plain?'<p class="lede">'+md(b.plain)+'</p>':'')+
   (b.oneDay?'<div class="oneday"><b>Picture this:</b> '+md(cap(b.oneDay))+'</div>':'')+
   (pics?'<div class="sec"><p class="kick">See it</p>'+pics+'</div>':'')+
   (b.chain&&b.chain.length?'<div class="sec"><p class="kick">How it got this way</p><ol class="chain">'+b.chain.map(function(s){return '<li>'+md(cap(s))+'</li>'}).join('')+'</ol></div>':'')+
   '<div class="sec"><p class="kick">What causes it? Guess first</p><p>Pick the one you think causes most of this problem. Then you will see what we found.</p><div class="sort">'+[['Nature','Nature (weather, land, disease)'],['Luck','Bad luck (timing, one event)'],['Built','People made it (laws, prices, who pays)']].map(function(n){return '<button data-s="'+n[0]+'" class="'+(mine===n[0]?'on':'')+'">'+n[1]+'</button>'}).join('')+'</div>'+
   (mine?(b.nlb?'<div class="nlbt">'+md(b.nlb)+'</div>':'')+
     (b.who?'<p class="kick" style="margin-top:14px">Who decided, who gains, who pays</p><div class="gains">'+md(b.who)+'</div>':'')+
     (b.contested?'<p class="kick" style="margin-top:14px">What nobody knows yet</p><p>'+md(b.contested)+'</p>':''):'')+'</div>'+
   (b.doing?'<div class="sec doing"><p class="kick">What people here already do about it</p><p>'+md(b.doing)+'</p>'+(b.doingLink?'<p><a href="'+esc(b.doingLink.href)+'">'+esc(b.doingLink.t)+' →</a></p>':'')+'</div>':'')+
   (b.reporting&&b.reporting.length?'<div class="sec voicesec"><p class="kick">In their own words</p><p class="muted" style="margin-top:0">Local reporters let the people who live with this tell it themselves. Pick one and read it.</p><ul class="voices">'+b.reporting.map(function(v){return '<li><a href="'+esc(v.url)+'" target="_blank" rel="noopener">'+esc(v.text)+'</a> <span class="muted">'+esc(v.src)+'</span></li>'}).join('')+'</ul></div>':'')+
   ((b.denver||b.mirrorQ)?'<div class="sec mirror"><p class="kick">Is there something like this in Denver?</p>'+(b.denver?'<p>'+md(b.denver)+'</p>':(keys.length?'<p>'+mirrorLine(keys)+'</p>':''))+
     (keys.length?'<p class="muted">More on Denver: '+keys.map(function(x){return '<a href="#denver-mirror/'+x+'">'+esc(M[x].title)+'</a>'}).join(' · ')+'</p>':'')+
     (b.mirrorQ?answerBox(t.id+':mirror:'+i,b.mirrorQ):'')+'</div>':'')+
   '<div class="sec"><p class="kick">What would help?</p>'+hoursHTML(t,i,'What would help most here?','Why did you split it that way? What would you actually do first?')+
     (pre(t)?'':'<p class="muted" style="font-size:14px"><a href="#'+t.id+'/act">More on these three choices →</a></p>')+'</div>'+
   (nums.length?'<div class="sec"><details class="numsd"><summary><b>See every number and where it comes from</b> ('+nums.length+')</summary><ul class="nums">'+nums.map(function(n){return numberCard(t,n)}).join('')+'</ul></details></div>':'')+
   (ct(t)?numPick(t,i)+'<p><button class="btn" data-barwork>Copy my barrier work</button> <span class="muted" data-barcopied></span></p>':copyBtn('bar'))+
   '<p style="margin-top:16px">'+(i>0?'<a class="btn ghost" href="#'+t.id+'/bar/'+i+'">← Barrier '+i+'</a> ':'')+(i<t.barriers.length-1?'<a class="btn" style="text-decoration:none" href="#'+t.id+'/bar/'+(i+2)+'">Barrier '+(i+2)+' →</a>':'')+'</p></div>';
  function again(){barrier(t,i,box,true);wireAnswers(box);wireCopy(box,pname(t,bname(t,i)))}
  box.querySelectorAll('[data-s]').forEach(function(x){x.onclick=function(){store(k,x.dataset.s);again()}});
  box.querySelectorAll('[data-lay]').forEach(function(x){x.onclick=function(){store('lay:'+t.id+':'+i,x.dataset.lay);again();var nb=box.querySelector('.lay .lstep.new');if(nb&&nb.scrollIntoView)nb.scrollIntoView({block:'nearest'})}});
  wirePics(box,t,true);if(ct(t))wireBarWork(t,i,box);
  wireHours(box,t,function(key,dir,kk){again();var nb=box.querySelector('[data-hrs] [data-'+dir+'="'+kk+'"]');if(nb&&!nb.disabled)nb.focus()});
  var top=$('#bar-top');if(!keep&&top&&top.scrollIntoView)top.scrollIntoView({block:'start'})}

function mirrorLine(keys){var k=(keys||[]).filter(function(x){return M[x]})[0];if(!k)return '';var f=(M[k].figures||[])[0];
  return (f?md(f.text):md(M[k].plain||''))+' <a href="#denver-mirror/'+k+'">More</a>'}
function cushion(t,p){var I=t.interactive||{},obw=Object.keys(I).filter(function(k){return I[k].kind==='OneBadWeek'})[0]||'E';
  p.innerHTML='<p class="lede">When something goes wrong, like a broken leg, a storm or a death in the family, what keeps a family from going under? Paid sick days, health insurance, savings, a loan you can afford: these are safety nets. Most Denver families have several and hardly notice them.</p>'+
   '<a class="card seefirst" href="#'+t.id+'/labs/'+obw+'"><span class="badge ready">Try it</span><h3>One bad week</h3><div class="meta">Pick what goes wrong. See how a family here and a family in Denver get through it, side by side.</div></a>'+
   '<h3>Compare them one at a time</h3><p class="muted">Open one to see what a family has here and what a family has in Denver.</p><div class="cush">'+
   t.cushion.filter(function(r){return r.there.text||r.denver.text||mirrorLine(r.denver.keys)}).map(function(r){var dv=r.denver.text?md(r.denver.text):mirrorLine(r.denver.keys);
     return '<details class="crd"><summary>'+md(r.label)+'</summary><div class="cr2">'+(r.there.text?'<div class="there"><b>'+esc(t.short)+'</b>'+md(r.there.text)+'</div>':'')+(dv?'<div class="home"><b>Denver and Colorado</b>'+dv+'</div>':'')+'</div></details>'}).join('')+'</div>'+
   (t.cushionNotice?'<div class="claim">'+md(t.cushionNotice)+'</div>':'')}

/* ---------- labs ---------- */
function labList(t){var L=(t.labs||[]).slice(),I=t.interactive||{};
  Object.keys(I).forEach(function(k){if(pre(t)&&I[k].afterOnly)return;if(!L.some(function(l){return l.key===k})&&I[k].title)L[I[k].first?'unshift':'push']({key:k,title:I[k].title,question:I[k].question,notice:I[k].notice,yourCall:I[k].yourCall})});
  return L}
function labs(t,p,sub){var L=labList(t);
  if(sub==null||!L.filter(function(l){return l.key===sub})[0]){
    p.innerHTML='<p class="lede">Change the numbers and see what happens. Every number in a lab comes from a source you can check.</p><div class="grid">'+(t.noRoad?'':'<a class="card" href="#road"><span class="badge ready">Simulation · every trip</span><h3>The road north</h3><div class="meta">Six people, six starting points, the rules of November 2026. Every chance is shown with its source. No winning ending.</div></a><a class="card" href="#rules"><span class="badge ready">Simulation · every trip</span><h3>Different rules</h3><div class="meta">Twelve weeks on a real income with real prices. Then the same weeks under Denver\'s rules.</div></a>')+'<a class="card" href="#family"><span class="badge ready">For every trip</span><h3>Your family’s road</h3><div class="meta">How did your family come to be here, under what rules, and why? Compare it with the stories you will hear. Nothing you enter is saved.</div></a>'+
     L.map(function(l){var kind=(t.interactive||{})[l.key];return '<a class="card" href="#'+t.id+'/labs/'+l.key+'"><span class="badge'+(kind?' ready':'')+'">'+(kind?'Try it':'Talk it through')+'</span><h3>'+md(l.title)+'</h3><div class="meta">'+md(l.question)+'</div></a>'}).join('')+'</div>';return}
  var l=L.filter(function(x){return x.key===sub})[0],cfg=(t.interactive||{})[sub];
  p.innerHTML='<a class="back" href="#'+t.id+'/labs">← All labs</a><h3>'+md(l.title)+'</h3><p class="lede">'+md(l.question)+'</p><div id="lab"></div>'+
   '<div class="sec"><details><summary><b>What to notice</b> (open after you '+(cfg?'try it':'talk it through')+')</summary><p>'+md(l.notice||'')+'</p></details></div>'+
   (l.denverRun&&!(cfg&&cfg.denver)?'<div class="sec mirror"><p class="kick">Now think about Denver</p><p>'+md(l.denverRun.charAt(0).toUpperCase()+l.denverRun.slice(1))+'</p></div>':'')+
   answerBox(t.id+':lab:'+sub,l.yourCall||'Your call')+copyBtn('lab');
  var box=$('#lab',p);
  if(cfg&&cfg.kind==='OneBadWeek')oneBadWeek(t,cfg,box);
  else if(cfg&&cfg.kind==='TwoWays')twoWays(t,cfg,box);
  else if(cfg&&cfg.kind==='LoanCost')loanCost(t,cfg,box);
  else if(cfg&&cfg.kind==='WhoDecides')whoDecides(t,cfg,box);
  else if(cfg&&cfg.kind==='HoursOfWork')hoursOfWork(t,cfg,box);
  else if(cfg&&cfg.kind==='NoFloor')noFloor(t,cfg,box);
  else if(cfg&&cfg.kind==='SimpleWeek'&&window.SIMPLE_WEEK)window.SIMPLE_WEEK(t,cfg,box);
  else if(cfg&&window.LAB_KINDS&&window.LAB_KINDS[cfg.kind])window.LAB_KINDS[cfg.kind](t,cfg,box);
  else box.innerHTML=(l.changes?'<div class="sec"><p class="kick">Things to weigh</p><p>'+md(l.changes)+'</p></div>':'')+(l.data?'<div class="sec"><p class="kick">The real numbers</p><p>'+md(l.data)+'</p></div>':'')}

/* One bad week in money (Dec 1, 2026): each family's weekly pay and weekly needs, so a share of a small paycheck is seen
   against what it has to cover. f.money = {pay, needs (monthly, whole household), cur, payNote, needsNote, paySrc, needsSrc}.
   A shock's leaveBy entry can be [weeks, share, note, source]; share null = not yet sourced. Sources are {t, u, mark}. */
function srcA(o){if(!o)return '';return ' <a href="'+esc(o.u)+'" target="_blank" rel="noopener">'+esc(o.t)+'</a> <span class="pill '+(o.mark==='care'?'care':'ok')+'">'+(o.mark==='care'?'read with care':'checked')+'</span>'}
function moneyBlock(r){var f=r.f,m=f.money;
  if(!m)return '<p class="fsum muted">This family\'s pay and living costs are <b>not yet sourced</b> here, so it can only be shown in weeks of its own pay. Find them.</p>';
  var cur=m.cur||'$',P=m.pay*12/52,N=m.needs*12/52,wk=r.wk,inc=r.ins?N:wk>0?r.leave*P/wk:P,pre=Math.min(150,P/N*100),dur=Math.min(150,inc/N*100);
  function row(l,w,cls,v){return '<div class="mrow"><span class="ml">'+l+'</span><div class="stack mn"><span class="sg '+cls+'" style="width:'+(w/1.5)+'%"></span><i class="mark" style="left:'+(100/1.5)+'%"></i></div><span class="mv">'+v+'</span></div>'}
  return '<div class="mneed">'+row('Before',pre,'pay',cur+fmt(P)+' a week')+row('During',dur,'leave',r.unk?'not yet sourced':cur+fmt(inc)+' a week')+'</div>'+
   '<p class="fsum">Needs about <b>'+cur+fmt(N)+' a week</b> (the black line). '+(r.unk?'What comes in while the work is gone is <b>not yet sourced</b>: find it.':wk?'For '+wk+' weeks, '+cur+fmt(inc)+' a week comes in: <b>'+Math.round(inc/N*100)+'% of what it needs</b>'+(inc<N?', short '+cur+fmt(N-inc)+' a week.':'.'):'')+(P<N?' Even before anything went wrong, its pay covered only <b>'+Math.round(P/N*100)+'%</b> of what it needs.':'')+'</p>'+
   '<p class="msrc">Pay: '+esc(m.payNote)+srcA(m.paySrc)+'<br>Needs: '+esc(m.needsNote)+srcA(m.needsSrc)+'</p>'}
function oneBadWeek(t,c,box){
  var MINE_LEND=[{label:'Family who would lend at no interest',rate:0,note:'No interest, if someone can.'},{label:'A credit card',monthly:0.2119/12,note:'Average card rate: 21.19% a year (Federal Reserve, Q3 2026).'},{label:"A small loan under Colorado's 36% cap",monthly:0.03,note:'Colorado caps small loans at 36% a year (Prop 111, 2018).'},{label:'No one would lend',none:true,note:'Nowhere to borrow.'}];
  var fams=c.families.slice();if(c.mine!==false)fams.push({id:'mine',mine:true,label:'A family like mine'});
  var st={shock:c.shocks[0].id,weeks:null,extra:null,sav:{},ins:{},ln:{},unit:'weeks',mine:{lw:0,ls:70,lend:0}};
  fams.forEach(function(f){st.sav[f.id]=f.mine?2:f.savings;st.ins[f.id]=!!f.lifeInsLikely;st.ln[f.id]=0});
  function loanOf(f){if(f.mine)return MINE_LEND[st.mine.lend];var L=f.loanOptions;return L?L[st.ln[f.id]]:{rate:f.loanRate,note:f.loanNote}}
  function draw(){
    var s=c.shocks.filter(function(x){return x.id===st.shock})[0],wk=st.weeks==null?s.weeks:st.weeks,ex=st.extra==null?s.extra:st.extra,max=1;
    var rows=fams.map(function(f){
      var lb=(f.leaveBy||{})[s.id],lw=f.mine?st.mine.lw:lb?lb[0]:f.leaveWeeks,ls=f.mine?st.mine.ls/100:lb?lb[1]:f.leaveShare,lost=f.fixedIncome?0:wk;
      var unk=!f.mine&&lb&&(lb[1]==null||lb[1]<0);if(unk)ls=0;
      var leave=Math.min(lost,lw)*ls,sav=st.sav[f.id],need=lost-leave+ex,ins=s.id==='death'&&st.ins[f.id],L=loanOf(f);
      if(ins){leave=0;need=0}
      var fromSav=Math.min(sav,need),gap=Math.max(0,need-fromSav),known=L.rate!=null||L.monthly!=null||L.none,
          interest=!known||L.none?0:L.monthly!=null?gap*L.monthly*6:gap*(Math.pow(1+L.rate,0.5)-1);
      var r={f:f,L:L,known:known,leave:leave,sav:fromSav,gap:gap,interest:interest,ins:ins,unk:unk,lb:lb,wk:wk,ex:ex};max=Math.max(max,leave+fromSav+gap+interest);return r});
    var W=100/max;
    box.innerHTML=(c.note?'<p class="muted">'+esc(c.note)+'</p>':'')+'<div class="sec"><p class="kick">1 · Pick what happens</p><div class="sort">'+c.shocks.map(function(x){return '<button data-sh="'+x.id+'" class="'+(x.id===st.shock?'on':'')+'">'+esc(x.label)+'</button>'}).join('')+'</div>'+
     '<div class="sliders"><label>Weeks without pay: <b>'+wk+'</b><input type="range" min="0" max="52" value="'+wk+'" data-r="weeks"></label>'+
     '<label>Extra costs, in weeks of pay: <b>'+ex+'</b><input type="range" min="0" max="20" value="'+ex+'" data-r="extra"></label><p class="muted" style="font-size:14px">These two are examples you can change, not data. Everything below each family comes from a source.</p></div></div>'+
     '<div class="sec"><p class="kick">2 · Watch '+(['','one family','two families','three families','four families','five families'][fams.length]||fams.length+' families')+'</p><div class="sort"><button data-u="weeks" class="'+(st.unit==='weeks'?'on':'')+'">In weeks of their own pay</button><button data-u="money" class="'+(st.unit==='money'?'on':'')+'">In money, against what they need</button></div>'+'<p class="muted" style="font-size:14px">'+(st.unit==='money'?'Each week: what comes in, against what the family needs to eat, pay rent and ride the bus (the black line). Half of a small paycheck is not half of a big one.':'Measured in weeks of that family\'s own pay, so they can be compared.')+'</p>'+
     rows.map(function(r){var f=r.f;return '<div class="fam"><h4>'+esc(f.label)+'</h4>'+
       (st.unit==='money'?moneyBlock(r):('<div class="stack" role="img" aria-label="'+esc(f.label)+': '+fmt(r.leave,1)+' weeks paid leave, '+fmt(r.sav,1)+' from savings, '+fmt(r.gap,1)+' borrowed'+(r.known?', '+fmt(r.interest,1)+' interest':', interest unknown')+'">'+
        (r.ins?'<span class="sg ins" style="width:100%">Life insurance pays</span>':
        '<span class="sg leave" style="width:'+(r.leave*W)+'%"></span><span class="sg sav" style="width:'+(r.sav*W)+'%"></span><span class="sg gap" style="width:'+(r.gap*W)+'%"></span><span class="sg int" style="width:'+(r.interest*W)+'%"></span>')+'</div>'+
       '<p class="fsum">'+(r.unk?'<b>If nothing comes in</b> (what this family would receive is not sourced here): ':'')+(r.ins?'Covered by life insurance.':(r.gap>0&&r.L.none?'Is short <b>'+fmt(r.gap,1)+' weeks</b> of pay, with no one to borrow from: bills go unpaid.':r.gap>0?'Has to borrow <b>'+fmt(r.gap,1)+' weeks</b> of pay'+(r.known?' and pay back <b>'+fmt(r.interest,1)+' more</b> in six months of interest.':'. What that costs here is <b>not yet sourced</b>: find it.'):'Gets through without borrowing.'))+'</p>'))+
       '<label class="sl">Savings, in weeks of pay: <b>'+st.sav[f.id]+'</b><input type="range" min="0" max="26" value="'+st.sav[f.id]+'" data-sv="'+f.id+'"></label>'+
       (f.mine?'<p class="muted" style="font-size:14px">This card is yours to set. It stays on this page: it is not saved and not sent anywhere. RJ families are not all like the salaried family above; set what is true, or leave it.</p>'+
        '<label class="sl">Paid leave, in weeks: <b>'+st.mine.lw+'</b><input type="range" min="0" max="12" value="'+st.mine.lw+'" data-mn="lw"></label>'+
        '<label class="sl">Share of pay while on leave: <b>'+st.mine.ls+'%</b><input type="range" min="0" max="100" step="10" value="'+st.mine.ls+'" data-mn="ls"></label>'+
        '<label class="sl">Who would lend: <select data-mn="lend">'+MINE_LEND.map(function(o,i){return '<option value="'+i+'"'+(i===st.mine.lend?' selected':'')+'>'+esc(o.label)+'</option>'}).join('')+'</select></label>':'')+
       (f.loanOptions&&f.loanOptions.length>1?'<label class="sl">Who will lend: <select data-ln="'+f.id+'">'+f.loanOptions.map(function(o,i){return '<option value="'+i+'"'+(i===st.ln[f.id]?' selected':'')+'>'+esc(o.label)+'</option>'}).join('')+'</select></label>':'')+
       (s.id==='death'?'<label class="chk"><input type="checkbox" data-in="'+f.id+'"'+(st.ins[f.id]?' checked':'')+'> Has life insurance</label>':'')+
       (f.mine?'<ul class="cus"><li>'+esc(r.L.note)+'</li></ul>':'<ul class="cus">'+(f.fixedIncome?'<li>'+esc(f.incomeNote||'')+'</li>':'')+'<li>'+(r.lb&&r.lb[2]?esc(r.lb[2])+srcA(r.lb[3]):esc(f.leaveNote))+'</li><li>'+esc(f.health)+'</li><li>'+esc(r.L.note||'')+'</li>'+(s.id==='death'?'<li>'+esc(f.lifeInsNote)+'</li>':'')+'</ul>')+'</div>'}).join('')+
     '<p class="legend"><span class="sg leave"></span> paid leave <span class="sg sav"></span> savings <span class="sg gap"></span> borrowed <span class="sg int"></span> interest</p></div>';
    box.querySelectorAll('[data-sh]').forEach(function(b){b.onclick=function(){st.shock=b.dataset.sh;st.weeks=null;st.extra=null;draw()}});
    box.querySelectorAll('[data-u]').forEach(function(b){b.onclick=function(){st.unit=b.dataset.u;draw()}});
    box.querySelectorAll('[data-r]').forEach(function(r){r.oninput=function(){st[r.dataset.r]=+r.value;draw();var x=box.querySelector('[data-r="'+r.dataset.r+'"]');x&&x.focus()}});
    box.querySelectorAll('[data-sv]').forEach(function(r){r.oninput=function(){st.sav[r.dataset.sv]=+r.value;draw();var x=box.querySelector('[data-sv="'+r.dataset.sv+'"]');x&&x.focus()}});
    box.querySelectorAll('[data-ln]').forEach(function(r){r.onchange=function(){st.ln[r.dataset.ln]=+r.value;draw();var x=box.querySelector('[data-ln="'+r.dataset.ln+'"]');x&&x.focus()}});
    box.querySelectorAll('[data-mn]').forEach(function(r){var k=r.dataset.mn;r[r.tagName==='SELECT'?'onchange':'oninput']=function(){st.mine[k]=+r.value;draw();var x=box.querySelector('[data-mn="'+k+'"]');x&&x.focus()}});
    box.querySelectorAll('[data-in]').forEach(function(r){r.onchange=function(){st.ins[r.dataset.in]=r.checked;draw()}})}
  draw()}

function dots(v){var s='';for(var i=0;i<100;i++)s+='<i class="'+(i<Math.round(v)?'on':'')+'"></i>';return '<div class="dots" role="img" aria-label="'+v+' out of 100">'+s+'</div>'}
function twoWays(t,c,box){var pi=0,V=function(id){return c.views.filter(function(v){return v.id===id})[0]};
  function draw(){var pr=c.pairs[pi].map(V);
    box.innerHTML='<div class="sec"><p class="kick">Pick two ways to count</p><div class="sort">'+c.pairs.map(function(pp,k){var lab=(c.pairLabels||[])[k]||(V(pp[0]).label.replace(/,.*$/,'')+(k===2?' (urban vs rural)':' (two methods)'));return '<button data-p="'+k+'" class="'+(k===pi?'on':'')+'">'+esc(lab)+'</button>'}).join('')+'</div></div>'+
     '<div class="pair">'+pr.map(function(v){var m=v.mark||'ok';return '<div class="pval"><b class="big">'+fmt(v.value,1)+'%</b><p>'+esc(v.label)+'</p>'+dots(v.value)+'<p class="src">Source: '+esc(v.src)+' <span class="pill '+m+'">'+(m==='ok'?'checked':'read with care')+'</span>'+(v.caveat?'<br><small>'+esc(v.caveat)+'</small>':'')+'</p></div>'}).join('')+'</div>'+
     '<p class="muted">'+esc(c.caption||'Each dot is one child out of 100 aged 6–35 months. Same children, same year: the only thing that changed is the rule for counting, or where you drew the line.')+'</p>';
    box.querySelectorAll('[data-p]').forEach(function(b){b.onclick=function(){pi=+b.dataset.p;draw()}})}
  draw()}

function srcLink(d){return d.url?'<a href="'+esc(d.url)+'" target="_blank" rel="noopener">'+esc(d.src)+'</a>':esc(d.src)}
function whoDecides(t,c,box){var st={dv:false,g:{},rev:{}};
  function draw(){var set=st.dv?c.denver:c,L=set.levels,D=set.decisions,pre=st.dv?'d':'t',done=0,right=0,cnt={};
    L.forEach(function(l){cnt[l.id]=0});
    var tried=0;D.forEach(function(d,i){cnt[d.level]++;var g=st.g[pre+i];if(g!=null){done++;if(!st.rev[pre+i]){tried++;if(g===d.level)right++}}});
    box.innerHTML=(c.denver?'<div class="sec"><div class="sort"><button data-dv="0" class="'+(!st.dv?'on':'')+'">'+esc(t.short)+'</button><button data-dv="1" class="'+(st.dv?'on':'')+'">Switch to Denver</button></div></div>':'')+
     '<p class="muted">For each decision, tap who you think made it. Then read what happened.</p>'+
     D.map(function(d,i){var k=pre+i,g=st.g[k];return '<div class="wd'+(g!=null?' done':'')+'"><p class="wq">'+md(d.q)+'</p><div class="sort">'+
       L.map(function(l){var cls=g==null?'':l.id===d.level?' right':g===l.id?' wrong':'';return '<button data-k="'+k+'" data-l="'+l.id+'" class="'+cls.trim()+'">'+esc(l.label)+'</button>'}).join('')+'</div>'+
       (g!=null?'<p class="fsum">'+(g===d.level?'<b>Yes.</b> ':'<b>It was '+esc(L.filter(function(l){return l.id===d.level})[0].label)+'.</b> ')+md(d.detail)+' <span class="pill '+(d.mark||'ok')+'">'+((d.mark||'ok')==='ok'?'checked':'read with care')+'</span><br><small>Source: '+srcLink(d)+'</small></p>':'')+'</div>'}).join('')+
     (done<D.length?'<p><button class="linkish" data-all>Show every answer</button></p>':'')+
     (done===D.length?'<div class="sec"><p class="kick">Who decided these '+D.length+'</p>'+L.map(function(l){return '<div class="wdbar"><span>'+esc(l.label)+'</span><span class="bar"><span class="sg '+(l.home?'leave':'gap')+'" style="width:'+(cnt[l.id]/D.length*100)+'%"></span></span><b>'+cnt[l.id]+'</b></div>'}).join('')+
       (tried?'<p class="muted">You matched '+right+' of the '+tried+' you tried.</p>':'')+'</div>':'');
    box.querySelectorAll('[data-dv]').forEach(function(b){b.onclick=function(){st.dv=b.dataset.dv==='1';draw()}});
    box.querySelectorAll('[data-k]').forEach(function(b){b.onclick=function(){if(st.g[b.dataset.k]==null){st.g[b.dataset.k]=b.dataset.l;draw()}}});
    var a=box.querySelector('[data-all]');a&&(a.onclick=function(){D.forEach(function(d,i){if(st.g[pre+i]==null){st.g[pre+i]=d.level;st.rev[pre+i]=1}});draw()})}
  draw()}

function hoursOfWork(t,c,box){var st={people:c.people||4,rides:c.rides||44,rent:{},pay:{},custom:{}};
  c.places.forEach(function(p){if(p.rent&&p.rent.amt==null)st.rent[p.id]=p.rent.guess;st.pay[p.id]=0;var cu=p.pays.filter(function(x){return x.custom})[0];if(cu)st.custom[p.id]=cu.def});
  function payOf(p){var o=p.pays[st.pay[p.id]];return {o:o,monthly:o.custom?st.custom[p.id]:o.monthly}}
  function draw(){var R=c.places.map(function(p){var P=payOf(p),hourly=P.monthly/p.month,rent=!p.rent?0:p.rent.amt!=null?p.rent.amt:st.rent[p.id],
      it=[{k:'food',lab:p.food.lab||'Food for the household',cost:p.food.hh!=null?p.food.hh:p.food.pp*st.people}];if(p.rent)it.push({k:'rent',lab:'Rent',cost:rent});if(p.bus)it.push({k:'bus',lab:'Bus rides',cost:p.bus.fare*st.rides});
      it.forEach(function(x){x.h=hourly>0?x.cost/hourly:0});var cost=it.reduce(function(a,b){return a+b.cost},0);
      return {p:p,P:P,it:it,cost:cost,tot:hourly>0?cost/hourly:0,share:P.monthly>0?cost/P.monthly:0}}),
      max=Math.max.apply(null,R.map(function(r){return Math.max(r.tot,r.p.month)}));
    box.innerHTML='<div class="sec"><div class="sliders"><label>People in the household: <b>'+st.people+'</b><input type="range" min="1" max="8" value="'+st.people+'" data-hw="people"></label>'+
      '<label>Bus rides a month: <b>'+st.rides+'</b><input type="range" min="0" max="120" value="'+st.rides+'" data-hw="rides"></label>'+
      c.places.filter(function(p){return p.rent&&p.rent.amt==null}).map(function(p){return '<label>'+esc(p.rent.label)+': <b>'+p.cur+fmt(st.rent[p.id])+'</b><input type="range" min="'+p.rent.min+'" max="'+p.rent.max+'" step="'+p.rent.step+'" value="'+st.rent[p.id]+'" data-rent="'+p.id+'"></label><p class="muted" style="font-size:14px">'+esc(p.rent.note)+'</p>'}).join('')+
      '</div></div>'+
      R.map(function(r){var p=r.p,o=r.P.o,whole=o.household;return '<div class="fam"><h4>'+esc(p.label)+'</h4>'+
        '<label class="sl">Whose pay? <select data-pay="'+p.id+'">'+p.pays.map(function(x,i){return '<option value="'+i+'"'+(i===st.pay[p.id]?' selected':'')+'>'+esc(x.label)+'</option>'}).join('')+'</select></label>'+
        (o.custom?'<label class="sl">Monthly pay: <b>'+p.cur+fmt(st.custom[p.id])+'</b><input type="range" min="'+o.min+'" max="'+o.max+'" step="'+o.step+'" value="'+st.custom[p.id]+'" data-cu="'+p.id+'"></label>':'')+
        '<p class="muted" style="font-size:14px">'+esc(o.note||'')+(o.src?' <small>Source: '+srcLink(o)+'</small>':'')+(o.mark==='care'?' <span class="pill care">read with care</span>':'')+'</p>'+
        '<div class="stack hw" role="img" aria-label="'+esc(p.label)+': '+fmt(r.tot)+' hours of work a month">'+r.it.map(function(x){return '<span class="sg '+({food:'leave',rent:'gap',bus:'sav'})[x.k]+'" style="width:'+(x.h/max*100)+'%"></span>'}).join('')+'<i class="mark" style="left:'+(p.month/max*100)+'%"></i></div>'+
        '<p class="fsum">'+r.it.map(function(x){return x.k==='food'?(p.food.short||'Food'):x.k}).join(', ').replace(/, ([^,]*)$/,' and $1').replace(/^./,function(a){return a.toUpperCase()})+(r.it.length>1?' cost':' costs')+' <b>'+p.cur+fmt(r.cost)+'</b> a month: <b>'+fmt(r.share*100)+'%</b> of '+(whole?'what the whole family earns':'this pay')+'. '+
          (whole?(r.share>1?'The family is short <b>'+p.cur+fmt(r.cost-r.P.monthly)+'</b> every month before anything else: clothes, school, a doctor.':'What is left for everything else: <b>'+p.cur+fmt(r.P.monthly-r.cost)+'</b>.'):
          'At this pay that is <b>'+fmt(r.tot)+' hours</b> of work, or <b>'+fmt(r.share,1)+'</b> full-time '+(r.share>=1.05?'earners':'earner')+'.')+'</p>'+
        (p.line&&whole?'<p class="fsum">Per person: <b>'+p.cur+fmt(r.P.monthly/st.people)+'</b> a month. '+esc(p.line.text)+' <small>Source: '+srcLink(p.line)+'</small></p>':'')+'<ul class="cus">'+r.it.map(function(x){var src=x.k==='food'?p.food:x.k==='rent'?p.rent:p.bus;return '<li><b>'+x.lab+'</b>: '+p.cur+fmt(x.cost)+'. '+esc(src.text||'')+' <small>Source: '+srcLink(src)+'</small></li>'}).join('')+'</ul></div>'}).join('')+
      '<p class="legend"><span class="sg leave"></span> food <span class="sg gap"></span> rent <span class="sg sav"></span> bus <i class="mark inline"></i> one full-time month at the chosen pay</p>';
    box.querySelectorAll('[data-hw]').forEach(function(r){r.oninput=function(){st[r.dataset.hw]=+r.value;draw();box.querySelector('[data-hw="'+r.dataset.hw+'"]').focus()}});
    box.querySelectorAll('[data-rent]').forEach(function(r){r.oninput=function(){st.rent[r.dataset.rent]=+r.value;draw();box.querySelector('[data-rent="'+r.dataset.rent+'"]').focus()}});
    box.querySelectorAll('[data-cu]').forEach(function(r){r.oninput=function(){st.custom[r.dataset.cu]=+r.value;draw();box.querySelector('[data-cu="'+r.dataset.cu+'"]').focus()}});
    box.querySelectorAll('[data-pay]').forEach(function(r){r.onchange=function(){st.pay[r.dataset.pay]=+r.value;draw();box.querySelector('[data-pay="'+r.dataset.pay+'"]').focus()}})}
  draw()}

function noFloor(t,c,box){var P=c.piece,M=c.month,G=c.grid,EV=c.events,
  st={g:{},shown:false,opt:0,price:P.options[0].price,pace:P.pace.def,hrs:(P.hours||{def:8}).def,cost:P.cost?P.cost.def:0,monthly:M.pay.monthly,ev:{}};
  function yn(v){return v===true?'<span class="pill yes">Yes</span>':v===false?'<span class="pill no">No</span>':'<span class="pill care">'+esc(v)+'</span>'}
  function cell(x){return yn(x.v)+(x.text?' <span class="muted">'+esc(x.text)+'</span>':'')+(x.src?' <small>Source: '+srcLink(x)+'</small>':'')}
  function draw(){var right=0,asked=0;
    // ---- part 1: the guess
    var h='<div class="sec"><h3>1 · What does the work come with?</h3><p>'+esc(c.guessIntro)+'</p>'+
      '<div class="rates">'+c.rates.map(function(r){return '<p><b>'+esc(r.big)+'</b> '+esc(r.text)+' <small>Source: '+srcLink(r)+'</small>'+(r.mark==='care'?' <span class="pill care">read with care</span>':'')+'</p>'}).join('')+'</div>'+
      '<ol class="nf">'+G.rows.map(function(r,i){var g=st.g[i];if(g!=null){asked++;if(g===r.here.v)right++}
        return '<li><p><b>'+esc(r.q)+'</b></p>'+
          (st.shown?'':'<div class="wq"><span class="muted">'+esc(c.hereLabel)+':</span> <button data-g="'+i+'" data-v="1" class="'+(g===true?'on':'')+'">Yes</button> <button data-g="'+i+'" data-v="0" class="'+(g===false?'on':'')+'">No</button></div>')+
          (st.shown?'<ul class="cus nfa"><li><b>'+esc(c.hereLabel)+'</b>: '+cell(r.here)+(g!=null?(g===r.here.v?' <span class="pill yes">you got it</span>':' <span class="pill no">you guessed '+(g?'yes':'no')+'</span>'):'')+'</li>'+
            '<li><b>A Denver job with a payslip</b>: '+cell(r.w2)+'</li><li><b>Cash or day work in Denver</b>: '+cell(r.cash)+'</li></ul>':'')+'</li>'}).join('')+'</ol>'+
      (st.shown?'<p class="fsum">You guessed <b>'+right+' of '+asked+'</b> right. '+esc(G.after)+' <small>Source: '+srcLink(G.def)+'</small></p>':'<p><button class="btn" data-show>Show the answers</button> <span class="muted">('+asked+' of '+G.rows.length+' guessed)</span></p>')+'</div>';
    // ---- part 2: by the piece
    var o=P.options[st.opt],rate=P.pace.inv?1/(st.pace||1):st.pace,perHour=st.price*rate-(st.cost/(st.hrs||1)),day=perHour*st.hrs,mon=day*(P.days||26),need=P.minHour>0&&st.price>0?(P.minHour+st.cost/(st.hrs||1))/st.price:0,needPrice=(P.minHour+st.cost/(st.hrs||1))/(rate||1);
    h+='<div class="sec"><h3>2 · Paid by the piece</h3><p>'+esc(P.intro)+'</p><div class="sliders">'+
      (P.options.length>1?'<label class="sl">'+esc(P.optLabel||'What is sold')+': <select data-opt>'+P.options.map(function(x,i){return '<option value="'+i+'"'+(i===st.opt?' selected':'')+'>'+esc(x.label)+'</option>'}).join('')+'</select></label>':'')+
      '<p class="muted" style="font-size:14px">'+esc(o.text)+(o.src?' <small>Source: '+srcLink(o)+'</small>':'')+(o.mark==='care'?' <span class="pill care">read with care</span>':o.mark==='yours'?' <span class="pill care">your estimate</span>':'')+'</p>'+
      '<label>Price for one '+esc(P.unit)+': <b>'+P.cur+fmt(st.price,2)+'</b><input type="range" min="'+P.price.min+'" max="'+P.price.max+'" step="'+P.price.step+'" value="'+st.price+'" data-nf="price"></label>'+
      '<label>'+esc(P.pace.label)+': <b>'+fmt(st.pace,2)+'</b><input type="range" min="'+P.pace.min+'" max="'+P.pace.max+'" step="'+P.pace.step+'" value="'+st.pace+'" data-nf="pace"></label><p class="muted" style="font-size:14px">'+esc(P.pace.note)+'</p>'+
      '<label>Hours of work a day: <b>'+st.hrs+'</b><input type="range" min="1" max="14" step="1" value="'+st.hrs+'" data-nf="hrs"></label>'+
      (P.cost?'<label>'+esc(P.cost.label)+': <b>'+P.cur+fmt(st.cost)+'</b><input type="range" min="'+P.cost.min+'" max="'+P.cost.max+'" step="'+P.cost.step+'" value="'+st.cost+'" data-nf="cost"></label><p class="muted" style="font-size:14px">'+esc(P.cost.note)+(P.cost.src?' <small>Source: '+srcLink(P.cost)+'</small>':'')+'</p>':'')+
      '</div><p class="fsum">That is <b>'+P.cur+fmt(perHour,2)+' an hour</b>, '+P.cur+fmt(day)+' a day, about <b>'+P.cur+fmt(mon)+'</b> a month of '+(P.days||26)+' working days (our arithmetic). '+
      (P.minHour?'The minimum wage works out to '+P.cur+fmt(P.minHour,2)+' an hour ('+esc(P.minText)+'). '+(perHour>=P.minHour?'At this pace and price the work beats the minimum, on the days it happens.':(P.pace.inv?'To reach it, one '+esc(P.unit)+' would have to take no more than <b>'+fmt(st.price/(P.minHour||1),1)+' hours</b>, or sell for <b>'+P.cur+fmt(needPrice)+'</b>.':'To reach it you would need <b>'+fmt(need,1)+' '+esc(P.units)+' an hour</b>, or a price of <b>'+P.cur+fmt(needPrice,2)+'</b> each.')):'')+'</p>'+
      '<p class="muted">'+esc(P.after)+'</p></div>';
    // ---- part 3: a month
    var daily=st.monthly/(M.days||26),denDay=19.29*8,bank=6,lostI=0,lostW=0,lostC=0,rows=[];
    EV.forEach(function(e,i){if(!st.ev[i])return;var d=e.days;lostI+=d*daily;lostC+=d*denDay;var w=0,how;
      if(e.hfwa){var use=Math.min(bank,d);bank-=use;var rest=d-use;w=rest*denDay*(e.famli?0.1:1);how=use?'Colorado paid sick leave covers '+use+' day'+(use>1?'s':'')+(rest?(e.famli?'; FAMLI pays about 90% of the rest':'; the rest is unpaid'):''):(e.famli?'Paid sick leave is used up; FAMLI pays about 90%':'Paid sick leave is used up: unpaid')}
      else{w=d*denDay;how=e.w2}
      lostW+=w;rows.push('<li><b>'+esc(e.label)+'</b>. Here: '+M.cur+fmt(d*daily)+' gone. Denver payslip job: '+esc(how)+'. Denver cash work: gone.</li>')});
    var denMon=denDay*26,sh=[['here',c.hereLabel,lostI/st.monthly],['w2','A Denver job with a payslip, at the minimum',lostW/denMon],['cash','Cash or day work in Denver, at the minimum',lostC/denMon]];
    h+='<div class="sec"><h3>3 · A month with no floor</h3><p>'+esc(M.intro)+'</p><div class="sliders"><label>A month of pay here: <b>'+M.cur+fmt(st.monthly)+'</b><input type="range" min="'+M.pay.min+'" max="'+M.pay.max+'" step="'+M.pay.step+'" value="'+st.monthly+'" data-nf="monthly"></label>'+
      '<p class="muted" style="font-size:14px">'+esc(M.pay.text)+' <small>Source: '+srcLink(M.pay)+'</small>'+(M.pay.mark==='care'?' <span class="pill care">read with care</span>':'')+' That is about '+M.cur+fmt(daily)+' for each of '+(M.days||26)+' working days (our arithmetic).</p></div>'+
      '<p><b>What happens this month?</b></p><div class="wq">'+EV.map(function(e,i){return '<button data-ev="'+i+'" class="'+(st.ev[i]?'on':'')+'">'+esc(e.label)+'</button>'}).join(' ')+'</div>'+
      sh.map(function(x){return '<div class="fam"><h4>'+esc(x[1])+'</h4><div class="stack hw"><span class="sg gap" style="width:'+Math.min(100,x[2]*100)+'%"></span></div><p class="fsum"><b>'+fmt(x[2]*100)+'%</b> of the month\'s pay lost.</p></div>'}).join('')+
      (rows.length?'<ul class="cus">'+rows.join('')+'</ul>':'<p class="muted">Pick what happens to see who still gets paid.</p>')+
      '<p class="muted" style="font-size:14px">Denver: '+esc(M.denNote)+' <small>Source: '+srcLink(M.den)+'</small></p>'+
      '<p><b>What families here do instead.</b> '+esc(c.doing.text)+' <small>Source: '+esc(c.doing.src)+'</small></p></div>';
    box.innerHTML=h;
    box.querySelectorAll('[data-g]').forEach(function(b){b.onclick=function(){st.g[b.dataset.g]=b.dataset.v==='1';draw()}});
    var sb=box.querySelector('[data-show]');if(sb)sb.onclick=function(){st.shown=true;draw()};
    var so=box.querySelector('[data-opt]');if(so)so.onchange=function(){st.opt=+so.value;st.price=P.options[st.opt].price;draw();box.querySelector('[data-opt]').focus()};
    box.querySelectorAll('[data-nf]').forEach(function(r){r.oninput=function(){st[r.dataset.nf]=+r.value;draw();box.querySelector('[data-nf="'+r.dataset.nf+'"]').focus()}});
    box.querySelectorAll('[data-ev]').forEach(function(b){b.onclick=function(){st.ev[b.dataset.ev]=!st.ev[b.dataset.ev];draw();box.querySelector('[data-ev="'+b.dataset.ev+'"]').focus()}})}
  draw()}

function loanCost(t,c,box){var start=function(d){return JSON.parse(JSON.stringify((d&&d.start)||{papers:true}))},st={dv:false,amt:c.amount,g:start(c)};
  function pct(n){return Number(n).toLocaleString('en-US',{maximumFractionDigits:2})}
  function rateText(o){return o.rateText||(o.monthly!=null?'about '+pct(o.monthly*100)+'% a month':o.rate===0?'no interest':pct(o.rate*100)+'% a year')}
  function draw(){var dv=st.dv&&c.denver,opts=dv?c.denver.options:c.options,gates=dv?c.denver.gates:c.gates,cur=dv?c.denver.currency:(t.currency||''),res=[],max=1;
    opts.forEach(function(o){var n=o.months||c.months,ok=o.needs.every(function(g){return st.g[g]}),size=(o.maxAmt&&st.amt>o.maxAmt)?'Lends at most '+cur+fmt(o.maxAmt)+'.':(o.minAmt&&st.amt<o.minAmt)?'Won\'t lend less than '+cur+fmt(o.minAmt)+'.':'',
      r=o.monthly!=null?o.monthly:o.apr?o.rate/12:Math.pow(1+o.rate,1/12)-1,pay=r?st.amt*r/(1-Math.pow(1+r,-n)):st.amt/n,tot=pay*n;if(o.capTotal)tot=Math.min(tot,st.amt*(1+o.capTotal));
      res.push({o:o,n:n,ok:ok&&!size,size:size,need:!ok,tot:tot,int:tot-st.amt});if(ok&&!size)max=Math.max(max,tot)});
    box.innerHTML='<div class="sec"><div class="sort"><button data-dv="0" class="'+(!st.dv?'on':'')+'">'+esc(t.short)+'</button>'+(c.denver?'<button data-dv="1" class="'+(st.dv?'on':'')+'">Switch to Denver</button>':'')+'</div>'+
     '<div class="sliders"><label>How much: <b>'+cur+fmt(st.amt)+'</b><input type="range" min="'+(dv?(c.denver.min||100):c.min)+'" max="'+(dv?(c.denver.max||3000):c.max)+'" step="'+(dv?(c.denver.step||50):c.step)+'" value="'+st.amt+'" data-amt></label><p class="muted" style="font-size:14px">Paid back in equal monthly payments: '+c.months+' months unless a lender sets its own term.</p></div>'+
     '<p class="kick">What this family has</p>'+gates.map(function(g){return '<label class="chk"><input type="checkbox" data-g="'+g.id+'"'+(st.g[g.id]?' checked':'')+'> '+esc(g.label)+'</label>'}).join('')+'</div>'+
     '<div class="sec">'+res.map(function(r){var o=r.o;return '<div class="loan'+(r.ok?'':' off')+'"><div class="lt"><b>'+esc(o.label)+'</b> · '+rateText(o)+(o.months?' · '+o.months+' months':'')+'<br><small>'+esc(o.src)+'</small>'+(o.wait?'<br><small><b>The wait:</b> '+esc(o.wait)+'</small>':'')+'</div>'+
       (r.ok?'<div class="bar"><span class="sg sav" style="width:'+(st.amt/max*100)+'%"></span><span class="sg int" style="width:'+(r.int/max*100)+'%"></span></div><div class="lt">Pays back <b>'+cur+fmt(r.tot)+'</b>: '+cur+fmt(r.int)+' in interest and fees</div>':
        '<div class="lt muted">'+(r.need?'Not open to this family. Needs: '+o.needs.map(function(g){return (gates.filter(function(x){return x.id===g})[0]||{label:g}).label.replace(/^Has /,'').replace(/^Belongs/,'belongs').replace(/^Can /,'can ').replace(/^Owns /,'owns ').replace(/^Is /,'is ')}).join(' and ')+'.':'')+(r.size?' '+r.size:'')+'</div>')+'</div>'}).join('')+
     '<p class="legend"><span class="sg sav"></span> the loan <span class="sg int"></span> interest and fees</p></div>';
    box.querySelectorAll('[data-dv]').forEach(function(b){b.onclick=function(){st.dv=b.dataset.dv==='1';st.amt=st.dv?c.denver.amount:c.amount;st.g=start(st.dv?c.denver:c);draw()}});
    box.querySelectorAll('[data-g]').forEach(function(b){b.onchange=function(){st.g[b.dataset.g]=b.checked;draw()}});
    var a=box.querySelector('[data-amt]');a.oninput=function(){st.amt=+a.value;draw();box.querySelector('[data-amt]').focus()}}
  draw()}

/* ---------- before / after / faith / sources ---------- */
/* ---------- pictures: one comparison per barrier, guess first (data in pictures.js) ---------- */
var PICS=window.PICS||{};
function bare(s){return String(s||'').replace(/\*/g,'')}
function cap(s){s=String(s||'');return s.charAt(0).toUpperCase()+s.slice(1)}
function first(s){s=bare(s).replace(/✅|⚠️?/g,'').replace(/\(\s*[;,]?\s*\)/g,'').replace(/\s+\)/g,')').replace(/\(\s+/g,'(').replace(/\s{2,}/g,' ');var m=s.match(/^(.{40,}?[a-z\)\d]{2,}[.!?])(?=\s+[A-Z“*(]|\s*$)/);return m?m[1]:s}
function picsOf(t,i){var b=t.barriers[i];return b?((PICS[t.id]||{})[i+1]||[]).filter(function(p){return bare(b.title).indexOf(bare(p.b))===0}):[]}
function allPics(t){var out=[];t.barriers.forEach(function(b,i){picsOf(t,i).forEach(function(p,k){out.push({bi:i,k:k,p:p})})});
  var L=out.filter(function(x){return x.p.lead})[0];if(L){out.splice(out.indexOf(L),1);out.unshift(L)}return out}
function dec(p){var d=0;p.rows.forEach(function(r){var s=String(r[1]),i=s.indexOf('.');if(i>=0)d=Math.max(d,s.length-i-1)});if(p.pre&&d===1)d=2;return Math.min(d,2)}
function val(p,v,d){var s=fmt(v,d==null?dec(p):d);return p.pre?p.u+s:s+(p.u||'')}
function nice(x){var e=Math.pow(10,Math.floor(Math.log(x)/Math.LN10)),m=x/e,S=[1,1.5,2,2.5,3,4,5,6,8,10],i=0;while(S[i]<m-1e-9)i++;return S[i]*e}
function axis(p){var mx=Math.max.apply(null,p.rows.map(function(r){return r[1]}));
  if(p.k==='dots')return p.of||100;if(p.u==='%'&&mx>40&&mx<=100)return 100;return nice(mx*1.15)}
function gstep(p,ax){if(p.k==='dots')return 1;var d=dec(p),s=nice(ax/200);return d===0?Math.max(1,Math.round(s)):s}
function dgrid(tot,n,ghost,mark){var s='';for(var i=0;i<tot;i++)s+='<i class="'+(i<n?'on':'')+(mark!=null&&i===mark-1?' gm':'')+'"></i>';return '<div class="dgrid'+(tot!==100?' few':'')+'">'+s+'</div>'}
var SEG=['var(--rj)','#1565c0','#2e7d32','#d08a2c','#6a1b9a'];
function picSrc(t,b,p,inBar){var out=[];p.s.forEach(function(s){var x;
    if(s==='d')x='Denver and Colorado figures: '+(inBar?'see “Is there something like this in Denver?” on this page.':'see the Denver note on the barrier page.');
    else if(typeof s==='object')x=esc(s.t)+' '+(s.mark==='care'?'<span class="pill care" title="Not double-checked against the original source">read with care</span>':'<span class="pill ok">checked</span>')+(s.u?' · <a href="'+esc(s.u)+'" target="_blank" rel="noopener">Check it yourself</a>':'');
    else if(s.indexOf('m:')===0){var mk=M[s.slice(2)];if(!mk)return;x='Denver and U.S. figures: <a href="#denver-mirror/'+esc(s.slice(2))+'">'+esc(mk.title)+'</a>'}
    else{var n=b.numbers[+s.slice(1)];if(!n)return;var u=n.url||srcUrl(t,n.src);
      x=(n.src?md(n.src):'This barrier’s number list')+' '+(n.mark==='care'?'<span class="pill care" title="Not double-checked against the original source">read with care</span>':'<span class="pill ok">checked</span>')+(u?' · <a href="'+esc(u)+'" target="_blank" rel="noopener">Check it yourself</a>':'')}
    if(out.indexOf(x)<0)out.push(x)});
  var named=out.filter(function(x){return x.indexOf('This barrier’s number list')!==0});if(named.length)out=named;
  return '<div class="psrc"><b>Source:</b> '+out.join('<br>')+'</div>'}
/* g: '' = not shown yet, '-' = shown without a guess, a number = the guess */
function picHTML(t,bi,k,p,g,inBar){
  var b=t.barriers[bi],ax=axis(p),d=dec(p),xi=-1;p.rows.forEach(function(r,i){if(r[2]==='x')xi=i});
  var canGuess=xi>=0&&p.k!=='split',open=!canGuess||g!=='',gn=g!==''&&g!=='-'?+g:null,id=t.id+':'+(bi+1)+':'+k;
  var h='<figure class="pic k-'+p.k+(open?' open':'')+'" data-pic="'+id+'"><figcaption>'+md(p.t)+'</figcaption>';
  if(p.k==='split'){var sum=p.rows.reduce(function(a,r){return a+r[1]},0),rows=p.rows.slice();if(sum<99.5)rows.push(['Not listed here',Math.round((100-sum)*10)/10,'o']);
    h+='<div class="split" role="img" aria-label="'+esc(rows.map(function(r){return r[0]+' '+r[1]+'%'}).join(', '))+'">'+rows.map(function(r,i){return '<span style="width:'+r[1]+'%;background:'+(r[2]==='o'?'var(--line)':SEG[i%SEG.length])+'"></span>'}).join('')+'</div>'+
      '<ul class="sleg">'+rows.map(function(r,i){return '<li><i style="background:'+(r[2]==='o'?'var(--line)':SEG[i%SEG.length])+'"></i><b>'+val(p,r[1],r[2]==='o'?1:null)+'</b> '+esc(r[0])+'</li>'}).join('')+'</ul>';
  }else{
    h+='<div class="prs">'+p.rows.map(function(r,i){var me=i===xi,hid=me&&!open,tot=p.of||100;
      return '<div class="pr'+(me?' hi':'')+(r[2]==='h'||r[2]==='u'?' home':'')+'"><div class="pl">'+esc(r[0])+(r[2]==='h'?' <span class="tag">home</span>':r[2]==='u'?' <span class="tag">U.S.</span>':'')+'</div>'+
        (p.k==='dots'?'<div class="pd">'+dgrid(tot,hid?0:Math.round(r[1]),0,me&&open?gn:null)+'<b class="pval">'+(hid?'?':val(p,r[1],d)+(p.of?' of '+p.of:''))+'</b></div>'
          :'<div class="pt"><span class="pb" style="width:'+(hid?0:r[1]/ax*100)+'%"></span>'+(hid?'<span class="pb ghost" style="width:0%"></span>':'')+(me&&open&&gn!=null?'<i class="gm" style="left:'+Math.min(100,gn/ax*100)+'%"></i>':'')+'<b class="pval">'+(hid?'?':val(p,r[1],d))+'</b></div>')+
        (hid?'<div class="pg"><label><span>Drag to guess: <b data-gv>?</b></span><input type="range" min="0" max="'+ax+'" step="'+gstep(p,ax)+'" value="0" aria-label="Your guess for '+esc(r[0])+'"></label><button class="btn" data-show>Show it</button></div>':'')+'</div>'}).join('')+'</div>';
  }
  if(open)h+='<p class="psay">'+md(p.say)+'</p>'+
    (gn!=null?'<p class="pgs">Your guess: <b>'+val(p,gn,d)+'</b>. The number: <b>'+val(p,p.rows[xi][1],d)+'</b>. <button class="linkish" data-again>Guess again</button></p>':'')+picSrc(t,b,p,inBar);
  return h+'</figure>'}
function wirePics(root,t,inBar){root.querySelectorAll('figure[data-pic]').forEach(function(f){
  var a=f.dataset.pic.split(':'),bi=+a[1]-1,k=+a[2],p=picsOf(t,bi)[k];if(!p)return;var ax=axis(p),r=f.querySelector('input[type=range]'),moved=false;
  function swap(g,from){var tmp=document.createElement('div');tmp.innerHTML=picHTML(t,bi,k,p,g,inBar);var nf=tmp.firstChild;f.parentNode.replaceChild(nf,f);
    var hb=nf.querySelector('.hi .pb');if(hb&&from!=null&&window.requestAnimationFrame){var w=hb.style.width;hb.style.width=from+'%';requestAnimationFrame(function(){requestAnimationFrame(function(){hb.style.width=w})})}
    wirePics(nf.parentNode,t,inBar)}
  if(r){r.oninput=function(){moved=true;var g=+r.value;f.querySelector('[data-gv]').textContent=val(p,g)+(p.of?' of '+p.of:'');
      var gb=f.querySelector('.pb.ghost');if(gb)gb.style.width=(g/ax*100)+'%';
      f.querySelectorAll('.hi .dgrid i').forEach(function(x,i){x.className=i<g?'gh':''})};
    f.querySelector('[data-show]').onclick=function(){var g=moved?String(+r.value):'-';store('pic:'+f.dataset.pic,g);swap(g,moved?+r.value/ax*100:0)}}
  var ag=f.querySelector('[data-again]');if(ag)ag.onclick=function(){store('pic:'+f.dataset.pic,'');swap('',null)}})}
function picsHTML(t,i,inBar){return picsOf(t,i).map(function(p,k){return picHTML(t,i,k,p,store('pic:'+t.id+':'+(i+1)+':'+k),inBar)}).join('')}

/* ---------- Walk it: a few months beside one family, one choice at a time ----------
   Built from the trip's One bad week data (labs/<id>.json): the same rules, prices and sources, lived in order instead of read off a chart.
   Never a game: no score, no winning. One box is one week of that family's own pay. */
var WALK={};
function obwOf(t){var I=t.interactive||{};for(var k in I)if(I[k].kind==='OneBadWeek')return {k:k,c:I[k]};return null}
function walkFam(c){var F=c.families,pick=function(id){return F.filter(function(f){return f.id===id})[0]};return pick('there')||pick('informal')||pick('lowwage')||F[0]}
function wkTxt(n){n=Math.round(n*10)/10;return fmt(n,n%1?1:0)+(n===1?' week':' weeks')}
function lendersOf(f){return (f.loanOptions||[{label:'The lender this family can reach',rate:f.loanRate,note:f.loanNote}]).concat([{label:'No one will lend',none:true,note:'Then the bills go unpaid: the rent, the light, the next visit to a doctor.'}])}
function wcalc(f,s,sav,L,ins){var lb=(f.leaveBy||{})[s.id],lw=lb?lb[0]:f.leaveWeeks,ls=lb?lb[1]:f.leaveShare,lost=f.fixedIncome?0:s.weeks,leave=Math.min(lost,lw)*ls,need=lost-leave+s.extra;
  if(ins)return {need:lost+s.extra,leave:0,sav:0,gap:0,int:0,ins:true,lost:lost};
  var fs=Math.min(sav,need),gap=Math.max(0,need-fs),it=!L||L.none||(L.rate==null&&L.monthly==null)?0:L.monthly!=null?gap*L.monthly*6:gap*(Math.pow(1+L.rate,0.5)-1);
  return {need:lost+s.extra,leave:leave,sav:fs,gap:gap,int:it,lost:lost,none:!!(L&&L.none)}}
function boxes(n,cls){var s='',f=Math.floor(n+1e-9),r=n-f;for(var i=0;i<f;i++)s+='<i class="wk '+cls+'"></i>';if(r>0.04)s+='<i class="wk part"><b class="'+cls+'" style="width:'+Math.round(r*100)+'%"></b></i>';return s}
/* show: {leave,sav,lend} = which answers the student has asked for so far */
function calHTML(r,show,label){var lv=show.leave?r.leave:0,sv=show.sav?r.sav:0,hole=Math.max(0,r.need-lv-sv);
  return '<div class="cal" role="img" aria-label="'+esc(label||'')+': '+wkTxt(r.need)+' of pay needed; '+wkTxt(lv)+' paid by the job; '+wkTxt(sv)+' from savings; '+wkTxt(hole)+' short'+(show.lend&&r.int?'; '+wkTxt(r.int)+' more in interest':'')+'">'+
   (r.ins?'<span class="calins">Life insurance pays</span>':boxes(lv,'leave')+boxes(sv,'sav')+boxes(hole,show.lend&&!r.none?'lent':'hole')+(show.lend?boxes(r.int,'intr'):''))+'</div>'}
function sumTxt(r){return r.ins?'Life insurance pays. They do not have to borrow.':r.gap>0&&r.none?'They are short <b>'+wkTxt(r.gap)+'</b> of pay, and no one will lend.':r.gap>0?'They borrow <b>'+wkTxt(r.gap)+'</b> of pay and pay back <b>'+wkTxt(r.int)+'</b> more in interest over six months.':'They get through without borrowing.'}
var WLEG='<p class="legend wleg"><i class="wk leave"></i> the job keeps paying <i class="wk sav"></i> savings <i class="wk hole"></i> nothing there <i class="wk lent"></i> borrowed <i class="wk intr"></i> interest</p>';
function walk(t,p){var o=obwOf(t);if(!o){over(t,p);return}
  var c=o.c,f=walkFam(c),others=c.families.filter(function(x){return x!==f&&!x.mine}),L=lendersOf(f);
  var st=WALK[t.id]=WALK[t.id]||{step:0,shock:null,asked:{},sav:f.savings||0,lender:null};
  function go(n){st.step=n;draw();var top=$('#walk-top',p);if(top&&top.scrollIntoView)top.scrollIntoView({block:'start'})}
  function draw(){var s=c.shocks.filter(function(x){return x.id===st.shock})[0],death=s&&s.id==='death',h='';
    var prog='<div class="steps wsteps" aria-hidden="true">'+[0,1,2,3,4].map(function(k){return '<a class="'+(k===st.step?'on':k<st.step?'done':'')+'"></a>'}).join('')+'</div>';
    if(st.step===0)h='<h3 style="margin-top:0">Walk a few months beside one family</h3><div class="oneday wfam">'+esc(f.label)+(f.incomeNote?'<span>'+esc(f.incomeNote)+'</span>':'')+'</div>'+
      '<p>You will make the choices this family has to make. Nothing that happens is invented: each rule and price comes from a source.</p><p><button class="btn" data-go="1">Begin</button></p>';
    else if(st.step===1)h='<p class="kick">'+esc(f.label)+'</p><h3 style="margin-top:0">Something happens. Choose one.</h3><div class="wchoices">'+c.shocks.map(function(x){return '<button data-shock="'+x.id+'">'+esc(x.label)+'</button>'}).join('')+'</div>';
    else if(st.step===2){var r=wcalc(f,s,st.sav,null,death&&st.asked.ins&&f.lifeInsLikely),all=st.asked.job&&st.asked.sav&&st.asked.doc&&(!death||st.asked.ins),hole=Math.max(0,r.need-(st.asked.job?r.leave:0)-(st.asked.sav?r.sav:0));
      var lb=(f.leaveBy||{})[s.id],lw=lb?lb[0]:f.leaveWeeks;
      h='<p class="kick">'+esc(f.label)+'</p><h3 style="margin-top:0">'+esc(s.label)+'</h3>'+
       '<p>'+(r.lost?'<b>'+wkTxt(r.lost)+'</b> without work':'No work is lost')+(s.extra?(r.lost?', and ':', but ')+'<b>'+wkTxt(s.extra)+'</b> of pay in new costs':'')+'. One box is one week of this family’s pay.</p>'+
       calHTML(r,{leave:st.asked.job,sav:st.asked.sav},f.label)+WLEG+
       '<p><b>What is there to catch them? Ask.</b></p><div class="asks">'+
        [['job','Does the job keep paying?',(f.fixedIncome?esc(f.incomeNote||'Their income is fixed.')+' ':(r.leave>0?'Yes, for part of it: about <b>'+wkTxt(r.leave)+'</b> of pay. ':lw>0?'There is leave, but it does not cover this. ':'<b>No.</b> ')) +esc(f.leaveNote||'')],
         ['sav','Is there anything saved?','Say they have <b>'+wkTxt(st.sav)+'</b> of pay saved. This one is an example, not data: change it. <span class="pm"><button data-sav="-1" aria-label="One week less saved"'+(st.sav<=0?' disabled':'')+'>−</button><button data-sav="1" aria-label="One week more saved">+</button></span>'],
         ['doc','Who pays the doctor?',esc(f.health||'We have not found a sourced answer yet.')]].concat(death?[['ins','Is there life insurance?',(f.lifeInsLikely?'Probably. ':'Probably not. ')+esc(f.lifeInsNote||'')]]:[]).map(function(a){
           return st.asked[a[0]]?'<div class="ask open"><b>'+a[1]+'</b><p>'+a[2]+'</p></div>':'<button class="ask" data-ask="'+a[0]+'">'+a[1]+'</button>'}).join('')+'</div>'+
       (all?'<p class="psay">'+(r.ins?'Life insurance pays.':hole>0?'What is left is a hole: '+wkTxt(hole)+' of pay.':'They get through without borrowing.')+'</p><p><button class="btn" data-go="'+(hole>0&&!r.ins?3:4)+'">'+(hole>0&&!r.ins?'The hole has to be filled →':'The same thing, somewhere else →')+'</button></p>':'<p class="muted">Ask all '+(death?'four':'three')+' to go on.</p>')}
    else if(st.step===3){var Lx=st.lender==null?null:L[st.lender],r3=wcalc(f,s,st.sav,Lx,false);
      h='<p class="kick">'+esc(s.label)+'</p><h3 style="margin-top:0">The hole has to be borrowed. Who will lend '+wkTxt(r3.gap)+' of pay?</h3>'+
       '<div class="wchoices lend">'+L.map(function(x,i){return '<button data-lend="'+i+'" class="'+(i===st.lender?'on':'')+'"><b>'+esc(x.label)+'</b><span>'+esc(x.note||'')+'</span></button>'}).join('')+'</div>'+
       (Lx?calHTML(r3,{leave:1,sav:1,lend:1},f.label)+WLEG+'<p class="psay">'+sumTxt(r3)+'</p>'+(Lx.none?'':'<p class="muted">The interest boxes are weeks of work that go to the lender.</p>')+'<p><button class="btn" data-go="4">The same thing, somewhere else →</button></p>':'')}
    else{var Lm=st.lender==null?null:L[st.lender],mine=wcalc(f,s,st.sav,Lm,death&&f.lifeInsLikely),rows=[[f,mine]].concat(others.map(function(g){var Lg=g.loanOptions?g.loanOptions[0]:{rate:g.loanRate,note:g.loanNote};return [g,wcalc(g,s,g.savings||0,Lg,death&&g.lifeInsLikely)]}));
      h='<p class="kick">'+esc(s.label)+'</p><h3 style="margin-top:0">The same thing, somewhere else</h3><p>The same event lands on each family below. One box is one week of that family’s own pay.</p>'+
       rows.map(function(x,i){var g=x[0];return '<div class="fam'+(i===0?' walked':'')+'"><h4>'+esc(g.label)+'</h4>'+calHTML(x[1],{leave:1,sav:1,lend:1},g.label)+'<p class="fsum">'+sumTxt(x[1])+'</p><ul class="cus"><li>'+esc(g.leaveNote||'')+'</li><li>'+esc(g.health||'')+'</li></ul></div>'}).join('')+WLEG+
       '<p class="psay">The event was the same. What each family had under them was not.</p>'+
       '<p class="muted">Savings here are examples. The leave, health and loan rules are real, with sources in the <a href="#'+t.id+'/labs/'+o.k+'">One bad week lab</a>, where you can change every number and add a family like yours.</p>'+
       answerBox(t.id+':walk','Which moment in this walk would you most want to change? Who would have to decide it?')+copyBtn('walk')+
       '<p class="seenav"><button class="btn ghost" data-again>Walk it again with something else</button> <a class="btn" href="#'+t.id+'/bar">Who decided these rules? →</a></p>'}
    p.innerHTML='<div id="walk-top"></div>'+prog+'<div class="frame">'+h+'</div>';
    p.querySelectorAll('[data-go]').forEach(function(b){b.onclick=function(){go(+b.dataset.go)}});
    p.querySelectorAll('[data-shock]').forEach(function(b){b.onclick=function(){st.shock=b.dataset.shock;st.asked={};st.lender=null;go(2)}});
    p.querySelectorAll('[data-ask]').forEach(function(b){b.onclick=function(){st.asked[b.dataset.ask]=1;draw()}});
    p.querySelectorAll('[data-sav]').forEach(function(b){b.onclick=function(){st.sav=Math.max(0,Math.min(26,st.sav+(+b.dataset.sav)));draw()}});
    p.querySelectorAll('[data-lend]').forEach(function(b){b.onclick=function(){st.lender=+b.dataset.lend;draw()}});
    var ag=p.querySelector('[data-again]');if(ag)ag.onclick=function(){st.shock=null;st.asked={};st.lender=null;go(1)};
    wireAnswers(p);wireCopy(p,pname(t,'Walk it'))}
  draw()}

/* ---------- See it: the pictures one at a time ---------- */
function see(t,p,sub){var F=allPics(t);if(!F.length){over(t,p);return}
  var set=null;if(sub&&typeof sub==='object'){if(ct(t)){var G=[];String(sub.ids||'').split('-').forEach(function(id){var q=id.split('.'),m=F.filter(function(x){return x.bi===+q[0]-1&&x.k===+q[1]-1})[0];if(m)G.push(m)});if(G.length){set=sub.ids;F=G}}sub=sub.at}
  var base='#'+t.id+'/see/'+(set?'set/'+set+'/':'');
  var i=sub==null?0:Math.max(0,Math.min(F.length,sub));
  var steps='<div class="steps" role="navigation" aria-label="Pictures">'+F.map(function(x,k){return '<a href="'+base+(k+1)+'" class="'+(k===i?'on':k<i?'done':'')+'" aria-label="Picture '+(k+1)+'"'+(k===i?' aria-current="step"':'')+'></a>'}).join('')+
    '<a href="'+base+(F.length+1)+'" class="end'+(i===F.length?' on':'')+'" aria-label="All of it at once"></a></div>';
  if(i<F.length){var x=F[i],b=t.barriers[x.bi];
    p.innerHTML=(i===0?'<p class="lede">The numbers behind the family you just walked beside. Every bar and dot stands for real people, their neighbors. Guess first, then look.</p>':'')+steps+
     '<div class="frame"><p class="kick">Picture '+(i+1)+' of '+F.length+'</p><h3 style="margin-top:0">'+md(b.title)+'</h3>'+
     (b.oneDay?'<div class="oneday"><b>Picture this:</b> '+md(cap(b.oneDay))+'</div>':b.plain?'<p>'+md(first(b.plain))+'</p>':'')+
     picHTML(t,x.bi,x.k,x.p,store('pic:'+t.id+':'+(x.bi+1)+':'+x.k),false)+
     '<p class="seenav"><a class="btn ghost" href="#'+t.id+'/bar/'+(x.bi+1)+'">Why is it like this?</a> <a class="btn" href="'+base+(i+2)+'">'+(i<F.length-1?'Next picture →':set?'Finish →':'All of it at once →')+'</a></p>'+(ct(t)?'<p><button class="btn ghost" data-seecopy>Copy my guess</button> <span class="muted" data-seecopied></span></p>':'')+'</div>';
    wirePics(p,t,false);
    var sc=p.querySelector('[data-seecopy]');if(sc)sc.onclick=function(){copyText(pname(t,'See it')+'\n\n'+guessLine(t,x),p.querySelector('[data-seecopied]'))}}
  else if(set)p.innerHTML=steps+'<div class="frame"><p class="kick">'+F.length+' picture'+(F.length>1?'s':'')+'</p><h3 style="margin-top:0">Your guesses</h3>'+F.map(function(x){return '<p data-copyline>'+esc(guessLine(t,x))+'</p>'}).join('')+
     '<p class="muted">Your guesses stay on this device, so you can come back to them after the trip.</p>'+copyBtn('see')+'</div>';
  else p.innerHTML=steps+'<div class="frame"><p class="kick">All '+F.length+' pictures</p><h3 style="margin-top:0">All of it at once</h3>'+
     (t.web?'<div class="claim">'+md(t.web)+'</div>':'')+
     '<p>No picture here is the whole story of anyone you will meet. Two questions are left: why it is like this, and what would actually help.</p>'+
     '<p class="seenav"><a class="btn ghost" href="#'+t.id+'/bar">Why is it like this? →</a>'+(pre(t)?'':' <a class="btn" href="#'+t.id+'/act">What would actually help? →</a>')+'</p>'+
     (ct(t)?'<h3>Your guesses</h3>'+F.map(function(x){return '<p data-copyline>'+esc(guessLine(t,x))+'</p>'}).join('')+copyBtn('see'):'')+'</div>'}

/* ---------- Respond: help today, change the rule, stand with ---------- */
var LANES=[['help','Help today','Meet the need in front of you.'],['rule','Change the rule','Change the law, price or system that makes it hard for everyone.'],['with','Stand with','Back the local people already working on it, and follow their lead.']];
function hrs(t,key){var s=store('hrs:'+t.id+':'+key).split(',').map(Number);return s.length===3&&!s.some(isNaN)?s:[0,0,0]}
function hoursHTML(t,key,ask,why){var v=hrs(t,key),left=10-v[0]-v[1]-v[2];
  return '<div class="act3" data-hrs="'+key+'"><p>'+ask+' Tap <b>+</b> to place your <b>10 blocks of time</b>.</p><div class="lanes">'+LANES.map(function(L,k){var bl='';for(var j=0;j<v[k];j++)bl+='<i></i>';
     return '<div class="lane '+L[0]+'"><b>'+L[1]+'</b><span>'+L[2]+'</span><div class="blk" role="img" aria-label="'+v[k]+' blocks">'+bl+'</div>'+
      '<div class="pm"><button data-m="'+k+'" aria-label="One less for '+L[1]+'"'+(v[k]<=0?' disabled':'')+'>−</button><b>'+v[k]+'</b><button data-p="'+k+'" aria-label="One more for '+L[1]+'"'+(left<=0?' disabled':'')+'>+</button></div></div>'}).join('')+'</div>'+
   '<p class="muted" data-copyline>'+(left>0?left+' of 10 blocks left to place.':'My 10 blocks: help today '+v[0]+', change the rule '+v[1]+', stand with '+v[2]+'.')+'</p>'+
   (left===0&&why?answerBox(t.id+':hrswhy:'+key,why):'')+'</div>'}
function wireHours(root,t,after){root.querySelectorAll('[data-hrs]').forEach(function(box){var key=box.dataset.hrs;
  box.querySelectorAll('[data-p],[data-m]').forEach(function(b){b.onclick=function(){var v=hrs(t,key),k=+(b.dataset.p||b.dataset.m);v[k]+=b.dataset.p?1:-1;
    if(v[k]<0||v[0]+v[1]+v[2]>10)return;store('hrs:'+t.id+':'+key,v.join(','));after(key,b.dataset.p?'p':'m',k)}})})}
function mix(v,label){var s=v[0]+v[1]+v[2];return '<div class="mixrow"><span>'+esc(label)+'</span>'+(s?'<div class="mix" role="img" aria-label="'+esc(label)+': help today '+v[0]+', change the rule '+v[1]+', stand with '+v[2]+'">'+LANES.map(function(L,k){return '<i class="'+L[0]+'" style="width:'+(v[k]/s*100)+'%">'+(v[k]/s>=.12?Math.round(v[k]/s*100)+'%':'')+'</i>'}).join('')+'</div>':'<div class="mix none">not placed yet</div>')+'</div>'}
var WAYS=[['help','Help today','Someone is hungry tonight, and you bring food. The Church calls these the works of mercy.','Tomorrow, food costs what it cost today.',
   '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 26h32c0 9-7 14-16 14S8 35 8 26z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M18 20c-2-3 2-5 0-8M24 20c-2-3 2-5 0-8M30 20c-2-3 2-5 0-8" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>'],
  ['rule','Change the rule','Ask who decided what this costs here, and work to change the decision. The Church calls this justice.','It is slow, and it feeds no one tonight.',
   '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 8v32M12 40h24M10 14h28" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M10 14l-6 12a6 6 0 0012 0zM38 14l-6 12a6 6 0 0012 0z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/></svg>'],
  ['with','Stand with','People here are already working on it. Learn their names, follow their lead, and stay in it after you fly home. The Church calls this solidarity.','It asks you to stay, to give your time, and to follow instead of lead.',
   '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="16" cy="13" r="5" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="32" cy="13" r="5" fill="none" stroke="currentColor" stroke-width="3"/><path d="M6 40V30a10 10 0 0118-6 10 10 0 0118 6v10" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>']];
function respond(t,p){var th=t.theology||{readings:[]},n=0,sum=[0,0,0];
  t.barriers.forEach(function(b,i){var v=hrs(t,i);if(v[0]+v[1]+v[2]===10){n++;sum[0]+=v[0];sum[1]+=v[1];sum[2]+=v[2]}});
  var wk=hrs(t,'week'),doing=t.barriers.map(function(b,i){return b.doing?'<li><a href="#'+t.id+'/bar/'+(i+1)+'">'+md(bare(b.title).split(/ [—:] | — /)[0])+'</a><span>'+md(first(b.doing))+'</span></li>':''}).join('');
  p.innerHTML='<p class="lede">Once you see a barrier, what do you do about it? There are three kinds of response. All three are needed, and none of them can replace the others.</p>'+
   '<div class="ways">'+WAYS.map(function(w){return '<div class="way '+w[0]+'">'+w[4]+'<h3>'+w[1]+'</h3><p>'+w[2]+'</p><p class="cant"><b>What it cannot do:</b> '+w[3]+'</p></div>'}).join('')+'</div>'+
   '<div class="sec"><h3>Where does a week like yours go?</h3>'+hoursHTML(t,'week','Think about what your group will actually do this week.','')+'</div>'+
   '<div class="sec"><h3>Your week, and what you would do</h3><p class="muted">On each barrier page you place 10 blocks. They add up here.</p>'+mix(wk,'The week we have')+mix(sum,n?'What I would do, across '+n+' barrier'+(n>1?'s':''):'What I would do')+
     (ct(t)?'<p class="muted" data-copyline>The week we have: help today '+wk[0]+', change the rule '+wk[1]+', stand with '+wk[2]+'.</p><p class="muted" data-copyline>What I would do'+(n?', across '+n+' barrier'+(n>1?'s':''):'')+': help today '+sum[0]+', change the rule '+sum[1]+', stand with '+sum[2]+'.</p>':'')+
     '<p class="legend"><span class="sg lhelp"></span> help today <span class="sg lrule"></span> change the rule <span class="sg lwith"></span> stand with</p>'+
     answerBox(t.id+':act:gap','Look at the two bars. Where is the biggest gap, and what is one thing you could do from Denver about it?')+'</div>'+
   (doing?'<div class="sec"><h3>Who is already at work here</h3><p class="muted">Solidarity starts with knowing who these people are.</p><ul class="work">'+doing+'</ul></div>':'')+
   '<div class="sec"><h3>What the Church means by these words</h3><ul class="read">'+
    '<li><b>Mercy and justice are two different feet.</b> Meeting a need today and changing what causes it are both required, and neither replaces the other. <a href="https://www.usccb.org/twofeet" target="_blank" rel="noopener">U.S. bishops, Two Feet of Love in Action</a>.</li>'+
    '<li><b>Some help is a debt, not a gift.</b> When people lack what they need to live, giving it to them is first a matter of justice. <a href="https://www.vatican.va/archive/ENG0015/_INDEX.HTM" target="_blank" rel="noopener">Catechism of the Catholic Church</a>, 2443 to 2449.</li>'+
    '<li><b>Solidarity is not a feeling.</b> It is a steady decision to work for the good of everyone, because we are responsible for one another. <a href="https://www.vatican.va/content/john-paul-ii/en/encyclicals/documents/hf_jp-ii_enc_30121987_sollicitudo-rei-socialis.html" target="_blank" rel="noopener">John Paul II, Sollicitudo Rei Socialis</a>, 38; Catechism 1939 to 1942.</li>'+
    '<li><b>Solidarity goes to the causes.</b> It includes working against the structures that keep people poor. <a href="https://www.vatican.va/content/francesco/en/encyclicals/documents/papa-francesco_20201003_enciclica-fratelli-tutti.html" target="_blank" rel="noopener">Francis, Fratelli Tutti</a>, 116.</li>'+
    '<li><b>Love is still needed in a just society.</b> Building fair structures is the work of politics; no structure removes the need for someone to show up. <a href="https://www.vatican.va/content/benedict-xvi/en/encyclicals/documents/hf_ben-xvi_enc_20051225_deus-caritas-est.html" target="_blank" rel="noopener">Benedict XVI, Deus Caritas Est</a>, 28.</li></ul></div>'+
   (th.readings.length?'<div class="sec"><h3>For this place</h3><ul class="read">'+th.readings.map(function(r){return '<li>'+md(r)+'</li>'}).join('')+'</ul>'+
     (th.question?answerBox(t.id+':faith','Carry this question: '+bare(th.question)):'')+'</div>':'')+copyBtn('act');
  wireHours(p,t,function(key,dir,k){respond(t,p);wireAnswers(p);wireCopy(p,pname(t,'Respond'));var b=p.querySelector('[data-hrs="'+key+'"] [data-'+dir+'="'+k+'"]');if(b&&!b.disabled)b.focus()})}

/* Before you go: read, watch, look (t.resources; Memphis addendum 15 Dec 2026). Cards are tagged by barrier, never by site. */
function resHTML(t){var R=t.resources;if(!R)return '';
  function pl(m){return m?' <span class="pill '+(m==='care'?'care':'ok')+'">'+(m==='care'?'read with care':'checked')+'</span>':''}
  function bl(L){var a=(L||[]).map(function(n){var i=-1;t.barriers.forEach(function(b,j){if(i<0&&bare(b.title).indexOf(n)===0)i=j});return i<0?'':'<a href="#'+t.id+'/bar/'+(i+1)+'">'+esc(n)+'</a>'}).filter(Boolean);return a.length?'<p class="rbar">Helps you see: '+a.join(' · ')+'</p>':''}
  function dl(L){var a=(L||[]).map(function(x){var k=x[0],q=x[1],lk=M[k]?'<a href="#denver-mirror/'+k+'">'+esc(M[k].title)+'</a>':'';if(!lk&&!q)return '';return '<li>'+(lk?'Denver: '+lk+(q?'. ':''):'Back home: ')+(q?'<i>'+esc(q)+'</i>':'')+'</li>'}).filter(Boolean);return a.length?'<ul class="rden">'+a.join('')+'</ul>':''}
  function card(c){return '<div class="res"><p class="rkind">'+esc(c.kind)+(c.time?' · '+esc(c.time):'')+'</p><h4>'+(c.url?'<a href="'+esc(c.url)+'" target="_blank" rel="noopener">'+md(c.title)+'</a>':md(c.title))+'</h4>'+
    '<p class="muted">'+md(c.by)+pl(c.mark)+'</p><p>'+md(c.what)+'</p>'+
    (c.stories?'<ul class="rst">'+c.stories.map(function(x){return '<li><a href="'+esc(x.u)+'" target="_blank" rel="noopener">'+md(x.t)+'</a>'+pl(x.mark)+'<br><span class="muted">'+md(x.s)+'</span>'+bl(x.bars)+dl(x.d)+'</li>'}).join('')+'</ul>':'')+
    (c.care?'<p class="rcare"><b>Before you start:</b> '+md(c.care)+'</p>':'')+(c.note?'<p class="muted">'+md(c.note)+'</p>':'')+
    (c.ask?'<p><b>Think about:</b> '+md(c.ask)+'</p>':'')+bl(c.bars)+dl(c.d)+'</div>'}
  return '<h3 id="read">'+md(R.title)+'</h3><p class="lede">'+md(R.lede)+'</p>'+R.groups.map(function(g){return '<h4 class="rgrp">'+md(g.h)+'</h4><div class="rlist">'+g.items.map(card).join('')+'</div>'}).join('')}
function before(t,p,sub){
  p.innerHTML=resHTML(t)+'<h3>The fences in us</h3><p class="lede">Fences are the things in us that keep us from seeing a place and its people clearly: where we live, what we assume, what we feel, what we believe. Open each one, and check the ones that fit you.</p><div class="fences">'+
   (t.fences||[]).map(function(f,i){var k=t.id+':fence:'+i,on=store(k)==='1';return '<details class="fence'+(on?' mine':'')+'"><summary><b>'+md(f.h)+'</b></summary><p>'+md(f.text)+'</p><label class="chk"><input type="checkbox" data-fence="'+k+'" data-h="'+esc(bare(f.h))+'"'+(on?' checked':'')+'> This one is mine</label></details>'}).join('')+'</div><p class="muted" data-copyline id="fmine"></p>'+
   (t.carry||[]).map(function(c){return '<h3>'+md(c.h.replace(/\s*\(.*\)/,''))+'</h3><ul>'+c.items.map(function(i){return '<li>'+md(i)+'</li>'}).join('')+'</ul>'}).join('')+
   (t.gift?'<div class="gift" id="gift"><h3>'+md(t.gift.h)+'</h3><ul>'+t.gift.items.map(function(i){return '<li>'+md(i)+'</li>'}).join('')+'</ul></div>':'')+
   (window.ASSET_WORDS?window.ASSET_WORDS(t,answerBox):'')+
   (pre(t)?'':'<h3>Before you go</h3><p class="muted">Your answers stay on this device.</p>'+(window.BEFORE||[]).map(function(q,i){return answerBox(t.id+':before:'+i,(i+1)+'. '+q)}).join(''))+copyBtn('before');
  function mine(){var L=[];p.querySelectorAll('[data-fence]').forEach(function(c){if(c.checked)L.push(c.dataset.h)});var o=$('#fmine',p);if(o)o.textContent=L.length?'Fences I marked as mine: '+L.join('; ')+'.':''}
  p.querySelectorAll('[data-fence]').forEach(function(c){c.onchange=function(){store(c.dataset.fence,c.checked?'1':'0');c.closest('.fence').classList.toggle('mine',c.checked);mine()}});mine();
  if(t.beforeExtra)t.beforeExtra(p);
  if(sub==='gift'){var g=$('#gift',p);if(g&&g.scrollIntoView)g.scrollIntoView({block:'start'})}}
function after(t,p){
  /* a trip's own list (t.after, round 2) uses new keys, so old answers never land on a new question */
  var L=t.after?t.after.map(function(q,i){return {k:t.id+':after2:'+i,q:q.q,link:q.link}}):(window.AFTER||[]).map(function(q,i){return {k:t.id+':after:'+i,q:q}});
  p.innerHTML='<p class="lede">Do these in the first week home. Your answers stay on this device.</p>'+L.map(function(o,i){
    var a=answerBox(o.k,(i+1)+'. '+o.q)+(o.link?'<p class="muted" style="margin-top:-4px"><a href="'+esc(o.link.href)+'">'+esc(o.link.t)+' →</a></p>':'');
    return ct(t)?'<div data-piece="'+esc(pname(t,'After you return · Question '+(i+1)))+'">'+a+copy1()+'</div>':a}).join('')+
   (ct(t)?'<p class="muted">Or copy all '+(L.length===6?'six':L.length)+' at once:</p>':'')+copyBtn('after');if(t.afterExtra)t.afterExtra(p)}
function sources(t,p){p.innerHTML='<p class="lede">Every number on these pages comes from one of these. Check them yourself: newer data may exist.</p>'+
  (t.sources||[]).map(function(g){return '<h3>'+md(g.h)+'</h3><ul class="src">'+g.items.map(function(i){return '<li>'+(i.url?'<a href="'+esc(i.url)+'" target="_blank" rel="noopener">'+md(i.t)+'</a>':md(i.t))+'</li>'}).join('')+'</ul>'}).join('')+
  ((t.voices||[]).length?'<h2>Voices from the place</h2>'+t.voices.map(function(v){return '<h3>'+md(v.h)+'</h3><ul>'+v.items.map(function(i){return '<li>'+md(i)+'</li>'}).join('')+'</ul>'}).join(''):'')}

/* ---------- the shared Denver page ---------- */
function mirror(key){var app=$('#app');document.title='The same structures in Denver · Raider Immersions';
  var keys=Object.keys(M),k=M[key];
  app.innerHTML='<a class="back" href="#">← All immersions</a><p class="kick">Every trip</p><h2 style="margin-top:0">The same structures in Denver</h2>'+
   '<p class="lede">The cushions that catch a Denver family when something goes wrong, and who they miss. Every trip page links here.</p>'+
   '<div class="areas">'+keys.map(function(x){return '<a class="area-btn" href="#denver-mirror/'+x+'" aria-current="'+(x===key)+'"><b>'+esc(M[x].title)+'</b></a>'}).join('')+'</div>'+
   (k?'<div class="area" id="dm"><h3>'+esc(k.title)+'</h3>'+(k.plain?'<p class="lede">'+md(k.plain)+'</p>':'')+(k.how?'<p>'+md(k.how)+'</p>':'')+
     (k.figures.length?'<p class="kick">The numbers</p><ul class="nums">'+k.figures.map(function(f){return '<li class="num">'+md(f.text)+(f.mark==='ok'?' <span class="pill ok">checked</span>':f.mark==='care'?' <span class="pill care">read with care</span>':'')+'</li>'}).join('')+'</ul>':'')+
     (k.misses.length?'<p class="kick">Who it misses</p><ul>'+k.misses.map(function(m){return '<li>'+md(typeof m==='string'?m:m.text)+'</li>'}).join('')+'</ul>':'')+
     (k.mirrorQ?'<div class="claim"><b>Ask yourself:</b> '+md(k.mirrorQ)+'</div>':'')+
     (k.sources.length?'<p class="muted" style="font-size:14px">Sources: '+k.sources.map(function(u,i){return '<a href="'+esc(u)+'" target="_blank" rel="noopener">'+(i+1)+'</a>'}).join(' · ')+'</p>':'')+'</div>':'');
  var d=$('#dm');if(d&&d.scrollIntoView)d.scrollIntoView({block:'start'});else window.scrollTo(0,0)}

window.TRIP_ROUTE=function(h){
  if(h[0]==='denver-mirror'){mirror(h[1]);return true}
  if(h[0]==='family'&&window.FAMILY_PAGE){window.FAMILY_PAGE();return true}
  if(h[0]==='rules'&&window.RULES_PAGE){window.RULES_PAGE();return true}
  if(h[0]==='road'&&window.ROAD_PAGE){window.ROAD_PAGE();return true}
  var t=T[h[0]];if(!t||t.status!=='public')return false;
  var sub=h[2];if(h[1]==='see'&&sub==='set'){var at=parseInt(h[4],10);sub={ids:h[3]||'',at:isNaN(at)?0:Math.max(0,at-1)}}
  else if((h[1]==='bar'||h[1]==='see')&&sub!=null){sub=parseInt(sub,10)-1;if(isNaN(sub))sub=null}
  page(t,h[1],sub==null?null:sub);return true};
})();
