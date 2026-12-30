self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>l.length?l[0].focus():clients.openWindow('./pwa.html')))});

/* images and videos: serve from cache, refresh in background */
const C='vega-img-v1';
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||r.headers.has('range')||!/\.(webp|png|jpe?g|gif)$/i.test(new URL(r.url).pathname))return;
e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(r),net=fetch(r).then(x=>{if(x.ok||x.type=='opaque')c.put(r,x.clone());return x});if(hit){net.catch(()=>{});return hit}return net}))});

/* push: app band ho tab bhi phone ki notification tray mein */
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(x){}
e.waitUntil(self.registration.showNotification(d.title||'VEGA Store',{body:d.body||'Tap to open.',icon:'icon-192-v4.png',tag:d.tag,vibrate:[80,40,80]}))});
