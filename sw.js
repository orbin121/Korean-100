// Change the version number whenever you edit any file
const CACHE="ko100-v1";
const FILES=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","icon-maskable.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith("ko100-")&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;
const u=new URL(r.url);
if(u.origin!==location.origin&&!/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))return;
e.respondWith(caches.open(CACHE).then(async c=>{const hit=await c.match(r);if(hit)return hit;
const res=await fetch(r);if(res.ok||res.type==="opaque")c.put(r,res.clone());return res}))});
