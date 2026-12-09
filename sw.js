/* Estoque Mercado Líder — service worker (funciona sem internet) */
const V='eml-v2.0';
const SHELL=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
const ZX='https://cdn.jsdelivr.net/npm/@zxing/library@0.21.3/umd/index.min.js';
self.addEventListener('install',e=>{e.waitUntil((async()=>{const c=await caches.open(V);
  await Promise.all(SHELL.concat(ZX).map(u=>c.add(new Request(u,{cache:'reload'})).catch(()=>{})));self.skipWaiting()})())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==V)await caches.delete(k);await self.clients.claim()})())});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  if(u.origin===location.origin){ // rede primeiro: pega a versão nova quando há internet
    e.respondWith((async()=>{try{const n=await fetch(r);if(n.ok){const c=await caches.open(V);c.put(r.mode==='navigate'?'./index.html':r,n.clone())}return n}
      catch(err){const c=await caches.match(r.mode==='navigate'?'./index.html':r,{ignoreSearch:true});return c||caches.match('./index.html')}})());return}
  if(u.hostname==='cdn.jsdelivr.net'){e.respondWith(caches.match(r).then(c=>c||fetch(r).then(n=>{const cl=n.clone();caches.open(V).then(c=>c.put(r,cl));return n})));return}
});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil((async()=>{const l=await self.clients.matchAll({type:'window',includeUncontrolled:true});
  if(l.length)return l[0].focus();return self.clients.openWindow('./')})())});
