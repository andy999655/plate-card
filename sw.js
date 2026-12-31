const C='plate-4dde68a7',F=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('plate-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 const home=new URL('./',self.registration.scope).pathname;
 if(e.request.mode==='navigate'){if(u.pathname!==home&&u.pathname!==home+'index.html')return;
  const net=fetch('./',{cache:'no-cache'}).then(async r=>{if(r.ok&&!r.redirected&&(r.headers.get('content-type')||'').includes('text/html'))await(await caches.open(C)).put('./',r.clone());return r});
  e.waitUntil(net.catch(()=>{}));e.respondWith(caches.match('./').then(r=>r||net))}
 else e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
