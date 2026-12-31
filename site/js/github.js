// Talks to GitHub, and nothing else. Progress is one file in a private repo, and every save is a commit.
// Errors carry a short code: offline, token, denied, missing, conflict, busy or broken.
const G={
REPO:'flipzy-data',
FILE:'progress.json',
fail:code=>Object.assign(new Error(code),{code}),

async call(token,path,opts={}){
  let r;
  try{
    r=await fetch('https://api.github.com'+path,{cache:'no-store',signal:AbortSignal.timeout(25e3),...opts,headers:{Accept:'application/vnd.github+json',Authorization:'Bearer '+token,...(opts.body?{'Content-Type':'application/json'}:{})}});
    if(r.ok)return await r.json();
  }catch{throw G.fail('offline')}
  const slow=r.status===429||r.headers.get('x-ratelimit-remaining')==='0'||r.headers.has('retry-after');
  throw G.fail(r.status===401?'token':slow?'busy':r.status===403?'denied':r.status===404?'missing':r.status===409||r.status===422?'conflict':'busy');
},

// Text to base64 and back, safe for any language
pack(s){let b='';for(const x of new TextEncoder().encode(s))b+=String.fromCharCode(x);return btoa(b)},
unpack:s=>new TextDecoder().decode(Uint8Array.from(atob(s.replace(/\s/g,'')),c=>c.charCodeAt(0))),

// Finds the person's flipzy-data repo. Refuses one that isn't private.
async find(token){
  const me=await G.call(token,'/user'),r=await G.call(token,`/repos/${me.login}/${G.REPO}`);
  if(!r.private)throw G.fail('public');
  return{repo:r.full_name};
},

// The saved progress as {sha, data}, or null if nothing has been saved yet
async read({token,repo}){
  let f;
  try{f=await G.call(token,`/repos/${repo}/contents/${G.FILE}`)}catch(e){if(e.code==='missing')return null;throw e}
  // GitHub leaves out the content of files over 1 MB
  if(f.encoding!=='base64')f={...await G.call(token,`/repos/${repo}/git/blobs/${f.sha}`),sha:f.sha};
  try{return{sha:f.sha,data:JSON.parse(G.unpack(f.content))}}catch{throw G.fail('broken')}
},

// Saves only if the file is still the version we read. Otherwise it fails with "conflict".
write:({token,repo},data,sha)=>G.call(token,`/repos/${repo}/contents/${G.FILE}`,{method:'PUT',body:JSON.stringify({message:'Save progress',content:G.pack(JSON.stringify(data,null,1)+'\n'),...(sha?{sha}:{})})})
};
