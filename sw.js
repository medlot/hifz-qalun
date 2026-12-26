const C='mushaf-1',F=['./','pages.json','words.json','glyphs.json','labels.json','surahs.json','stories.json','tafsir.json','amiri.woff2','manifest.webmanifest','icon-192.png'];
const get=u=>new Request(u,{cache:'reload'});
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(async c=>{for(const u of F)if(u==='./'||u==='stories.json'||!await c.match(u))await c.add(get(u))}).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
  const keep=n=>{if(n.ok||n.type==='opaque'){const k=n.clone();caches.open(C).then(c=>c.put(r.mode==='navigate'?'./':r,k))}return n};
  // الصفحة: الأحدث من الشبكة، ثم المحفوظ عند انقطاعها
  if(r.mode==='navigate'){const t=new Promise((_,x)=>setTimeout(x,3000));e.respondWith(Promise.race([fetch(r,{cache:'no-cache'}),t]).then(keep).catch(()=>caches.match('./')));return}
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r).then(keep)))});
