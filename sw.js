const C="dhman-v8",FILES=["./","index.html","faq.js","manifest.webmanifest","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(FILES.map(f=>c.add(f).catch(()=>{})))));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener("fetch",e=>{
 if(e.request.method!=="GET")return;
 // الصفحة نفسها تُجلب دائماً من الشبكة متجاوزة مخزن المتصفح، حتى يرى المستخدم آخر نسخة فوراً
 const fresh=e.request.mode==="navigate";
 const go=fresh?fetch(e.request.url,{cache:"reload"}):fetch(e.request);
 e.respondWith(go.then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp)).catch(()=>{});return r}).catch(()=>caches.match(e.request).then(m=>m||caches.match("index.html"))));
});
