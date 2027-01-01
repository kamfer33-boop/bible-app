// Everything you save. Each item is one document with a time stamp; the newest copy wins.
// Kept on this device, and in your private Claude storage when the page runs on claude.ai.
const Store=(()=>{
  const KEY='mybible',docs={},subs=[];let db=null,uid=null,cloud=null,busy={},again={},assets=null;
  try{Object.assign(docs,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch{}
  const local=()=>{try{localStorage.setItem(KEY,JSON.stringify(docs));return true}catch{return false}};
  const push=async id=>{
    if(!cloud)return;if(busy[id]){again[id]=1;return}busy[id]=1;
    try{await db.doc('data/users/'+uid+'/'+id).set(docs[id]);api.error=false}catch{api.error=true}
    busy[id]=0;if(again[id]){again[id]=0;push(id)}};
  const put=(id,o)=>{docs[id]={...o,t:Date.now()};const ok=local();push(id);if(!ok&&!cloud)api.error=true;return docs[id]};
  // photo files kept on the device when there is no upload space
  const idb=()=>new Promise((ok,no)=>{const r=indexedDB.open('mybible-photos',1);r.onupgradeneeded=()=>r.result.createObjectStore('p');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
  const tx=async(mode,f)=>{const d=await idb();return new Promise((ok,no)=>{const s=d.transaction('p',mode),q=f(s.objectStore('p'));s.oncomplete=()=>ok(q.result);s.onerror=()=>no(s.error)})};
  const urls={};
  const api={docs,put,error:false,onchange:f=>subs.push(f),
    get:(id,d={})=>docs[id]&&!docs[id].del?docs[id]:d,
    del:id=>put(id,{del:1}),
    all:k=>Object.entries(docs).filter(([,v])=>v.k===k&&!v.del).map(([id,v])=>({id,...v})),
    where:()=>cloud?'your private Claude storage':'this device only',
    async savePhoto(blob){
      await api.ready;
      if(assets){const a=await assets.upload(blob);return{src:'blob',ref:a.id}}
      const ref='p'+Date.now()+Math.random().toString(36).slice(2,6);await tx('readwrite',s=>s.put(blob,ref));return{src:'idb',ref}},
    async photoURL(p){
      if(p.src==='blob')return'/_blob/'+encodeURIComponent(p.ref);
      if(!urls[p.ref]){const b=await tx('readonly',s=>s.get(p.ref));if(!b)throw Error('missing');urls[p.ref]=URL.createObjectURL(b)}return urls[p.ref]},
    // Voice notes: one document each, outside the synced notes, with a copy on this device
    async saveAudio(blob){
      const id='a'+Date.now();let here=true;try{await tx('readwrite',s=>s.put(blob,id))}catch{here=false}
      if(cloud)try{const d=await new Promise((ok,no)=>{const r=new FileReader;r.onload=()=>ok(r.result.split(',')[1]);r.onerror=no;r.readAsDataURL(blob)});await db.doc('data/users/'+uid+'/lists/audio/'+id).set({d,m:blob.type});return{id,cloud:true}}catch{}
      if(!here)throw Error('save');return{id,cloud:false}},
    // a prayer spoken aloud: written again and again while it is recorded, on this phone only
    async putAudio(id,blob){delete urls[id];await tx('readwrite',s=>s.put(blob,id))},
    async audioSize(id){try{return(await tx('readonly',s=>s.get(id)))?.size||0}catch{return 0}},
    async audioURL(id){
      if(urls[id])return urls[id];let b=null;try{b=await tx('readonly',s=>s.get(id))}catch{}
      if(!b){await api.ready;if(!db)throw Error('missing');const x=await db.doc('data/users/'+uid+'/lists/audio/'+id).get();if(!x.exists)throw Error('missing');const{d,m}=x.data();b=new Blob([Uint8Array.from(atob(d),c=>c.charCodeAt(0))],{type:m})}
      return urls[id]=URL.createObjectURL(b)},
    async dropAudio(id){try{await tx('readwrite',s=>s.delete(id))}catch{}if(db)try{await db.doc('data/users/'+uid+'/lists/audio/'+id).delete()}catch{}},
    // One file with everything, for a phone that keeps its own data
    async pack(){
      const files={},b64=b=>new Promise((ok,no)=>{const r=new FileReader;r.onload=()=>ok(r.result);r.onerror=no;r.readAsDataURL(b)}),out=JSON.parse(JSON.stringify(docs));let missing=0;
      let keys=[];try{keys=await tx('readonly',s=>s.getAllKeys())}catch{}
      for(const k of keys)files[k]=await b64(await tx('readonly',s=>s.get(k)));
      // photos and recordings that live in the Claude storage go into the file too
      const jobs=[],walk=o=>{if(!o||typeof o!=='object')return;if(o.src==='blob'&&o.ref)jobs.push([o,1]);else if(typeof o.id==='string'&&/^a\d{13}$/.test(o.id)&&!files[o.id])jobs.push([o,0]);Object.values(o).forEach(walk)};
      Object.values(out).forEach(o=>o.del||walk(o));
      for(const[o,pic]of jobs)try{const k=pic?'p'+String(o.ref).replace(/[^\w-]/g,''):o.id;if(!files[k]){const r=await fetch(pic?'/_blob/'+encodeURIComponent(o.ref):await api.audioURL(o.id));if(!r.ok)throw Error();files[k]=await b64(await r.blob())}if(pic){o.src='idb';o.ref=k}}catch{missing++}
      return{app:'mybible',saved:new Date().toISOString(),docs:out,files,...(missing?{missing}:{})}},
    async unpack(x){
      if(x?.app!=='mybible'||!x.docs||typeof x.docs!=='object')throw Error('format');
      for(const[k,d]of Object.entries(x.files||{})){const m=/^data:([^,]*?);base64,(.*)$/.exec(d);if(m)await tx('readwrite',s=>s.put(new Blob([Uint8Array.from(atob(m[2]),c=>c.charCodeAt(0))],{type:m[1]}),k))}
      Object.entries(x.docs).forEach(([id,v])=>{const{t,...o}=v;put(id,o)});if(api.error)throw Error('save')},
    // For the Save button: reads back what is really on the phone. Gives the photos that are missing, or null when the writing itself isn't there
    async check(pics=[]){
      if(!local()&&!cloud)return null;
      if(!cloud){try{const x=JSON.parse(localStorage.getItem(KEY));if(Object.entries(docs).some(([k,v])=>x[k]?.t!==v.t))return null}catch{return null}}
      const bad=[];for(const p of pics)if(p.pic.src==='idb'){let b=null;try{b=await tx('readonly',s=>s.get(p.pic.ref))}catch{}if(!b?.size)bad.push(p)}return bad},
    async dropPhoto(p){try{p.src==='blob'?await assets?.delete(p.ref):await tx('readwrite',s=>s.delete(p.ref))}catch{}}};
  // resolves once the first cloud read has answered, or there is no cloud
  api.ready=(async()=>{
    if(!window.claude?.use)return;
    const[d,u,a]=await Promise.all(['db','user','assets'].map(x=>window.claude.use(x).catch(()=>null)));
    assets=a;if(!d||!u)return;uid=await u.id();if(!uid)return;db=d;
    await new Promise(done=>{let first=true;setTimeout(done,10000);
      db.collection('data/users/'+uid).onSnapshot(s=>{
        const seen={};let ch=false;
        s.docs.forEach(x=>{const v=x.data();seen[x.id]=v;if(!docs[x.id]||(v.t||0)>(docs[x.id].t||0)){docs[x.id]={...v};ch=true}});
        if(ch)local();
        if(first&&!s.metadata?.fromCache){first=false;cloud=true;Object.keys(docs).forEach(id=>{if(!seen[id]||(docs[id].t||0)>(seen[id].t||0))push(id)});done()}
        if(ch)subs.forEach(f=>f())},()=>{api.error=true;done()})})
  })().catch(()=>{});
  return api})();
