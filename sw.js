const CACHE="body-quest-web-a8fb9e83d918eb2b";
const ASSETS=["./_expo/static/js/web/index-e351816c84fece6c9d8da81bdfff5ca8.js","./apple-touch-icon.png","./favicon.ico","./icon-192.png","./icon-512.png","./index.html","./manifest.webmanifest"];
self.addEventListener("install", e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("body-quest-web-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||new URL(e.request.url).origin!==self.location.origin)return;if(e.request.mode==="navigate"){e.respondWith(fetch(e.request).catch(()=>caches.match(new URL("./index.html",self.registration.scope).href)));return;}if(ASSETS.some(a=>new URL(a,self.registration.scope).href===e.request.url)){e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));}});
