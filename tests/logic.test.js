// Run with: node --test
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');

const root=path.join(__dirname,'..');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
// The page loads these as plain scripts, so the tests do too
const{F,RAW}=vm.runInThisContext(`(()=>{${read('site/js/decks.js')}\n${read('site/js/logic.js')}\nreturn{F,RAW}})()`);
const set=(cards={},days={},my={},talks={})=>({S:{...F.blank(),cards,days},lists:{cards:my,talks,writing:{}}});
const backup=d=>({app:'flipzy',version:1,...d});

const all=F.cards(RAW);
const count=f=>all.reduce((n,c)=>({...n,[f(c)]:(n[f(c)]||0)+1}),{});

test('there are 930 built-in cards, each with a deck and a level',()=>{
  assert.equal(all.length,930);
  assert.deepEqual(count(c=>c.k),{work:200,chat:260,native:200,rich:200,say:70});
  for(const c of all)assert.ok(F.DECKS.includes(c.k)&&F.LEVELS.includes(c.lv),c.id);
});

test('every built-in card is complete and well formed',()=>{
  for(const t of Object.values(RAW))for(const l of t.trim().split('\n'))
    if(!l.startsWith('# '))assert.equal(l.split('|').length,7,l);
  for(const c of all){
    for(const f of['w','pos','say','m','x','t',c.k==='say'?'how':'p'])assert.ok(c[f]&&c[f]===c[f].trim(),`${c.id} ${f}`);
    assert.match(c.x,/\*[^*]+\*/,c.id+' has no highlight');
    assert.equal(c.x.split('*').length%2,1,c.id+' has an unpaired star');
    assert.match(c.say,/[A-Z]{2}/,c.id+' has no stressed part');
    for(const f of['m','x','t','p','how'])assert.equal(String(c[f]||'').split('"').length%2,1,`${c.id} ${f} has an unpaired quote`);
    assert.doesNotMatch(c.m,/\.$/,c.id+' meaning ends with a full stop');
  }
});

test('no word appears twice, in any deck',()=>{
  const w=count(c=>c.w.toLowerCase());
  assert.deepEqual(Object.keys(w).filter(k=>w[k]>1),[]);
  assert.equal(new Set(all.map(c=>c.id)).size,930);
});

test('new cards come from every deck and level, and skipped ones stay out',()=>{
  const S=F.blank(),pick=()=>F.plan(all,S,'2026-12-31',30).map(id=>all.find(c=>c.id===id));
  assert.equal(new Set(pick().map(c=>c.k)).size,5);
  assert.equal(new Set(pick().map(c=>c.lv)).size,3);
  S.set.skip=['B1','C1'];S.set.off=['say'];
  assert.ok(pick().length===30&&pick().every(c=>c.lv==='B2'&&c.k!=='say'));
  assert.equal(F.plan(all,F.blank(),'2026-12-31',999).length,930);
});

test('boxes move up when you know a card and back when you forget it',()=>{
  assert.deepEqual([0,1,2].map(g=>F.next(null,g)),[1,1,3]);
  assert.deepEqual([0,1,2].map(g=>F.next({b:4},g)),[1,3,5]);
  assert.equal(F.next({b:7},2),7);
});

test('grading saves the card and undo brings the old one back',()=>{
  const S=F.blank();
  F.apply(S,{t:'grade',id:'work-address',g:2,day:'2026-12-31'});
  assert.deepEqual(S.cards['work-address'],{b:3,d:'2027-01-07',l:'2026-12-31',n:1,x:0});
  assert.equal(S.days['2026-12-31'].n,1);
  F.apply(S,{t:'undo',id:'work-address',prev:null,day:'2026-12-31'});
  assert.equal(S.cards['work-address'],null);
  assert.equal(S.days['2026-12-31'].n,0);
});

test('a streak survives until the end of the next day',()=>{
  const days={'2026-12-29':{n:3},'2026-12-30':{n:1}};
  assert.equal(F.streak(days,'2026-12-31'),2);
  assert.equal(F.streak(days,'2027-01-01'),0);
});

test('an exported backup reads back the same',()=>{
  const d=set({'work-address':{b:3,d:'2027-01-07',l:'2026-12-31',n:4,x:1}},{'2026-12-31':{n:4,s:1}},
    {'my-a':{w:'a',pos:'',say:'',m:'b',x:'',t:'',p:''}},
    {t1:{kind:'card',card:'my-a',title:'a',said:'x',better:'y',why:'z',score:2,at:5}});
  assert.deepEqual(F.readBackup(JSON.parse(JSON.stringify(backup(d)))),d);
});

test('a file that is not a backup is refused',()=>{
  for(const o of[null,[],'x',{},{app:'flipzy'},{app:'other',S:{}}])assert.equal(F.readBackup(o),null);
});

test('a damaged or hostile backup is cleaned',()=>{
  const d=F.readBackup(JSON.parse(`{"app":"flipzy","S":{
    "cards":{"ok":{"b":99,"d":"2026-01-01","l":7,"n":"<b>","x":-2},"<img>":{"b":1,"d":"2026-01-01"},"bad-day":{"b":1,"d":"<img>"},"gone":null},
    "days":{"2026-01-01":{"n":"<img>","s":2},"nope":{"n":1}},
    "set":{"goal":"<img>","rate":"x","first":"<img>","off":["work","<img>"],"skip":["B2","<img>"]}},
    "lists":{"cards":{"my-x":{"w":5,"m":"no word"}},"talks":{"t":{"kind":"talk","fixes":"x","at":"<img>"}}}}`));
  assert.deepEqual(d.S.cards,{ok:{b:7,d:'2026-01-01',l:'',n:0,x:0}});
  assert.deepEqual(d.S.days,{'2026-01-01':{s:2}});
  assert.deepEqual(d.S.set,{goal:20,first:'auto',rate:1,voice:'',off:['work'],skip:['B2']});
  assert.deepEqual(d.lists.cards,{});
  assert.ok(!JSON.stringify(d).includes('<img>'));
});

test('joining keeps the most recent answer for each card',()=>{
  const p=(l,n,b)=>({b,d:'2027-01-01',l,n,x:0});
  const a=set({one:p('2026-12-30',2,2),two:p('2026-12-01',1,1),undone:null},{'2026-12-30':{n:5}},{'my-a':{w:'mine'}});
  const b=set({one:p('2026-12-29',9,5),two:p('2026-12-31',3,4),undone:p('2026-12-01',1,1),three:p('2026-12-02',1,1)},{'2026-12-30':{n:3,s:1},'2026-12-29':{n:1}},{'my-a':{w:'theirs'},'my-b':{w:'b'}});
  const c=F.combine(a,b);
  assert.deepEqual([c.S.cards.one.b,c.S.cards.two.b,c.S.cards.undone.b,c.S.cards.three.b],[2,4,1,1]);
  assert.deepEqual(c.S.days,{'2026-12-30':{n:5,s:1},'2026-12-29':{n:1}});
  assert.deepEqual(c.lists.cards,{'my-a':{w:'mine'},'my-b':{w:'b'}});
  assert.deepEqual(F.combine(c,c),c);
});

test('writing is measured without judging it',()=>{
  const r=F.write('I will follow up. The report, the report and the report!\n\nDone',120);
  assert.deepEqual(r,{words:12,pace:6,per:4,again:[['report',3]]});
  assert.deepEqual(F.write('',0),{words:0,pace:0,per:0,again:[]});
  assert.equal(F.rate(3,120),2.5);
});

test('target words are spotted with regular endings',()=>{
  const has=[['I followed up on it.','follow up on'],['We are rolling out now','roll out'],['I’ll bring her up to speed.','bring someone up to speed'],['Let me get back to you.','get back to someone'],['She clarified it','clarify'],['That’s a fair point.',"that's a fair point"],['Just a heads-up.','heads-up'],['I know, right?','I know, right?'],['I am responsible for it','be responsible for'],['She pulls their weight','pull your weight']];
  for(const[t,w]of has)assert.ok(F.uses(t,w),w);
  for(const[t,w]of[['I will follow. Up on the roof','follow up on'],['the address','dress'],['They went','go']])assert.ok(!F.uses(t,w),w);
  for(const c of all)assert.doesNotThrow(()=>F.uses('some text',c.w),c.id);
});
