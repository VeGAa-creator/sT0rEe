/* web app: push notifications (permission popup, device subscribe, admin manual send) */
(()=>{
if(!document.documentElement.classList.contains('vapp')||!('serviceWorker'in navigator)||!('PushManager'in window)||!('Notification'in window))return;
const KEY='BM8GIYiaVbllAapkgCH4ORf1f9ALO4U4B7pAx8sItQr5osDS8Ik4uqcM6HVBzyXoAd0oTs__rlgepMDMNYGkrjg',db=()=>window.vsb;
const bytes=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')+'='.repeat((4-s.length%4)%4)),c=>c.charCodeAt(0));
document.head.insertAdjacentHTML('beforeend',`<style>
.vgn{position:fixed;inset:0;z-index:2147483180;display:grid;align-items:end;background:#0005;font-family:Inter,system-ui,sans-serif}
.vgn>div{background:#faf8f2;color:#1c1b1a;border-radius:34px 34px 0 0;padding:10px 22px calc(env(safe-area-inset-bottom) + 20px);display:grid;gap:12px;text-align:center;animation:vgn .5s cubic-bezier(.22,1,.36,1)}
@keyframes vgn{from{transform:translateY(100%)}}
.vgn u{width:38px;height:5px;border-radius:9px;background:#0002;justify-self:center}
.vgn .vgn-i{width:64px;height:64px;border-radius:50%;justify-self:center;display:grid;place-items:center;font-size:28px;background:linear-gradient(#999,#222);margin-top:14px}
.vgn h3{margin:8px 0 0;font-size:24px}.vgn p{margin:0;font-size:15px;line-height:1.4}
.vgn .vgn-c{display:flex;gap:12px;align-items:center;text-align:left;background:#fff;border:1px solid #0001;border-radius:24px;padding:14px;box-shadow:0 10px 0 -5px #fff,0 16px 24px #0000000d;margin-bottom:8px}
.vgn .vgn-c img{width:46px;height:46px;border-radius:14px}.vgn .vgn-c b,.vgn .vgn-c small{display:block}
.vgn button{height:54px;border-radius:99px;border:1px solid #0002;background:#fff;color:#1c1b1a;font-weight:800;font-size:15px}.vgn button.vgn-m{background:#1f1e1d;color:#fff}
.vgn input,.vgn textarea{font:16px system-ui;padding:12px;border-radius:14px;border:1px solid #0003;background:#fff;color:#111}
#vgnb{position:fixed;left:12px;bottom:calc(env(safe-area-inset-bottom) + 96px);z-index:1500;width:46px;height:46px;border-radius:50%;border:0;background:#1f1e1d;font-size:20px}</style>`);
function sheet(html){const w=document.createElement('div');w.className='vgn';w.innerHTML=`<div><u></u>${html}</div>`;document.body.append(w);return w}
async function subscribe(){const reg=await navigator.serviceWorker.ready;
 const s=await reg.pushManager.getSubscription()||await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:bytes(KEY)});
 const j=s.toJSON(),r=await db().rpc('save_push',{p_endpoint:j.endpoint,p_p256dh:j.keys.p256dh,p_auth:j.keys.auth});if(r.error)throw r.error}
function ask(){const w=sheet(`<div class="vgn-i">🔔</div><h3>Allow notifications</h3><p>Order updates, messages aur naye offers turant paayein.</p>
<div class="vgn-c"><img src="icon-192-v4.png" alt=""><div><b>Your order has shipped</b><small>Tap to see order details.</small></div></div>
<button class="vgn-m">Allow Notifications</button><button class="vgn-l">Maybe later</button>`);
 w.querySelector('.vgn-l').onclick=()=>{try{localStorage.setItem('vg_push_later',Date.now())}catch(e){}w.remove()};
 w.querySelector('.vgn-m').onclick=async()=>{const ok=await Notification.requestPermission();w.remove();if(ok==='granted')subscribe().catch(console.error)}}
function composer(){const w=sheet(`<h3>Send notification</h3><input maxlength="80" placeholder="Title"><textarea rows="3" maxlength="200" placeholder="Message"></textarea><p></p><button class="vgn-m">Sabko bhejo</button><button class="vgn-l">Cancel</button>`),b=w.querySelector('.vgn-m'),msg=w.querySelector('p');
 w.querySelector('.vgn-l').onclick=()=>w.remove();
 b.onclick=async()=>{const title=w.querySelector('input').value.trim(),body=w.querySelector('textarea').value.trim();if(!title)return msg.textContent='Title likhein.';
  b.disabled=true;msg.textContent='Bhej rahe hain…';const r=await db().functions.invoke('push',{body:{title,body}});
  b.disabled=false;msg.textContent=r.error?'Nahi gaya: '+r.error.message:`${r.data.sent} device par bhej diya.`}}
(async function start(n){if(!db()||document.getElementById('vin')||document.getElementById('boot'))return n<600&&setTimeout(()=>start(n+1),500);
 const user=(await db().auth.getSession()).data.session?.user;
 if(!user){/* logout ke baad is phone par purane account ke notification na aayein */
  const s=await(await navigator.serviceWorker.ready).pushManager.getSubscription();return s&&s.unsubscribe()}
 if(Notification.permission==='granted')subscribe().catch(console.error);
 else if(Notification.permission==='default'){let t=0;try{t=+localStorage.getItem('vg_push_later')||0}catch(e){}if(Date.now()-t>2592e5)setTimeout(ask,900)}
 if((await db().from('profiles').select('role').eq('id',user.id).single()).data?.role==='admin'){
  const b=document.createElement('button');b.id='vgnb';b.textContent='📣';b.setAttribute('aria-label','Send notification');b.onclick=composer;document.body.append(b)}})(0);
})();
