// Only the cv40 path owns this cache. Leave other pages and caches alone.
const version='bigorange-cv40-v2';
const files=['./','./index.html','./short.html','./calc.html','./style.css','./cat.js','./bank.js','./diagrams.js','./practice.js','./manifest.webmanifest','./cat-192.png','./cat-512.png'];
const resources=new Set(files.map(p=>new URL(p,self.registration.scope).href));
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(version);
 await cache.addAll(files.map(f=>new Request(new URL(f,self.registration.scope),{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 const old=(await caches.keys()).filter(k=>k.startsWith('bigorange-cv40-v')&&k!==version);
 await Promise.all(old.map(k=>caches.delete(k)));
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return;
 const u=new URL(event.request.url);u.search='';u.hash='';
 if(!resources.has(u.href))return;
 event.respondWith((async()=>{
  const cached=await (await caches.open(version)).match(u.href);
  return cached||fetch(event.request);
 })());
});
