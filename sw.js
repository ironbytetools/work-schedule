const C='work-schedule-app';
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','icons.js','manifest.webmanifest','icon.png'])))});
addEventListener('activate',e=>e.waitUntil(clients.claim()));
addEventListener('fetch',e=>{
if(e.request.method!=='GET'||!e.request.url.startsWith(registration.scope))return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r}).catch(()=>caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true}))));
});
