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
const set=(cards={},days={},my={},talks={})=>({S:{...F.blank(),cards,days},lists:{cards:my,talks}});
const backup=d=>({app:'flipzy',version:1,...d});

test('every built-in card has all its parts and its own id',()=>{
  const ids=new Set();
  for(const[k,t]of Object.entries(RAW))for(const l of t.trim().split('\n')){
    assert.equal(l.split('|').length,k==='say'?6:7,l); // pronunciation cards have no speaking task
    ids.add(k+'-'+l.split('|')[0].toLowerCase());
  }
  assert.equal(ids.size,160);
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
    "set":{"goal":"<img>","rate":"x","first":"<img>","off":["work","<img>"]}},
    "lists":{"cards":{"my-x":{"w":5,"m":"no word"}},"talks":{"t":{"kind":"talk","fixes":"x","at":"<img>"}}}}`));
  assert.deepEqual(d.S.cards,{ok:{b:7,d:'2026-01-01',l:'',n:0,x:0}});
  assert.deepEqual(d.S.days,{'2026-01-01':{s:2}});
  assert.deepEqual(d.S.set,{goal:20,first:'auto',rate:1,voice:'',off:['work']});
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

test('the cards from the old app can be imported whole',()=>{
  const o=JSON.parse(read('import/streamlit-cards.json')),d=F.readBackup(o);
  assert.deepEqual(d.lists,o.lists);
  assert.deepEqual(d.S.cards,o.S.cards);
  assert.equal(Object.keys(d.lists.cards).length,17);
  assert.equal(Object.keys(d.S.cards).length,9);
});
