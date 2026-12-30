/* Opening screen (sirf web app): cards ka infinite wave + GET STARTED.
   Logged in -> main screen. Logged out -> ek card bahar aata hai aur wahi login card ban jaata hai. */
(()=>{
if(!document.documentElement.classList.contains('vapp'))return;
const stored=()=>{try{return !!localStorage.getItem('vega-store-auth')}catch(e){return false}};
/* intro card se login kiya aur page reload hua: dobara intro mat dikhao */
let auto=false;try{const f=sessionStorage.getItem('vg_intro_skip');sessionStorage.removeItem('vg_intro_skip');auto=!!f&&stored()}catch(e){}

const CARDS=[['bg/card1.jpg','BGMI','UC • Accounts • Popularity'],['bg/card2.jpg','Discord','Nitro • Boosts • Decors'],['bg/card4.jpg','GFX | VFX','Posters • Banners • Logos'],
['bg/pack1.jpg','Special UC','Special UC Packs'],['bg/card3.jpg','Giveaway','IDs • Nitro • OTT'],['a/15ad0f1f53.webp','Accounts','BGMI Accounts'],
['bg/card5.jpg','Other','Courses • Extra'],['bg/pack2.jpg','Posters Pack','Extreme GFX membership'],['a/879c024a12.webp','Popularity','10K to 100M'],['a/cce7c9fe84.webp','Room Cards','Advance Room Cards'],['a/637af278e2.webp','Tech','Websites • Bots • Apps']];
/* main screen ke card ka naam -> intro card */
const HOME={'BGMI':0,'DISCORD':1,'GFX | VFX':2,'GIVEAWAY':4,'OTHER':6,'TECH':10};
const N=CARDS.length,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const css=document.createElement('style');
css.textContent=`
#vin{position:fixed;inset:0;z-index:2147483200;background:#f4efd8;color:#14151c;overflow:hidden;touch-action:none;user-select:none;font-family:Inter,system-ui,sans-serif;transition:opacity .45s,transform .45s}
#vin.bye{opacity:0;transform:scale(1.08);pointer-events:none}
#vin{transition:opacity .45s,transform .45s,background-color .55s}
#vin.morph{background:transparent;pointer-events:none}
#vin .wave{touch-action:none;cursor:grab}
#vin .top,#vin .foot{transition:opacity .35s,translate .35s}
#vin.rush .foot,#vin.rush .top{opacity:0;translate:0 24px;pointer-events:none}
#vin .go:active{scale:.96}
#vin .top{position:absolute;left:18px;top:calc(env(safe-area-inset-top) + 18px);display:flex;gap:12px;align-items:center;z-index:200;font-weight:900;font-size:17px}
#vin .top i{font-style:normal;background:#ffd400;color:#000;font-size:11px;padding:5px 12px;border-radius:20px;letter-spacing:.06em}
#vin .wave{position:absolute;inset:0;perspective:900px}
#vin .cs{position:absolute;left:0;top:0;width:var(--w);height:var(--w);box-sizing:border-box;border-radius:10px;border:1px solid #8a7a4a66;background:linear-gradient(135deg,#ffffffd9,#ffffff73 40%,#ffffffb3);box-shadow:inset 0 0 0 5px #ffffff80,-6px 10px 14px #5a4a1a33;will-change:transform,opacity;backface-visibility:hidden;contain:layout style}
#vin .cs::before{content:"";position:absolute;left:5px;top:5px;bottom:5px;width:9%;border-right:1px solid #8a7a4a55;background:repeating-linear-gradient(#8a7a4a2b 0 2px,#0000 2px 6px)}
#vin .cs u{position:absolute;left:14%;top:7%;width:80%;height:86%;border-radius:50%;background:center/cover;box-shadow:0 0 0 3px #fff}
#vin .cs u::after{content:"";position:absolute;left:50%;top:50%;width:17%;height:17%;transform:translate(-50%,-50%);border-radius:50%;background:#f4efd8;box-shadow:0 0 0 6px #d9dde5cc,0 0 0 8px #fff6}
#vin .cs::after{content:"";position:absolute;inset:0;border-radius:inherit;background:linear-gradient(115deg,#0000 30%,#ffffff38 42%,#0000 55%)}
#vin .foot{position:absolute;left:0;right:0;bottom:0;padding:70px 22px calc(env(safe-area-inset-bottom) + 26px);background:linear-gradient(#f4efd800,#f4efd8e6 30%,#f4efd8);z-index:200}
#vin .foot small{display:block;font:500 12px ui-monospace,monospace;color:#7a7152}
#vin .foot h1{margin:6px 0 4px;font-size:40px;font-weight:600;letter-spacing:-.03em;color:#14151c}
#vin .foot p{margin:0 0 22px;color:#5d573f;font-size:14px}
#vin .go{display:flex;align-items:center;justify-content:space-between;width:100%;height:62px;padding:0 8px 0 0;border:0;border-radius:99px;background:#14151c;color:#fff;font:800 16px Inter,system-ui,sans-serif;letter-spacing:.1em;box-shadow:0 14px 28px #5a4a1a55;cursor:pointer}
#vin .go span{flex:1;padding-left:46px}
#vin .go i{width:46px;height:46px;border-radius:50%;background:#fff;color:#14151c;display:grid;place-items:center;font:400 22px system-ui}
#vin-dim{position:fixed;inset:0;z-index:2147483250;background:#f4efd8d9;transition:opacity .35s}
#vgx-pl.incard{z-index:2147483300!important;inset:auto!important;left:50%!important;top:50%!important;width:min(352px,92vw);height:min(600px,92dvh);margin:calc(min(600px,92dvh) / -2) 0 0 calc(min(352px,92vw) / -2);border-radius:26px;border:6px solid #ffffff;box-shadow:0 30px 60px #5a4a1a66,0 0 0 1px #8a7a4a33;animation:none!important}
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
let born=null,vw=0,fling=0,goal=null,hold=-1,drag=null,rush=0,morphing=false;
const born_at=performance.now(),lift=new Array(N).fill(0),clamp=v=>Math.max(0,Math.min(1,v)),mod=v=>((v%1)+1)%1;
const span=()=>innerWidth+Math.min(innerWidth*.62,innerHeight*.3,300)*1.25;
/* staggered reveal: loading screen hatte hi cards ek-ek karke, phir text aur button */
const parts=[V.querySelector('.top'),...V.querySelector('.foot').children];
parts.forEach(n=>n.style.opacity=0);
function reveal(now){born=now;
 parts.forEach((n,i)=>{n.style.opacity='';if(!calm)n.animate([{opacity:0,transform:'translateY(26px)'},{opacity:1,transform:'none'}],{duration:600,delay:500+i*110,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'})});
 if(auto)setTimeout(()=>{if(!busy){busy=true;launch()}},1500)}
function place(now){
 const W=innerWidth,H=innerHeight,w=Math.min(W*.62,H*.3,300);if(w!==vw)V.style.setProperty('--w',(vw=w)+'px');/* only on resize: restyling every frame made it lag */
 let best=9;
 C.forEach((e,i)=>{const p=mod(i/N+t);/* 0 = upar baayein, 1 = neeche daayein */
  /* stagger: one card after another, with a small settle at the end */
  const k=born===null?0:calm?1:clamp((now-born-p*N*85)/700),r=k===1?1:1+2.2*Math.pow(k-1,3)+1.2*Math.pow(k-1,2);
  lift[i]+=((i===hold?1:0)-lift[i])*.18;const l=lift[i];
  const x=-w*1.05+p*(W+w*1.25),y=H*(.08+.47*Math.pow(p,1.5))+Math.sin(p*Math.PI*2)*H*.025+(1-r)*H*.4;
  e.style.transform=`translate3d(${x}px,${y-l*26}px,${(p-.5)*60+l*90}px) rotateZ(${(20-p*34)*(1-l*.7)+(1-r)*30}deg) rotateY(${(48-p*22)*(1-l*.8)}deg) scale(${(1+l*.1)*(.7+.3*r)})`;
  const z=l>.3?150:Math.round(p*100),o=clamp(k*2.5).toFixed(2),v=i==out?'hidden':'';if(e._z!==z)e.style.zIndex=e._z=z;if(e._o!==o)e.style.opacity=e._o=o;if(e._v!==v)e.style.visibility=e._v=v;
  const d=Math.abs(p-.5);if(d<best){best=d;front=i}});
 if(front!==shown){shown=front;meta.textContent=String(front+1).padStart(2,'0')+' / '+N;h.textContent=CARDS[front][1];sub.textContent=CARDS[front][2]}
}
/* decode the art before the first card moves */
let decoded=false;Promise.all(CARDS.map(c=>{const im=new Image();im.src=c[0];return im.decode().catch(()=>{})})).then(()=>decoded=true);
(function frame(now){if(!V.isConnected||morphing)return;const dt=last?Math.min(now-last,50)/1000:.016;last=now;
 if(born===null){const boot=document.getElementById('boot');if((!boot||boot.style.opacity==='0')&&decoded||now-born_at>9000)reveal(now)}
 if(rush){const k=clamp((now-rush)/800);t+=dt*(.04+1.5*k*k)}
 else if(out<0&&!drag){
  if(goal!==null){const d=goal-t;t+=d*Math.min(1,dt*7);if(Math.abs(d)<.001)goal=null}
  else{t+=dt*(fling+(calm||hold>=0?0:1/26));fling*=Math.exp(-2.6*dt)}}
 place(now);requestAnimationFrame(frame)})(performance.now());
/* touch: swipe se cards ghumao, tap se card saamne lao */
const wave=V.querySelector('.wave');let lifted=0;
wave.onpointerdown=e=>{if(busy)return;const c=e.target.closest('.cs');clearTimeout(lifted);goal=null;fling=0;hold=c?C.indexOf(c):-1;
 drag={x:e.clientX,y:e.clientY,t,m:0,lt:t,at:e.timeStamp,v:0};wave.setPointerCapture(e.pointerId)};
wave.onpointermove=e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.m=Math.max(drag.m,Math.hypot(dx,dy));
 t=drag.t+(dx+dy*.6)/span();const ms=Math.max(8,e.timeStamp-drag.at);drag.v=(t-drag.lt)/ms*1000;drag.lt=t;drag.at=e.timeStamp;if(drag.m>10)hold=-1};
wave.onpointerup=wave.onpointercancel=e=>{if(!drag)return;const d=drag;drag=null;
 if(d.m<10&&hold>=0){goal=t+(mod(.5-mod(hold/N+t)+.5)-.5);navigator.vibrate&&navigator.vibrate(12);lifted=setTimeout(()=>hold=-1,1600)}
 else{hold=-1;if(e.timeStamp-d.at<90)fling=Math.max(-1.2,Math.min(1.2,d.v))}};
const leave=()=>{V.classList.add('bye');setTimeout(()=>V.remove(),480)};
/* cards tez ghoomte hain, phir wahi cards main screen ki apni jagah par ja baithte hain */
function launch(){
 if(calm)return leave();
 hold=-1;rush=performance.now();V.classList.add('rush');navigator.vibrate&&navigator.vibrate(20);
 const t0=performance.now();
 const find=()=>[...document.querySelectorAll('#vgx-va .c')].map(e=>({e,r:e.getBoundingClientRect(),n:(e.querySelector('h3')?.textContent||'').trim()}))
  .filter(o=>o.r.width&&o.r.top<innerHeight&&o.r.bottom>0).sort((a,b)=>a.r.top-b.r.top);
 /* wait until the main screen cards really exist, then move */
 setTimeout(function go(){
  const T=find();if(!T.length)return performance.now()-t0<5000?setTimeout(go,120):leave();
  morphing=true;V.classList.add('morph');
  const used=new Set(),ease='cubic-bezier(.65,0,.2,1)';let end=0;
  T.forEach(({e,r,n},i)=>{let k=HOME[n];if(k===undefined||used.has(k))k=C.findIndex((_,j)=>!used.has(j)&&!Object.values(HOME).includes(j));if(k<0)return;used.add(k);
   const c=C[k],w=c.offsetWidth,delay=i*110,dur=1100;end=Math.max(end,delay+dur);
   const frames=[{transform:c.style.transform,width:w+'px',height:w+'px'},
    {transform:`translate3d(${r.left+r.width/2-w*.6}px,${r.top+r.height/2-w*.6-24}px,60px)`,width:w*1.2+'px',height:w*1.2+'px',offset:.55},
    {transform:`translate3d(${r.left}px,${r.top}px,0px)`,width:r.width+'px',height:r.height+'px'}];
   /* trail: faded copies follow the same path */
   [.3,.18,.09].forEach((o,g)=>{const q=c.cloneNode(true);q.style.opacity=0;q.style.zIndex=1;c.parentNode.append(q);
    q.animate(frames.map(f=>({...f,opacity:o})),{duration:dur,delay:delay+(g+1)*65,easing:ease}).onfinish=()=>q.remove()});
   c.style.zIndex=200+i;c.style.visibility='';
   c.animate(frames,{duration:dur,delay,easing:ease,fill:'both'});
   c.animate([{opacity:1},{opacity:0}],{duration:320,delay:delay+dur,fill:'forwards'});
   e.animate([{opacity:0},{opacity:1}],{duration:300,delay:delay+dur-60,fill:'backwards'})});
  C.forEach((c,j)=>{if(!used.has(j))c.animate([{opacity:c.style.opacity,transform:c.style.transform},{opacity:0,transform:c.style.transform+' scale(1.5)'}],{duration:600,delay:j*30,fill:'both',easing:ease})});
  /* page starts zoomed in and settles */
  const va=document.getElementById('vgx-va');va.animate([{scale:'1.14',transformOrigin:`50% ${innerHeight/2}px`},{scale:'1',transformOrigin:`50% ${innerHeight/2}px`}],{duration:end,easing:ease});
  setTimeout(()=>V.remove(),end+420)},700);
}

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
 const mo=new MutationObserver(async()=>{if(x.isConnected)return;mo.disconnect();dim.remove();out=-1;busy=false;if(await session()){busy=true;launch()}});
 mo.observe(document.body,{childList:true});
}
btn.onclick=async()=>{if(busy)return;busy=true;if(await session())return launch();
 rush=performance.now();setTimeout(()=>{rush=0;fling=.6;loginCard()},650)};
})();
