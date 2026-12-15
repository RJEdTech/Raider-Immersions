/* Raider Immersions: labs added in round 2 (14 Dec 2026), registered as window.LAB_KINDS so any trip can use them.
   Heard (Lab F): split a sentence you carried home into what you saw, what you were told and by whom, and what you added.
     There is no "check the number" step, ever: the lab is about attribution and about what we add, not about whether the speaker was right.
   SecondVisit (Lab H, Peru): what it takes to finish dental work after a one-day mission. Every estimated input shows the word
     "estimate" and its basis on screen. Answers stay in this browser (localStorage, imm: keys), like the rest of the site. */
(function(){'use strict';
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function md(s){return esc(s).replace(/\*\*\*(.+?)\*\*\*/g,'<b><i>$1</i></b>').replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\*(.+?)\*/g,'<i>$1</i>')}
function store(k,v){try{if(v===undefined)return localStorage.getItem('imm:'+k)||'';localStorage.setItem('imm:'+k,v)}catch(e){return ''}}
function fmt(n){return Number(n).toLocaleString('en-US',{maximumFractionDigits:0})}
function srcA(o){if(!o)return '';return '<a href="'+esc(o.u)+'" target="_blank" rel="noopener">'+esc(o.t)+'</a> <span class="pill '+(o.mark==='care'?'care':'ok')+'">'+(o.mark==='care'?'read with care':'checked')+'</span>'+(o.note?' <span class="muted">'+esc(o.note)+'</span>':'')}
function ans(k,label,rows){return '<label class="ans"><span>'+esc(label)+'</span><textarea data-k="'+esc(k)+'" rows="'+(rows||2)+'">'+esc(store(k))+'</textarea></label>'}
function wire(root){root.querySelectorAll('textarea[data-k]').forEach(function(t){t.oninput=function(){store(t.dataset.k,t.value)}})}
window.LAB_KINDS=window.LAB_KINDS||{};

/* ---------- Lab F: What you heard, and what you added ---------- */
var COLS=[['saw','What I saw'],['told','What I was told, and by whom'],['added','What I added']];
var EXAMPLE={heard:'Most families here farm their own small plots.',who:'A guide, on the bus to the school.',
  wrote:'Families here farm tiny plots, so they are all poor, and they never get to finish school.'};
function pieces(s){return String(s||'').split(/(?:[,;:.!?]+\s*|\s+(?=(?:and|but|so|because|which)\s))/i)
  .map(function(x){return x.replace(/^(and|but|so|because|which)\s+/i,'').trim()}).filter(function(x){return x.length>1})}
function marked(s,sig){var out=esc(s);(sig||[]).slice().sort(function(a,b){return b.length-a.length}).forEach(function(w){
  var rx=new RegExp('(^|[^\\w’\'])('+esc(w).replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')(?=$|[^\\w’\'])','gi');out=out.replace(rx,'$1<mark>$2</mark>')});return out}
window.LAB_KINDS.Heard=function(t,c,root){var K=t.id+':heard:';
 function sort(){try{return JSON.parse(store(K+'sort')||'{}')}catch(e){return {}}}
 function draw(){var P=pieces(store(K+'wrote')),S=sort(),who=store(K+'who'),done=P.filter(function(p,i){return S[i+'|'+p]}).length;
  root.innerHTML='<div class="sec"><p class="kick">1 · Write it down</p><p class="muted" style="margin-top:0">Pick one thing you are telling people at home about the trip: a number, a story, a reason.</p>'+
   ans(K+'heard','What did you hear? Write the exact words if you can.')+ans(K+'who','Who said it, and where?')+ans(K+'wrote','What did you write or say about it afterward? (one or two sentences)',3)+
   '<p><button class="btn" data-split>Split my sentence</button> <button class="btn ghost" data-ex>Try an example</button></p></div>'+
   (P.length?'<div class="sec"><p class="kick">2 · Sort the pieces</p><p>Your sentence, in pieces. For each piece, choose where it came from. Highlighted words often mean something was <b>added</b>: words like <i>all</i>, <i>never</i>, <i>they don\'t know</i>, <i>no way out</i>.</p>'+
     '<ul class="hd-list">'+P.map(function(p,i){var k=i+'|'+p,v=S[k];return '<li><span class="hd-piece">'+marked(p,c.signals)+'</span><span class="sort hd-sort">'+COLS.map(function(col){return '<button data-pc="'+esc(k)+'" data-col="'+col[0]+'" class="'+(v===col[0]?'on':'')+'" aria-pressed="'+(v===col[0])+'">'+(col[0]==='told'?'Told':col[0]==='saw'?'Saw':'Added')+'</button>'}).join('')+'</span></li>'}).join('')+'</ul></div>'+
     '<div class="sec"><p class="kick">3 · What you carried home</p><div class="hd-cols">'+COLS.map(function(col){var L=P.filter(function(p,i){return S[i+'|'+p]===col[0]});
       return '<div class="hd-col hd-'+col[0]+'"><b>'+esc(col[1])+'</b>'+(col[0]==='told'&&who?'<span class="muted"> ('+esc(who)+')</span>':'')+(L.length?'<ul>'+L.map(function(p){return '<li>'+esc(p)+'</li>'}).join('')+'</ul>':'<p class="muted">Nothing here yet.</p>')+
         '<p data-copyline hidden>'+esc(col[1])+(col[0]==='told'&&who?' ('+esc(who)+')':'')+': '+esc(L.join(' / ')||'nothing')+'</p></div>'}).join('')+'</div>'+
     (done===P.length?'<div class="claim">The person who told you is the source. You are carrying their message. Look at the third column: is any of it about people you never spoke with? Now rewrite your sentence below, so the person who told you would recognize it.</div>':'<p class="muted">Sort every piece to see what you carried home.</p>')+'</div>':'');
  wire(root);
  root.querySelector('[data-split]').onclick=function(){store(K+'sort','{}');draw()};
  root.querySelector('[data-ex]').onclick=function(){store(K+'heard',EXAMPLE.heard);store(K+'who',EXAMPLE.who);store(K+'wrote',EXAMPLE.wrote);store(K+'sort','{}');draw()};
  root.querySelectorAll('[data-pc]').forEach(function(b){b.onclick=function(){var S=sort();S[b.dataset.pc]=b.dataset.col;store(K+'sort',JSON.stringify(S));draw();
    var nb=root.querySelector('[data-pc="'+b.dataset.pc.replace(/"/g,'\\"')+'"][data-col="'+b.dataset.col+'"]');if(nb)nb.focus()}})}
 draw()};

/* ---------- Lab H: The second visit ---------- */
window.LAB_KINDS.SecondVisit=function(t,c,root){var K=t.id+':h:',cur=c.cur||'';
 function g(k,d){var v=store(K+k);return v===''?d:(isNaN(+v)?v:+v)}
 function est(basis){return '<p class="hv-basis"><span class="pill care">estimate</span> '+md(basis)+'</p>'}
 function slider(k,label,min,max,val,unit,step){return '<label class="hv-in"><span>'+label+': <b>'+unit+fmt(val)+'</b></span><input type="range" data-r="'+k+'" min="'+min+'" max="'+max+'" step="'+(step||1)+'" value="'+val+'" aria-valuetext="'+unit+fmt(val)+'"></label>'}
 function yn(k,label,val){return '<div class="hv-in"><span>'+label+'</span><div class="sort">'+[['yes','Yes'],['no','No']].map(function(o){return '<button data-yn="'+k+'" data-v="'+o[0]+'" class="'+(val===o[0]?'on':'')+'" aria-pressed="'+(val===o[0])+'">'+o[1]+'</button>'}).join('')+'</div></div>'}
 function draw(){
  var dv=g('dv','no')==='yes';
  var teeth=g('teeth',c.teeth.def),treated=Math.min(g('treated',c.treated.def),teeth),left=teeth-treated,
   type=g('type','amalgam'),F=c.fill[type]||c.fill.amalgam,price=Math.max(F.min,Math.min(F.max,g('price_'+type,F.def))),
   sis=g('sis','no')==='yes',trips=left?g('trips',c.trips.def):0,fare=g('fare',c.fare.def),parent=g('parent','yes')==='yes',lost=g('lost',c.lostDay.def),
   people=parent?2:1,chair=sis?0:(left*price+(left?c.consult.v:0)),road=trips*2*people*fare,days=parent?trips*lost:0,total=chair+road+days,
   wlo=total/c.week.hi,whi=total/c.week.lo;
  var seg=function(v,cls,l){return v?'<i class="'+cls+'" style="width:'+(v/Math.max(total,1)*100)+'%" title="'+esc(l)+'"></i>':''};
  var weeks='';for(var i=0;i<Math.ceil(whi-1e-9);i++)weeks+='<i class="wk'+(i<Math.floor(wlo+1e-9)?' on':' maybe')+'"></i>';
  var line='My second visit: '+left+' of '+teeth+' teeth still need care after the team treated '+treated+'. '+(sis?'Treatment free on SIS (a what-if); ':'Fillings ('+F.label.toLowerCase()+') at '+cur+price+' each plus a consultation: '+cur+fmt(chair)+'; ')+trips+' trip'+(trips===1?'':'s')+' to town for '+(parent?'a child and a parent':'one person')+': '+cur+fmt(road)+' in fares'+(parent?', '+cur+fmt(days)+' in lost work':'')+'. Total about '+cur+fmt(total)+', '+(total?'about '+(Math.round(wlo*10)/10)+' to '+(Math.round(whi*10)/10)+' weeks of farm day labor':'nothing')+'.';
  root.innerHTML='<p class="sort" style="margin:0 0 10px"><button data-dv="no" class="'+(dv?'':'on')+'" aria-pressed="'+!dv+'">Quispicanchi</button><button data-dv="yes" class="'+(dv?'on':'')+'" aria-pressed="'+dv+'">Switch to Denver</button></p>'+
   (dv?denver():
   '<div class="hv-grid"><div class="sec"><p class="kick">The mission day</p>'+slider('teeth','Teeth that need care',c.teeth.min,c.teeth.max,teeth,'')+slider('treated','Treated by the team in one sitting',0,teeth,treated,'')+
     '<p class="muted">'+(left?left+' still need care. That means trips to a dentist in town.':'Everything was finished in one sitting. No second visit.')+'</p></div>'+
    '<div class="sec"><p class="kick">The dentist in town</p>'+yn('sis','Does the nearest health post have a dentist this month?',sis?'yes':'no')+(sis?'<p class="hv-basis">'+md(c.sis)+'</p>':'')+
     (sis?'':'<div class="hv-in"><span>Filling</span><div class="sort">'+Object.keys(c.fill).map(function(k){return '<button data-type="'+k+'" class="'+(type===k?'on':'')+'" aria-pressed="'+(type===k)+'">'+esc(c.fill[k].label)+'</button>'}).join('')+'</div></div>'+
      slider('price_'+type,'One filling',F.min,F.max,price,cur,5)+est(F.basis)+'<p class="hv-basis">'+md(c.consult.text)+' Source: '+srcA(c.consult.src)+'</p>')+'</div>'+
    '<div class="sec"><p class="kick">Getting there</p>'+(left?slider('trips','Trips to town to finish the work',c.trips.min,c.trips.max,trips,''):'')+slider('fare','Fare, each way, per person',c.fare.min,c.fare.max,fare,cur)+est(c.fare.basis)+
     yn('parent','Does a parent go along and lose a day of work?',parent?'yes':'no')+(parent?slider('lost','One lost day of work',c.lostDay.min,c.lostDay.max,lost,cur)+est(c.lostDay.basis):'')+'</div></div>'+
   '<div class="sec hv-out"><p class="kick">What the second visit costs</p><p class="hv-total">'+cur+fmt(total)+'</p>'+
    '<div class="stack hv-stack" role="img" aria-label="Dentist '+cur+fmt(chair)+', fares '+cur+fmt(road)+', lost work '+cur+fmt(days)+'">'+seg(chair,'hv-chair','The dentist')+seg(road,'hv-road','Getting there')+seg(days,'hv-days','Lost work')+'</div>'+
    '<p class="legend"><span class="sg hv-chair"></span> the dentist '+cur+fmt(chair)+' <span class="sg hv-road"></span> getting there '+cur+fmt(road)+' <span class="sg hv-days"></span> lost work '+cur+fmt(days)+'</p>'+
    (total?'<p>That is about <b>'+(Math.round(wlo*10)/10)+' to '+(Math.round(whi*10)/10)+' weeks</b> of farm day labor, one square for each week ('+esc(c.week.text)+'; our arithmetic).</p><div class="hv-weeks" aria-hidden="true">'+weeks+'</div>':'')+
    '<p class="muted">'+md(c.qp.text)+' Source: '+srcA(c.qp.src)+'</p><p data-copyline hidden>'+esc(line)+'</p></div>');
  root.querySelectorAll('[data-r]').forEach(function(r){r.oninput=function(){store(K+r.dataset.r,r.value);var lab=r.parentNode.querySelector('b');if(lab)lab.textContent=(/price|fare|lost/.test(r.dataset.r)?cur:'')+fmt(r.value)};r.onchange=function(){draw();var n=root.querySelector('[data-r="'+r.dataset.r+'"]');if(n)n.focus()}});
  root.querySelectorAll('[data-yn]').forEach(function(b){b.onclick=function(){store(K+b.dataset.yn,b.dataset.v);draw()}});
  root.querySelectorAll('[data-type]').forEach(function(b){b.onclick=function(){store(K+'type',b.dataset.type);draw()}});
  root.querySelectorAll('[data-dv]').forEach(function(b){b.onclick=function(){store(K+'dv',b.dataset.dv);draw()}})}
 function denver(){var D=c.denver;
  return '<div class="sec mirror"><p class="kick">Now think about Denver</p><p>The same second visit, for an adult in Denver.</p><div class="hv-grid">'+
   '<div class="sec"><b>'+esc(D.medicaid.label)+'</b><p>'+md(D.medicaid.text)+'</p><p class="hv-basis">Source: '+srcA(D.medicaid.src)+'</p></div>'+
   '<div class="sec"><b>'+esc(D.uninsured.label)+'</b><p><button class="btn" disabled aria-disabled="true">Show this one</button></p><p class="muted">'+md(D.uninsured.text)+'</p></div></div>'+
   '<p>In Denver, what decides whether someone comes back for the rest of the work: the price, the bus, the day off, or the cap?</p></div>'}
 draw()};
})();
