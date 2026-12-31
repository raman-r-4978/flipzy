// The rules of Flipzy, with no page and no storage, so they can be tested alone.
// A card sits in a box from 1 to 7. The box decides how many days until it comes back.
const F={
// Of the saved data. Raise it when an older Flipzy would lose something by saving over it.
VERSION:2,
DECKS:['mine','work','chat','native','rich','say'],
LEVELS:['B1','B2','C1'],
GAP:[0,1,3,7,16,35,75,150],
blank:()=>({v:1,cards:{},days:{},set:{goal:20,first:'auto',rate:1,voice:'',off:[],skip:[]}}),
day:(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'),
add(day,n){const[y,m,d]=day.split('-').map(Number);return F.day(new Date(y,m-1,d+n,12))},
level:p=>!p||!p.b?'new':p.b>=4?'known':'learning',

// The built-in cards, from the text in decks.js. A line like "# B2" sets the level of the cards below it.
cards(raw){
  const out=[];
  for(const[k,t]of Object.entries(raw)){
    let lv='';
    for(const l of t.trim().split('\n')){
      if(l.startsWith('# ')){lv=l.slice(2);continue}
      const[w,pos,say,m,x,tip,p]=l.split('|');
      out.push({id:k+'-'+w.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''),k,lv,w,pos,say,m,x,t:tip,...(k==='say'?{how:p}:{p})});
    }
  }
  return out;
},

// Takes one from each list in turn until all are used
deal(lists){
  const out=[];
  for(let i=0;lists.some(l=>i<l.length);i++)for(const l of lists)if(i<l.length)out.push(l[i]);
  return out;
},

// The next box. g: 0 forgot, 1 almost, 2 got it
next(p,g){
  const b=p&&p.b||0;
  if(!b)return[1,1,3][g];
  return g===0?1:g===1?Math.max(1,b-1):Math.min(7,b+1);
},

merge(a,b){
  const o={...a},obj=v=>v&&typeof v==='object'&&!Array.isArray(v);
  for(const k in b)o[k]=obj(b[k])?F.merge(obj(o[k])?o[k]:{},b[k]):b[k];
  return o;
},

// Checks a backup file and keeps only what Flipzy understands. Null if it isn't one.
readBackup(o){
  if(o?.app!=='flipzy'||!o.S||typeof o.S!=='object')return null;
  const ID=/^[a-z0-9][a-z0-9-]{0,119}$/i,DAY=/^\d{4}-\d\d-\d\d$/;
  const num=(v,lo,hi)=>Number.isFinite(v)?Math.min(hi,Math.max(lo,v)):lo,int=(v,hi)=>Math.round(num(v,0,hi));
  const str=(v,n)=>typeof v==='string'?v.slice(0,n):'';
  const each=(src,key,f)=>{const out={};for(const[k,v]of Object.entries(src||{}))if(key.test(k)&&v&&typeof v==='object'){const r=f(v);if(r)out[k]=r}return out};
  const S=F.blank(),set=o.S.set||{};
  S.cards=each(o.S.cards,ID,p=>DAY.test(p.d)?{b:int(p.b,7),d:p.d,l:DAY.test(p.l)?p.l:'',n:int(p.n,1e6),x:int(p.x,1e6)}:null);
  S.days=each(o.S.days,DAY,d=>({...(d.n>0?{n:int(d.n,1e5)}:{}),...(d.s>0?{s:int(d.s,1e5)}:{}),...(d.w>0?{w:int(d.w,1e5)}:{})}));
  if(set.goal>0)S.set.goal=Math.max(1,int(set.goal,200));
  if(['auto','word','meaning'].includes(set.first))S.set.first=set.first;
  if(set.rate>0)S.set.rate=num(set.rate,.5,2);
  if(Array.isArray(set.off))S.set.off=F.DECKS.filter(k=>set.off.includes(k));
  if(Array.isArray(set.skip))S.set.skip=F.LEVELS.filter(v=>set.skip.includes(v));
  const cards=each(o.lists?.cards,ID,c=>{const r={w:str(c.w,90),pos:str(c.pos,30),say:str(c.say,90),m:str(c.m,300),x:str(c.x,300),t:str(c.t,300),p:str(c.p,300)};return r.w&&r.m?r:null});
  const talks=each(o.lists?.talks,ID,t=>{
    const r={kind:t.kind==='talk'?'talk':'card',title:str(t.title,300),said:str(t.said,4000),at:num(t.at,0,8e15)};
    if(r.kind==='talk')return{...r,good:str(t.good,400),fixes:(Array.isArray(t.fixes)?t.fixes:[]).slice(0,3).map(x=>({said:str(x?.said,400),say:str(x?.say,400),why:str(x?.why,400)}))};
    return{...r,card:str(t.card,120),better:str(t.better,1600),why:str(t.why,400),score:Math.max(1,int(t.score,3))};
  });
  const writing=each(o.lists?.writing,ID,t=>{
    const r={title:str(t.title,300),text:str(t.text,6000),at:num(t.at,0,8e15),secs:int(t.secs,86400),use:(Array.isArray(t.use)?t.use:[]).slice(0,2).map(w=>str(w,90)).filter(Boolean),...(Number.isFinite(t.mist)?{mist:int(t.mist,999)}:{})};
    return r.text?r:null;
  });
  return{S,lists:{cards,talks,writing}};
},

// Joins two sets of progress. For each card the most recent answer wins. Settings, and my cards that are in both, come from `a`.
combine(a,b){
  const cards={...b.S.cards},days={...b.S.days};
  for(const[id,p]of Object.entries(a.S.cards)){
    const q=cards[id];
    if(!q||p&&(p.l>q.l||p.l===q.l&&p.n>=q.n))cards[id]=p;
  }
  for(const[d,v]of Object.entries(a.S.days)){
    const o=days[d]||{},n=Math.max(v.n||0,o.n||0),s=Math.max(v.s||0,o.s||0),w=Math.max(v.w||0,o.w||0);
    days[d]={...(n?{n}:{}),...(s?{s}:{}),...(w?{w}:{})};
  }
  return{S:{...a.S,cards,days},lists:{cards:{...b.lists.cards,...a.lists.cards},talks:{...b.lists.talks,...a.lists.talks},writing:{...b.lists.writing,...a.lists.writing}}};
},

// The same data always gives the same text, whatever order its keys are in
sig:o=>JSON.stringify(o,(k,v)=>v&&typeof v==='object'&&!Array.isArray(v)?Object.fromEntries(Object.entries(v).sort(([a],[b])=>a<b?-1:1)):v),

// Joins this device's progress with the saved copy. `base` is the last saved copy this device had seen, or null.
// Comparing both with it shows who changed what, so an undo or a deleted card isn't brought back by the other side.
sync(base,here,there){
  const same=(a,b)=>F.sig(a)===F.sig(b),old=base||{S:F.blank(),lists:{cards:{},talks:{},writing:{}}};
  const join=(b={},h={},t={},both)=>{
    const out={};
    for(const k of new Set([...Object.keys(t),...Object.keys(h)])){
      const v=same(h[k],t[k])||same(t[k],b[k])?h[k]:same(h[k],b[k])?t[k]:both(h[k],t[k],b[k]);
      if(v!==undefined)out[k]=v;
    }
    return out;
  };
  // Counts are added up: what was there, plus what each side did since. Equal totals don't mean equal work.
  // A new device can't know which counts are shared, so it takes the larger one.
  const add=(h=0,t=0,b=0)=>base?Math.max(0,h+t-b):Math.max(h,t);
  const days={};
  for(const k of new Set([...Object.keys(there.S.days),...Object.keys(here.S.days)])){
    const[h,t,b]=[here,there,old].map(x=>x.S.days[k]),n=add(h?.n,t?.n,b?.n),s=add(h?.s,t?.s,b?.s),w=add(h?.w,t?.w,b?.w);
    if(n||s||w)days[k]={...(n?{n}:{}),...(s?{s}:{}),...(w?{w}:{})};
  }
  const mine=(h,t)=>h??t;
  return{
    S:{...here.S,
      cards:join(old.S.cards,here.S.cards,there.S.cards,(h,t)=>!h?t:!t?h:h.l>t.l||h.l===t.l&&h.n>=t.n?h:t),
      days,
      set:join(old.S.set,here.S.set,there.S.set,mine)},
    lists:{cards:join(old.lists.cards,here.lists.cards,there.lists.cards,mine),talks:join(old.lists.talks,here.lists.talks,there.lists.talks,mine),writing:join(old.lists.writing,here.lists.writing,there.lists.writing,mine)}
  };
},

// Applies one action to S and returns only what changed.
// A card record: b box, d due day, l last seen, n times seen, x times forgotten
apply(S,o){
  const p=S.cards[o.id];
  const put=v=>{S.cards[o.id]=v;return{[o.id]:v}};
  const bump=(k,n)=>{const d={...S.days[o.day]};d[k]=Math.max(0,(d[k]||0)+n);S.days[o.day]=d;return{[o.day]:{[k]:d[k]}}};
  if(o.t==='grade'){
    // Practising a card before it is due only counts if you forgot it
    const early=o.free&&p&&p.b&&o.g>0,b=early?p.b:F.next(p,o.g);
    return{cards:put({b,d:early?p.d:F.add(o.day,F.GAP[b]),l:o.day,n:(p?.n||0)+1,x:(p?.x||0)+(o.g?0:1)}),days:bump('n',1)};
  }
  if(o.t==='undo')return{cards:put(o.prev||null),days:bump('n',-1)};
  if(o.t==='known')return{cards:put({b:6,d:F.add(o.day,75),l:p?.l||'',n:p?.n||0,x:p?.x||0})};
  if(o.t==='put')return{cards:put(o.prev||null)};
  if(o.t==='spoke')return{days:bump('s',1)};
  if(o.t==='wrote')return{days:bump('w',1)};
  if(o.t==='set'){S.set={...S.set,[o.k]:o.v};return{set:{[o.k]:o.v}}}
  return{};
},

// Due cards first, oldest first, then new cards dealt evenly from each deck, and from each level inside it
plan(cards,S,today,want){
  const due=[],fresh={};
  for(const c of cards){
    if(S.set.off.includes(c.k)||S.set.skip.includes(c.lv))continue;
    const p=S.cards[c.id];
    if(!p||!p.b)((fresh[c.k]??={})[c.lv||'']??=[]).push(c.id);
    else if(p.d<=today)due.push(c.id);
  }
  due.sort((a,b)=>S.cards[a].d.localeCompare(S.cards[b].d)||S.cards[a].b-S.cards[b].b);
  const mix=F.deal(F.DECKS.map(k=>F.deal(Object.values(fresh[k]||{}))));
  return due.concat(mix).slice(0,Math.max(0,want));
},

active:d=>!!d&&(d.n||0)+(d.s||0)+(d.w||0)>0,
streak(days,today){
  let d=F.active(days[today])?today:F.add(today,-1),n=0;
  while(F.active(days[d])){n++;d=F.add(d,-1)}
  return n;
},
best(days){
  let top=0;
  for(const d in days)if(F.active(days[d])&&!F.active(days[F.add(d,-1)])){
    let n=0,e=d;
    while(F.active(days[e])){n++;e=F.add(e,1)}
    top=Math.max(top,n);
  }
  return top;
},

// Spellings that sound the same, so the microphone check stays fair
SAME:{cache:'cash',suite:'sweet',queue:'q',cue:'q',clothes:'close',niche:'neesh',1:'one',2:'two',3:'three',4:'four',5:'five',6:'six',7:'seven',10:'ten',20:'twenty','1st':'first','2nd':'second','3rd':'third'},
canon(w){
  w=w.toLowerCase().replace(/’/g,"'").replace(/[^a-z0-9'à-ÿ]/g,'').replace(/^'+|'+$/g,'');
  if(w.length>4)w=w.replace(/our(s?)$/,'or$1').replace(/is(e|es|ed|ing)$/,'iz$1');
  return F.SAME[w]||w;
},
words:s=>(String(s).match(/[\p{L}\p{N}]+(?:['’]\p{L}+)*/gu)||[]).map(F.canon),

// Which words of `target` also appear, in order, in `heard`: [[word, true], ...]
compare(target,heard){
  const T=String(target).match(/[^\p{L}\p{N}\s]*[\p{L}\p{N}]+(?:['’]\p{L}+)*[^\p{L}\p{N}\s]*\s*/gu)||[];
  const t=T.map(F.canon),h=F.words(heard),m=t.length,n=h.length;
  const L=Array.from({length:m+1},()=>Array(n+1).fill(0));
  for(let i=m-1;i>=0;i--)for(let j=n-1;j>=0;j--)L[i][j]=t[i]===h[j]?L[i+1][j+1]+1:Math.max(L[i+1][j],L[i][j+1]);
  const out=[];
  let i=0,j=0;
  while(i<m){
    if(j<n&&t[i]===h[j]){out.push([T[i],true]);i++;j++}
    else if(j<n&&L[i][j+1]>=L[i+1][j])j++;
    else{out.push([T[i],false]);i++}
  }
  return out;
},

// Pace and repeated filler words in a longer talk
FILL:['um','uh','er','basically','actually','literally','you know','i mean'],
talk(text,secs){
  const w=F.words(text),s=' '+w.join(' ')+' ';
  const fill=F.FILL.map(f=>[f,s.split(' '+f+' ').length-1]).filter(f=>f[1]>1).sort((a,b)=>b[1]-a[1]);
  return{words:w.length,pace:secs>=15?Math.round(w.length/secs*60):0,fill};
},

// Numbers about a piece of writing. None of them says whether it is correct.
COMMON:'that this these those with from have has had will would could should about they them their there here were was been being your mine into than then when what which while also just very some more most such only even because'.split(' '),
write(text,secs){
  const w=String(text).toLowerCase().replace(/’/g,"'").match(/[\p{L}\p{N}]+(?:'\p{L}+)*/gu)||[];
  const sentences=String(text).split(/[.!?]+(?=\s|$)|\n+/).filter(s=>/[\p{L}\p{N}]/u.test(s)).length;
  const n={};
  for(const x of w)if(x.length>3&&!F.COMMON.includes(x))n[x]=(n[x]||0)+1;
  return{words:w.length,pace:secs>=60?Math.round(w.length/secs*60):0,per:sentences?Math.round(w.length/sentences):0,
    again:Object.entries(n).filter(x=>x[1]>2).sort((a,b)=>b[1]-a[1]).slice(0,3)};
},

// Whether a word or phrase from a card appears in a text. Regular endings count; "went" for "go" does not.
uses(text,phrase){
  const esc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  const forms=w=>{
    const out=[w,w+'s',w+'es',w+'d',w+'ed',w+'ing'];
    if(w.endsWith('e'))out.push(w.slice(0,-1)+'ing');
    if(w.endsWith('y'))out.push(w.slice(0,-1)+'ies',w.slice(0,-1)+'ied');
    if(/[aeiou][bdgmnprt]$/.test(w))out.push(w+w.slice(-1)+'ed',w+w.slice(-1)+'ing');
    return`(?:${out.map(esc).join('|')})`;
  };
  // Hyphens and commas split words, in the phrase as in the text
  const split=(s,re)=>String(s).toLowerCase().replace(/’/g,"'").match(re)||[];
  const WORD="[\\p{L}\\p{N}']+",BE="(?:be|am|is|are|was|were|been|being|\\p{L}+'(?:m|s|re))",OWN="(?:my|your|his|her|its|our|their|\\p{L}+'s)";
  const parts=split(phrase,/[\p{L}\p{N}']+/gu).map(w=>w==='someone'||w==='something'?`${WORD}(?: ${WORD}){0,3}`:w==='be'?BE:w==='your'||w==="someone's"?OWN:forms(w));
  const words=split(text,/[\p{L}\p{N}']+|[.!?]/gu).join(' ');
  return new RegExp(`(?<![^ ])${parts.join(' ')}(?![^ ])`,'u').test(words);
},

// Mistakes for every 100 words, to one decimal
rate:(mist,words)=>words?Math.round(mist/words*1000)/10:0
};
