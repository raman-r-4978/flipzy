// The rules of Flipzy, with no page and no storage, so they can be tested alone.
// A card sits in a box from 1 to 7. The box decides how many days until it comes back.
const F={
GAP:[0,1,3,7,16,35,75,150],
blank:()=>({v:1,cards:{},days:{},set:{goal:20,first:'auto',rate:1,voice:'',off:[]}}),
day:(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'),
add(day,n){const[y,m,d]=day.split('-').map(Number);return F.day(new Date(y,m-1,d+n,12))},
level:p=>!p||!p.b?'new':p.b>=4?'known':'learning',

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

// Applies one action to S and returns only what changed, ready to be saved.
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
  if(o.t==='set'){S.set={...S.set,[o.k]:o.v};return{set:{[o.k]:o.v}}}
  return{};
},

// Due cards first, oldest first, then new cards dealt evenly from each deck
plan(cards,S,today,want){
  const due=[],fresh={};
  for(const c of cards){
    if(S.set.off.includes(c.k))continue;
    const p=S.cards[c.id];
    if(!p||!p.b)(fresh[c.k]??=[]).push(c.id);
    else if(p.d<=today)due.push(c.id);
  }
  due.sort((a,b)=>S.cards[a].d.localeCompare(S.cards[b].d)||S.cards[a].b-S.cards[b].b);
  const mix=[];
  for(let i=0,more=true;more;i++){
    more=false;
    for(const k of['mine','work','chat','rich','say'])if(fresh[k]?.[i]){mix.push(fresh[k][i]);more=true}
  }
  return due.concat(mix).slice(0,Math.max(0,want));
},

active:d=>!!d&&(d.n||0)+(d.s||0)>0,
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
}
};
