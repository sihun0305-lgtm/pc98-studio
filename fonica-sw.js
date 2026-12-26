// Mobile shell only. Leave other pages and all third-party requests alone.
const base=self.registration.scope,version='fonica-player-stability-131-20261226';
const url=name=>new URL(name,base).href;
const scripts=['engine.js?v=stability-131-20261226','instruments.js','songs-lite.js?v=85','ui-04.js','ui-08.js','drum-808.js'].map(url);
const index=url('index.html');
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(version);
 await c.addAll([new Request(index,{cache:'reload'}),...scripts.map(u=>new Request(u,{cache:'force-cache'}))]);
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('fonica-player-')&&k!==version)await caches.delete(k);
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 const req=e.request;if(req.method!=='GET')return;
 if(scripts.includes(req.url)){
  e.respondWith(caches.open(version).then(async c=>await c.match(req)||fetch(req)));return;
 }
 const clean=req.url.split('?')[0];
 if(req.mode==='navigate'&&(clean===index||clean===base)){
  e.respondWith(fetch(req).then(r=>{if(!r.ok)throw Error();return r}).catch(async()=> (await caches.open(version)).match(index)));
 }
});
