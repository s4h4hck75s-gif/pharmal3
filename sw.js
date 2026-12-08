const V='pharmal3-v3',SHELL=['./','index.html','css/style.css','js/main.js','data.js','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  const shell=/\/(index\.html|css\/|js\/|data\.js)|\/$/.test(new URL(r.url).pathname);
  if(shell){ // réseau d'abord pour les mises à jour, cache en secours
    e.respondWith(fetch(r).then(x=>{const c=x.clone();caches.open(V).then(h=>h.put(r,c));return x}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))));
  }else{ // apps et PDF : cache d'abord (disponibles hors ligne après une première ouverture)
    e.respondWith(caches.match(r).then(m=>m||fetch(r).then(x=>{if(x.ok&&x.status===200){const c=x.clone();caches.open(V).then(h=>h.put(r,c))}return x})));
  }
});
