self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>l.length?l[0].focus():clients.openWindow('./pwa.html')))});

/* images and videos: serve from cache, refresh in background */
const C='vega-img-v1';
/* intro video phone mein save: agli baar turant chale */
const V='vega-vid-v1';
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||!r.url.endsWith('/vid/intro.mp4'))return;
e.respondWith((async()=>{const c=await caches.open(V);let hit=await c.match(r.url);
if(!hit){const x=await fetch(r.url,{mode:'cors'});if(x.status!=200)return x;await c.put(r.url,x.clone());hit=x}
const h=r.headers.get('range');if(!h)return hit;
const b=await hit.arrayBuffer(),m=/bytes=(\d+)-(\d*)/.exec(h),from=m?+m[1]:0,to=m&&m[2]?Math.min(+m[2],b.byteLength-1):b.byteLength-1;
return new Response(b.slice(from,to+1),{status:206,headers:{'Content-Type':'video/mp4','Accept-Ranges':'bytes','Content-Length':String(to-from+1),'Content-Range':`bytes ${from}-${to}/${b.byteLength}`}})})().catch(()=>fetch(r)))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||r.headers.has('range')||!/\.(webp|png|jpe?g|gif)$/i.test(new URL(r.url).pathname))return;
e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(r),net=fetch(r).then(x=>{if(x.ok||x.type=='opaque')c.put(r,x.clone());return x});if(hit){net.catch(()=>{});return hit}return net}))});

/* push: app band ho tab bhi phone ki notification tray mein */
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(x){}
e.waitUntil(self.registration.showNotification(d.title||'VEGA Store',{body:d.body||'Tap to open.',icon:'icon-192-v5.png',tag:d.tag,vibrate:[80,40,80]}))});
