// Garde l'appli disponible sans connexion. Sert la copie gardée, puis la met à jour en arrière-plan.
const C='grimpidou-1';
const BASE=['./','index.html','css/style.css','js/app.js','js/visuels.js','js/gen-maths.js','js/gen-conj.js','manifest.webmanifest','img/icone.svg','img/icone-192.png','img/icone-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(BASE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('message',e=>{if(e.data?.garder)e.waitUntil(caches.open(C).then(c=>Promise.all(e.data.garder.map(u=>c.match(u).then(r=>r||c.add(u).catch(()=>{}))))))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 e.respondWith(caches.open(C).then(async c=>{const g=await c.match(r,{ignoreSearch:true});const n=fetch(r).then(x=>{if(x.ok)c.put(r,x.clone());return x}).catch(()=>g);return g||n}))});
