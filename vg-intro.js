/* Opening screen (sirf web app): cards ka infinite wave + GET STARTED.
   Logged in -> main screen. Logged out -> ek card bahar aata hai aur wahi login card ban jaata hai. */
(()=>{
if(!document.documentElement.classList.contains('vapp'))return;
const stored=()=>{try{return !!localStorage.getItem('vega-store-auth')}catch(e){return false}};
/* intro card se login kiya aur page reload hua: dobara intro mat dikhao */
try{const f=sessionStorage.getItem('vg_intro_skip');sessionStorage.removeItem('vg_intro_skip');if(f&&stored())return}catch(e){}

const CARDS=[['bg/card1.jpg','BGMI','UC • Accounts • Popularity'],['bg/card2.jpg','Discord','Nitro • Boosts • Decors'],['bg/card4.jpg','GFX | VFX','Posters • Banners • Logos'],
['bg/pack1.jpg','Special UC','Special UC Packs'],['bg/card3.jpg','Giveaway','IDs • Nitro • OTT'],['a/15ad0f1f53.webp','Accounts','BGMI Accounts'],
['bg/card5.jpg','Other','Courses • Extra'],['bg/pack2.jpg','Posters Pack','Extreme GFX membership'],['a/879c024a12.webp','Popularity','10K to 100M'],['a/cce7c9fe84.webp','Room Cards','Advance Room Cards']];
const N=CARDS.length,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const css=document.createElement('style');
css.textContent=`
#vin{position:fixed;inset:0;z-index:2147483200;background:#000;color:#fff;overflow:hidden;touch-action:none;user-select:none;font-family:Inter,system-ui,sans-serif;transition:opacity .45s,transform .45s}
#vin.bye{opacity:0;transform:scale(1.08);pointer-events:none}
#vin .top{position:absolute;left:18px;top:calc(env(safe-area-inset-top) + 18px);display:flex;gap:12px;align-items:center;z-index:200;font-weight:900;font-size:17px}
#vin .top i{font-style:normal;background:#ffd400;color:#000;font-size:11px;padding:5px 12px;border-radius:20px;letter-spacing:.06em}
#vin .wave{position:absolute;inset:0;perspective:900px}
#vin .cs{position:absolute;left:0;top:0;width:var(--w);height:var(--w);box-sizing:border-box;border-radius:10px;border:1px solid #ffffff8c;background:linear-gradient(135deg,#ffffff3d,#ffffff0a 40%,#ffffff24);box-shadow:inset 0 0 0 5px #ffffff17,-14px 18px 34px #000b;will-change:transform}
#vin .cs::before{content:"";position:absolute;left:5px;top:5px;bottom:5px;width:9%;border-right:1px solid #ffffff66;background:repeating-linear-gradient(#ffffff22 0 2px,#0000 2px 6px)}
#vin .cs u{position:absolute;left:14%;top:7%;width:80%;height:86%;border-radius:50%;background:center/cover;box-shadow:0 0 0 3px #ffffff55}
#vin .cs u::after{content:"";position:absolute;left:50%;top:50%;width:17%;height:17%;transform:translate(-50%,-50%);border-radius:50%;background:#000;box-shadow:0 0 0 6px #d9dde5cc,0 0 0 8px #fff6}
#vin .cs::after{content:"";position:absolute;inset:0;border-radius:inherit;background:linear-gradient(115deg,#0000 30%,#ffffff38 42%,#0000 55%)}
#vin .foot{position:absolute;left:0;right:0;bottom:0;padding:70px 22px calc(env(safe-area-inset-bottom) + 26px);background:linear-gradient(#0000,#000d 30%,#000);z-index:200}
#vin .foot small{display:block;font:500 12px ui-monospace,monospace;color:#9aa0a9}
#vin .foot h1{margin:6px 0 4px;font-size:40px;font-weight:600;letter-spacing:-.03em;color:#fff}
#vin .foot p{margin:0 0 22px;color:#b9bec7;font-size:14px}
#vin .go{display:flex;align-items:center;justify-content:space-between;width:100%;height:62px;padding:0 8px 0 0;border:0;border-radius:99px;background:#fff;color:#000;font:800 16px Inter,system-ui,sans-serif;letter-spacing:.1em;box-shadow:0 10px 30px #ffffff30;cursor:pointer}
#vin .go span{flex:1;padding-left:46px}
#vin .go i{width:46px;height:46px;border-radius:50%;background:#000;color:#fff;display:grid;place-items:center;font:400 22px system-ui}
#vin-dim{position:fixed;inset:0;z-index:2147483250;background:#000c;transition:opacity .35s}
#vgx-pl.incard{z-index:2147483300!important;inset:auto!important;left:50%!important;top:50%!important;width:min(352px,92vw);height:min(600px,92dvh);margin:calc(min(600px,92dvh) / -2) 0 0 calc(min(352px,92vw) / -2);border-radius:26px;border:6px solid #ffffff;box-shadow:0 30px 80px #000,0 0 0 1px #fff8;animation:none!important}
#vgx-pl.incard::before{content:"";position:absolute;left:0;right:0;top:0;height:190px;background:var(--art) center/cover;-webkit-mask-image:linear-gradient(#000 60%,#0000);mask-image:linear-gradient(#000 60%,#0000)}
#vgx-pl.incard :is(.pl-face,.pl-hill,.pl-g,.pl-d){display:none}
#vgx-pl.incard .pl-a,#vgx-pl.incard .pl-b{position:absolute;left:0;right:0;top:auto;bottom:0;padding:0 24px 24px}
#vgx-pl.incard .pl-b{max-height:100%;overflow-y:auto}
#vgx-pl.incard.form::before{height:110px}
#vgx-pl.incard .pl-msg{position:absolute;left:12px;right:12px;bottom:4px;top:auto;margin:0;z-index:4;font-size:12px;text-align:center}
`;
document.head.append(css);
const V=document.createElement('div');V.id='vin';
V.innerHTML=`<div class="top">V€GA<i>STORE</i></div><div class="wave">${CARDS.map(c=>`<div class="cs"><u style="background-image:url(${c[0]})"></u></div>`).join('')}</div>
<div class="foot"><small></small><h1></h1><p></p><button class="go"><span>GET STARTED</span><i>→</i></button></div>`;
document.body.append(V);
const C=[...V.querySelectorAll('.cs')],meta=V.querySelector('small'),h=V.querySelector('h1'),sub=V.querySelector('p'),btn=V.querySelector('.go');
let t=0,last=0,front=0,shown=-1,out=-1,busy=false;
function place(){
 const W=innerWidth,H=innerHeight,w=Math.min(W*.62,H*.3,300);V.style.setProperty('--w',w+'px');
 let best=9;
 C.forEach((e,i)=>{const p=(i/N+t)%1;/* 0 = upar baayein, 1 = neeche daayein */
  const x=-w*1.05+p*(W+w*1.25),y=H*(.08+.47*Math.pow(p,1.5))+Math.sin(p*Math.PI*2)*H*.025;
  e.style.transform=`translate3d(${x}px,${y}px,${(p-.5)*60}px) rotateZ(${20-p*34}deg) rotateY(${48-p*22}deg)`;
  e.style.zIndex=Math.round(p*100);e.style.visibility=i==out?'hidden':'';
  const d=Math.abs(p-.5);if(d<best){best=d;front=i}});
 if(front!==shown){shown=front;meta.textContent=String(front+1).padStart(2,'0')+' / '+N;h.textContent=CARDS[front][1];sub.textContent=CARDS[front][2]}
}
(function frame(now){if(!V.isConnected)return;const dt=last?Math.min(now-last,50):16;last=now;if(!calm&&out<0){t=(t+dt/26000)%1}place();requestAnimationFrame(frame)})(performance.now());
const leave=()=>{V.classList.add('bye');setTimeout(()=>V.remove(),480)};

async function session(){try{const db=window.vsb;if(db){const r=await db.auth.getSession();return !!r.data.session}}catch(e){}return stored()}
function loginCard(){
 const open=window.VA&&window.VA.__ax;if(!open){busy=false;sub.textContent='Loading… ek baar phir tap karein.';return}
 const i=front,src=C[i].getBoundingClientRect();
 open();const x=document.getElementById('vgx-pl');if(!x){busy=false;return}
 out=i;x.classList.add('incard');x.style.setProperty('--art',`url(${CARDS[i][0]})`);
 const dim=document.createElement('div');dim.id='vin-dim';document.body.append(dim);
 const z=x.getBoundingClientRect(),from=`perspective(1200px) translate(${src.left+src.width/2-z.left-z.width/2}px,${src.top+src.height/2-z.top-z.height/2}px) scale(${src.width/z.width},${src.height/z.height}) rotateY(48deg) rotateZ(4deg)`;
 if(!calm){x.animate([{transform:from},{transform:'perspective(1200px) translate(0,-18px) scale(1.04) rotateY(-9deg)',offset:.75},{transform:'none'}],{duration:850,easing:'cubic-bezier(.2,.8,.2,1)'});dim.animate([{opacity:0},{opacity:1}],400)}
 x.addEventListener('click',e=>{if(e.target.closest('.pl-go,.pl-dc'))try{sessionStorage.setItem('vg_intro_skip','1')}catch(err){}},true);
 /* ✕ dabane par card wave mein wapas; kahin aur se login ho gaya to main screen */
 const mo=new MutationObserver(async()=>{if(x.isConnected)return;mo.disconnect();dim.remove();out=-1;busy=false;if(await session())leave()});
 mo.observe(document.body,{childList:true});
}
btn.onclick=async()=>{if(busy)return;busy=true;if(await session())leave();else loginCard()};
})();
