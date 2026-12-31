// Run with: node --test
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');

const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const{F,G}=vm.runInThisContext(`(()=>{${read('site/js/logic.js')}\n${read('site/js/github.js')}\nreturn{F,G}})()`);
const p=(l,n,b=1)=>({b,d:'2027-01-01',l,n,x:0});
const set=(cards={},days={},my={},conf={})=>({S:{...F.blank(),cards,days,set:{...F.blank().set,...conf}},lists:{cards:my,talks:{},writing:{}}});
const D='2026-12-31';

test('answers from both devices are kept, and the newest wins on a shared card',()=>{
  const base=set({a:p('2026-12-01',1),b:p('2026-12-01',1)});
  const here=set({a:p('2026-12-30',2),b:p('2026-12-01',1),c:p(D,1)});
  const there=set({a:p(D,2,3),b:p('2026-12-29',2)});
  const r=F.sync(base,here,there).S.cards;
  assert.deepEqual(r,{a:p(D,2,3),b:p('2026-12-29',2),c:p(D,1)});
});

test('an undone answer stays undone',()=>{
  const base=set({a:p(D,2)},{[D]:{n:5}});
  const r=F.sync(base,set({a:p('2026-12-01',1)},{[D]:{n:4}}),base);
  assert.deepEqual(r.S.cards.a,p('2026-12-01',1));
  assert.equal(r.S.days[D].n,4);
  assert.deepEqual(F.sync(base,set({}),base).S.cards,{});
});

test('a deleted card stays deleted, unless the other device changed it',()=>{
  const base=set({},{},{x:{w:'x'},y:{w:'y'}});
  assert.deepEqual(F.sync(base,set({},{},{y:{w:'y'}}),base).lists.cards,{y:{w:'y'}});
  assert.deepEqual(F.sync(base,base,set({},{},{y:{w:'y'}})).lists.cards,{y:{w:'y'}});
  assert.deepEqual(F.sync(base,set({},{},{y:{w:'y'}}),set({},{},{x:{w:'new'},y:{w:'y'}})).lists.cards.x,{w:'new'});
});

test('cards done on two devices on one day are added up',()=>{
  const r=F.sync(set({},{[D]:{n:5}}),set({},{[D]:{n:8}}),set({},{[D]:{n:9,s:1}}));
  assert.deepEqual(r.S.days[D],{n:12,s:1});
  // Both went from 19 to 20, so 21 were done
  assert.deepEqual(F.sync(set({},{[D]:{n:19}}),set({},{[D]:{n:20}}),set({},{[D]:{n:20}})).S.days[D],{n:21});
});

test('a new device takes the saved settings and does not double the counts',()=>{
  const r=F.sync(null,set({a:p(D,1)},{[D]:{n:3}}),set({b:p(D,1)},{[D]:{n:3}},{},{goal:40,skip:['B1']}));
  assert.equal(r.S.set.goal,40);
  assert.deepEqual(r.S.set.skip,['B1']);
  assert.deepEqual(r.S.days[D],{n:3});
  assert.deepEqual(Object.keys(r.S.cards).sort(),['a','b']);
});

test('two devices that keep syncing end up the same, with nothing lost',()=>{
  // Random work on two devices against one saved copy, following the steps in app.js
  let seed=7;const rnd=n=>(seed=seed*1103515245+12345&0x7fffffff)%n;
  let saved=null,total=0;
  const dev=[0,1].map(()=>({me:set(),base:null}));
  const sync=d=>{
    const next=saved?F.sync(d.base,d.me,saved):d.me;
    saved=JSON.parse(JSON.stringify(next));d.me=JSON.parse(JSON.stringify(next));d.base=JSON.parse(JSON.stringify(next));
  };
  sync(dev[0]);sync(dev[1]);
  for(let i=0;i<400;i++){
    const d=dev[rnd(2)];
    if(rnd(4)){F.apply(d.me.S,{t:'grade',id:'c'+rnd(60),g:rnd(3),day:D});total++}else sync(d);
  }
  sync(dev[0]);sync(dev[1]);sync(dev[0]);
  assert.equal(F.sig(dev[0].me),F.sig(dev[1].me));
  assert.equal(saved.S.days[D].n,total);
});

test('text survives the trip to GitHub and back',()=>{
  for(const s of['','café “naïve” 日本語 🎉','x'.repeat(3e5)])assert.equal(G.unpack(G.pack(s).replace(/(.{60})/g,'$1\n')),s);
});

const reply=(status,body,headers={})=>new Response(JSON.stringify(body),{status,headers});
const using=async(answer,run)=>{const old=globalThis.fetch;globalThis.fetch=async(u,o)=>answer(new URL(u).pathname,o);try{return await run()}finally{globalThis.fetch=old}};
const code=c=>e=>e.code===c;

test('GitHub errors become clear reasons',async()=>{
  for(const[s,h,c]of[[401,{},'token'],[403,{},'denied'],[403,{'x-ratelimit-remaining':'0'},'busy'],[429,{},'busy'],[404,{},'missing'],[409,{},'conflict'],[422,{},'conflict'],[502,{},'busy']])
    await using(()=>reply(s,{},h),()=>assert.rejects(G.call('t','/x'),code(c)));
  await using(()=>{throw new TypeError('no network')},()=>assert.rejects(G.call('t','/x'),code('offline')));
});

test('a public repo is refused',()=>using(u=>reply(200,u==='/user'?{login:'me'}:{private:false,full_name:'me/flipzy-data'}),()=>assert.rejects(G.find('t'),code('public'))));

test('reading copes with no file, a big file and a damaged file',async()=>{
  const link={token:'t',repo:'me/flipzy-data'};
  assert.equal(await using(()=>reply(404,{}),()=>G.read(link)),null);
  const big=await using(u=>reply(200,u.includes('/blobs/')?{encoding:'base64',content:G.pack('{"a":1}')}:{encoding:'none',content:'',sha:'s1'}),()=>G.read(link));
  assert.deepEqual(big,{sha:'s1',data:{a:1}});
  await using(()=>reply(200,{encoding:'base64',content:G.pack('{oops'),sha:'s'}),()=>assert.rejects(G.read(link),code('broken')));
});

const piece=(text,extra)=>({title:'t',text,at:5,secs:90,use:['a','b'],...extra});

test('writing from both devices is kept, with its mistake count and the day it was done',()=>{
  const withW=(writing,days={})=>({S:{...F.blank(),days},lists:{cards:{},talks:{},writing}});
  const base=withW({a:piece('one')},{[D]:{w:1}});
  const here=withW({a:piece('one',{mist:2}),b:piece('two')},{[D]:{w:2}});
  const there=withW({a:piece('one'),c:piece('three')},{[D]:{w:2}});
  const r=F.sync(base,here,there);
  assert.deepEqual(r.lists.writing,{a:piece('one',{mist:2}),b:piece('two'),c:piece('three')});
  assert.deepEqual(r.S.days[D],{w:3});
  assert.equal(F.streak(r.S.days,D),1);
  assert.deepEqual(F.readBackup(JSON.parse(JSON.stringify({app:'flipzy',version:F.VERSION,...r}))),r);
  assert.deepEqual(F.combine(r,r),r);
});

test('progress saved before writing was added still syncs',()=>{
  const old={S:F.blank(),lists:{cards:{},talks:{}}};
  const here={S:F.blank(),lists:{cards:{},talks:{},writing:{a:piece('one')}}};
  assert.deepEqual(F.sync(old,here,F.readBackup({app:'flipzy',version:1,...old})).lists.writing,{a:piece('one')});
});
