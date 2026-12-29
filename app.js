(()=>{
const q=new URLSearchParams(location.search),demo=q.get('demo'),R=document.documentElement;
const solo=matchMedia('(display-mode: standalone)').matches||!!navigator.standalone;
let app=!q.has('web')&&(solo||q.has('app'));
let back=false;try{back=Date.now()-(+localStorage.getItem('vg_back')||0)<6e5;if(solo)localStorage.setItem('vg_inst','1')}catch(e){}
try{if(app||Date.now()-(+localStorage.getItem('vg_back')||0)<6e5)sessionStorage.setItem('vg_app','1');app=app||(!q.has('web')&&sessionStorage.getItem('vg_app')=='1');localStorage.removeItem('vg_back')}catch(e){}
const el=(h)=>{document.body.insertAdjacentHTML('beforeend',h);return document.body.lastElementChild};
let ev=window.vgBip;const vi=el('<button id="vgx-vi">Install app</button>'),phone=matchMedia('(pointer:coarse)').matches;
if(!solo&&(phone||ev))vi.className='on';
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ev=e;if(!solo)vi.className='on'});
addEventListener('appinstalled',()=>vi.className='');
vi.onclick=async()=>{ev=ev||window.vgBip;if(ev){ev.prompt();await ev.userChoice;ev=window.vgBip=null;return}
 const ios=/iphone|ipad|ipod/i.test(navigator.userAgent),h=el(`<div id="vgx-how"><div><b>VEGA app install karein</b><p>${ios?'Safari mein is site ko kholein, Share button dabayein, phir “Add to Home Screen”.':'Chrome mein is site ko kholein, ⋮ menu dabayein, phir “Install app” ya “Add to Home screen”.'}</p><button>OK</button></div></div>`);h.onclick=e=>{if(e.target==h||e.target.tagName=='BUTTON')h.remove()}};
if('serviceWorker' in navigator&&location.protocol!='file:')navigator.serviceWorker.register('sw.js').catch(()=>{});
if(!app)return;R.classList.add('vapp');try{localStorage.removeItem('vx_auth_pending')}catch(e){}
const va=el('<div id="vgx-va"><div id="vgx-vl"></div></div>'),vh=el('<header id="vgx-vh"><b><img src="icon-192-v3.png" alt="">V<i class="eu">€</i>GA</b><button id="vgx-vme">Login</button><button id="vgx-vbal" hidden><span>₹0</span><i>+</i></button></header>');
const I={Home:'M4 10l8-6 8 6v9a1 1 0 01-1 1H5a1 1 0 01-1-1z',Category:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',Save:'M7 7h9v14l-4.5-3L7 21zM10 7V4h9v13l-3-2',Profile:'M12 4a4 4 0 110 8 4 4 0 010-8zM5 20c0-7 14-7 14 0z'};
const NAV=[['Home',I.Home],['Dashboard',I.Category],['Updates',0],['Store',1],['Profile',I.Profile]];
const vn=el('<div id="vgx-vn">'+NAV.map(([k,d])=>`<button data-t="${k}" aria-label="${k}">${d===1?'<img class="bag" src="bag-nav.png" alt="">':d?`<svg viewBox="0 0 24 24"><path d="${d}"/></svg>`:'<img class="bell" src="bell.png" alt="">'}<span>${k}</span></button>`).join('')+'</div>');
const vs=el('<div id="vgx-vs"><div><p>Add money to VEGA Vault</p><button data-a="100">₹100</button><button data-a="500">₹500</button><button data-a="1000">₹1000</button><input type="number" min="10" max="50000" placeholder="Amount (₹10 – ₹50,000)"><button class="go">Add money</button></div></div>');
const an=el('<div id="vgx-an"></div>');
const ab=document.createElement('button');ab.dataset.t='Admin';ab.setAttribute('aria-label','Admin');ab.hidden=true;ab.innerHTML='<svg viewBox="0 0 24 24"><path d="M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/></svg><span>Admin</span>';vn.insertBefore(ab,vn.children[vn.children.length-1]);
const $=s=>document.querySelector(s),auth=()=>{const b=$('#tb #auth button');b&&b.click()};
const sel=t=>[...vn.children].forEach(b=>b.classList.toggle('on',b.dataset.t==t));sel('Home');
const close=()=>{const m=$('#modal');if(m)m.classList.remove('on');if($('#stage').classList.contains('open'))$('#back').click()};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* announcements: full black page, one list, slow fluffy auto-scroll (Supabase table: announcements) */
let anRaf=0;
const calmA=matchMedia('(prefers-reduced-motion:reduce)').matches,EASE='cubic-bezier(.22,1,.36,1)';
const fadeOut=n=>{if(calmA||n._out)return calmA&&n.remove();n._out=1;n.style.pointerEvents='none';n.animate([{opacity:1,transform:'none'},{opacity:0,transform:'scale(.96)'}],{duration:260,easing:EASE,fill:'forwards'}).onfinish=()=>n.remove()};
const closeAn=()=>{cancelAnimationFrame(anRaf);sel('Home');if(!an.classList.contains('on')||an._c)return;
 an._c=an.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateY(14%) scale(.94)'}],{duration:calmA?1:300,easing:EASE,fill:'forwards'});
 an._c.onfinish=()=>{an.className='';an.innerHTML='';an._c.cancel();an._c=null}};
an.onclick=e=>{if(e.target.closest('.x'))closeAn()};
async function openAn(){
 if(an._c){an._c.cancel();an._c=null}
 an.style.transformOrigin='50% 100%';
 an.innerHTML=`<div class="ap"><div class="ah"><b>Updates</b><button class="x" aria-label="Close">✕</button></div><div class="stk"><i class="rail"></i><u class="mark"></u><p class="e">Loading…</p></div><p class="dt"></p></div>`;
 an.className='on';
 const box=an.querySelector('.stk'),dt_=an.querySelector('.dt'),mine=an.querySelector('.ap');
 let rows=[];
 try{const c=getSb();if(c){const get=q=>q.order('created_at',{ascending:false}).limit(30).then(r=>r.data||[]);
  const [a,n]=await Promise.all([get(c.from('announcements').select('*')),user?get(c.from('notifications').select('*').eq('user_id',user.id)):[]]);
  try{localStorage.setItem('vg_seen',a[0]?.created_at||'')}catch(e){}dot(false);
  rows=[...a.map(r=>({...r,kind:'📣',head:'Announcement'})),...n.map(r=>({...r,kind:'🔔',head:r.title||'Notification'}))].sort((x,y)=>new Date(y.created_at)-new Date(x.created_at))}}catch(e){}
 if(!mine.isConnected)return;
 if(!rows.length&&demo)rows=['New UC packs are live','Your order is confirmed','Poster pack added','Weekend giveaway','Wallet top-up received','Server boosts restocked'].map((b,i)=>({body:b+'. Demo update for preview.',kind:i%2?'🔔':'📣',head:i%2?'Notification':'Announcement',created_at:new Date(Date.now()-i*864e5).toISOString()}));
 const msg=box.querySelector('.e');if(!rows.length){msg.textContent='Abhi koi update nahi hai.';return}msg.remove();
 const N=rows.length,K=rows.map(r=>{const e=document.createElement('article');e.className='uc';
  e.innerHTML=`<div class="fc"><div class="pl"><i>${r.kind}</i><b>${esc(r.head)}</b></div>${r.image_path?`<img src="${esc(/^https?:/.test(r.image_path)?r.image_path:getSb().storage.from('post-images').getPublicUrl(r.image_path).data.publicUrl)}" alt="">`:''}<p>${esc(r.body||'')}</p></div><u class="sh"></u><span class="bk3">${r.kind}</span>`;box.append(e);return e});
 const mark=box.querySelector('.mark'),calm_=matchMedia('(prefers-reduced-motion:reduce)').matches;
 let p=0,goal=0,dir=1,wait=2.2,hand=0,until=0,y0=null,p0=0,moved=false,last=0,shown=-1,H=box.clientHeight;
 const clampP=v=>Math.max(0,Math.min(N-1,v));
 box.onpointerdown=e=>{y0=e.clientY;p0=p;moved=false;box.setPointerCapture(e.pointerId);until=performance.now()+4000};
 box.onpointermove=e=>{if(y0==null)return;const d=y0-e.clientY;if(Math.abs(d)>6)moved=true;if(moved){goal=clampP(p0+d/90);until=performance.now()+4000}};
 box.onpointerup=box.onpointercancel=e=>{if(y0==null)return;y0=null;if(moved)goal=Math.round(goal);else{const c=document.elementFromPoint(e.clientX,e.clientY)?.closest('.uc');if(c)c.classList.toggle('full')}};
 box.onwheel=e=>{goal=clampP(Math.round(goal)+Math.sign(e.deltaY));until=performance.now()+4000};
 const draw=()=>{K.forEach((c,k)=>{const d=k-p,a=Math.abs(d),past=Math.max(0,Math.min(1,-d))*hand,vis=a<3.6||(past>0&&d>-5.5);
   if(c._v!==vis)c.style.visibility=(c._v=vis)?'visible':'hidden';if(!vis)return;
   const peek=Math.sign(d)*Math.min(a,1)*44+Math.sign(d)*Math.max(0,a-1)*30,sc=1-Math.min(a,3)*.08;
   const n=Math.min(5,Math.max(1,-d)),sx=(((k%5)-2)*62),sy=innerHeight-box.getBoundingClientRect().top-c.offsetHeight/2-8;
   const mix=(u,v)=>u+(v-u)*past,w=c.offsetWidth,h=c.offsetHeight;
   c.style.transform=`translate(-50%,-50%) translate3d(${mix(0,sx).toFixed(1)}px,${mix(peek,sy-H/2+h/2).toFixed(1)}px,0) rotate(${mix(0,((k%2)?1:-1)*(14+n*2)).toFixed(1)}deg) perspective(700px) rotateY(${(past*180).toFixed(1)}deg) scale(${mix(sc,86/w).toFixed(3)},${mix(sc,86/h).toFixed(3)})`;
   c.style.zIndex=past>.5?60+k%30:50-Math.round(a*10);
   c.lastElementChild.previousElementSibling.style.opacity=(Math.min(.8,a*.3)*(1-past)).toFixed(2);
   c.style.opacity=past>0?1:Math.max(0,Math.min(1,3.6-a)).toFixed(2);
   c.classList.toggle('flip',past>.5)});
  const cur=Math.round(p);if(cur!==shown){shown=cur;dt_.textContent=new Date(rows[cur].created_at).toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'});mark.style.transform=`translateY(${N>1?cur/(N-1)*200-100:0}px)`;K.forEach((c,k)=>k!=cur&&c.classList.remove('full'))}};
 const loop=now=>{if(!mine.isConnected)return;const s=Math.min((now-(last||now))/1000,.05);last=now;
  const manual=now<until||y0!=null;
  if(!manual&&!calm_&&N>1&&!box.querySelector('.full')){wait-=s;if(wait<=0){wait=2.8;if(goal>=N-1)dir=-1;if(goal<=0)dir=1;goal=clampP(Math.round(goal)+dir)}}
  const hg=manual?1:0,op=p,oh=hand;p+=(goal-p)*(1-Math.exp(-(manual?14:4)*s));hand+=(hg-hand)*(1-Math.exp(-7*s));
  if(Math.abs(p-op)>.0005||Math.abs(hand-oh)>.001||shown<0)draw();
  anRaf=requestAnimationFrame(loop)};
 cancelAnimationFrame(anRaf);anRaf=requestAnimationFrame(loop);
}
const dot=v=>vn.querySelector('[data-t=Updates]').classList.toggle('new',v);
const checkNew=async()=>{const c=getSb();if(!c)return setTimeout(checkNew,500);const {data}=await c.from('announcements').select('created_at').order('created_at',{ascending:false}).limit(1);let s='';try{s=localStorage.getItem('vg_seen')||''}catch(e){}dot(!!data?.[0]&&data[0].created_at!==s&&!an.classList.contains('on'))};
setTimeout(checkNew,0);setInterval(()=>{if(!document.hidden)checkNew()},30000);
document.head.insertAdjacentHTML('beforeend','<link rel="stylesheet" href="vg-admin.css">');
{const n=document.createElement('script');n.src='vg-admin.js';document.body.append(n)}
/* system bars take the screen colour */
document.querySelectorAll('meta[name=theme-color]').forEach(m=>m.content='#fffdf3');
vn.onclick=e=>{const b=e.target.closest('button');if(!b)return;const t=b.dataset.t;
if(t=='Admin'){closeAn();close();sel('Admin');window.vgCards?vgCards.open():window.vgGoAdmin&&vgGoAdmin();return}
closeFold();const so=$('#vgx-soon');so&&fadeOut(so);$('#vgx-me')&&fadeOut($('#vgx-me'));if(t=='Updates'){sel(t);return openAn()}
closeAn();close();$('#va')&&$('#va').classList.remove('on');window.closePost&&closePost();window.setOpen&&setOpen(false);sel(t);
if(t=='Home')va.scrollTo({top:0,behavior:'smooth'});
if(t=='Dashboard'&&window.VAPP)window.openPage('dash');
if(t=='Store')openFeast();
if(t=='Profile')user?openMe():openLogin()};
/* login + vault */
let user=null,sb=null;
const getSb=()=>sb||window.vsb||(window.supabase&&typeof CFG!='undefined'&&(sb=window.supabase.createClient(CFG.url,CFG.key)));
function paint(p){const m=$('#vgx-vme'),b=$('#vgx-vbal');user=p;ab.hidden=!(p&&(p.role==='admin'||p.role==='management'));m.classList.toggle('av',!!p);b.hidden=!p;m.textContent=p&&!p.avatar?(p.username||p.name||'U')[0].toUpperCase():p?'':'Login';m.style.backgroundImage=p&&p.avatar?`url("${p.avatar}")`:'';if(p)b.firstChild.textContent='₹'+Number(p.wallet||0).toLocaleString('en-IN')}
async function load(){if(demo)return paint(demo=='in'?{username:'Axter',wallet:1250}:null);
try{const c=getSb();if(!c){setTimeout(load,300);return}
const u=(await c.auth.getSession()).data.session?.user;if(!u)return paint(null);
const {data}=await c.from('profiles').select('*').eq('id',u.id).single();if(data)paint(data)}catch(e){}}
load();setInterval(()=>{if(!document.hidden)load()},15000);document.addEventListener('visibilitychange',load);
$('#vgx-vme').onclick=auth;$('#vgx-vbal').onclick=()=>vs.className='on';
vs.onclick=e=>{if(e.target==vs)return vs.className='';const t=e.target,i=vs.querySelector('input');if(t.dataset.a)i.value=t.dataset.a;
if(t.className=='go'){const n=Math.floor(+i.value);if(!(n>=10&&n<=50000))return i.focus();vs.className='';window.vegaBuy&&window.vegaBuy('Wallet top-up',n)}};

/* ---- v24: denser aligned stack (real cards + plain filler layers), image backgrounds, motion blur from speed, soft shadows ---- */
const CARD_BG={'BGMI':'bg/card1.jpg','DISCORD':'bg/card2.jpg','GIVEAWAY':'bg/card3.jpg','GFX | VFX':'bg/card4.jpg','OTHER':'bg/card5.jpg'};
const CARD_LIST={
 'BGMI':'Premium UC • Wildcards • Advanced Room Cards • BGMI Accounts • Popularity',
 'DISCORD':'Nitro • Nitro Gifts • Server Boosts • Profile Decors • Server Members • quests',
 'GIVEAWAY':'Nitro • Nitro Gifts • Server Boosts • Profile Decors • Server Members • Giveaways',
 'GFX | VFX':'GFX • VFX • Posters • Banners • Logos • Thumbnails • Custom Designs',
 'TECH':'Websites • Server setup • Custom bots • AI solutions • Mobile apps • Game development • Hardware projects',
 'OTHER':'Online Courses • OTT Subscriptions • Digital Products • Premium Tools • Software • Exclusive Offers • Much More'
};
const FILL=0;
/* synthesized sounds: card shuffle, folder card, page peeling off */
const SFX={card(){},folder(){},peel(){},snap(){}};
function start(){const src=[...document.querySelectorAll('#track .c')];if(!src.length)return setTimeout(start,100);
const layer=document.getElementById('vgx-vl'),NR=src.length,M=NR,R=M,HALF=R/2;
const SVG='http://www.w3.org/2000/svg';const fx=document.createElementNS(SVG,'svg');fx.setAttribute('width','0');fx.setAttribute('height','0');fx.style.position='absolute';va.append(fx);
const defs=document.createElementNS(SVG,'defs');fx.append(defs);
const C=[],BLUR=[],PREV=[];
for(let i=0;i<M;i++){
  const real=true,s=src[i%NR];
  const name=real?(s.querySelector('h3')?.textContent||'').trim():'';
  const img=real?s.querySelector('img'):null,items=real?(CARD_LIST[name]||'').split('•').map(x=>x.trim()).filter(Boolean):[];
  const e=document.createElement('div');e.className='c'+(real?'':' fill');e.dataset.i=i;
  e.innerHTML='<div class="body"><div class="bg"></div></div>'+(img?img.outerHTML:'')+'<div class="bnr"></div>';
  if(real){const bgEl=e.querySelector('.bg');if(CARD_BG[name])bgEl.style.setProperty('background-image',`url("${CARD_BG[name]}")`,'important');else bgEl.style.setProperty('background-image','linear-gradient(160deg,#ffffff,#e6e8ec 60%,#d4d8de)','important');e.querySelector('.bnr').innerHTML=`<div class="in"><h3>${name}</h3></div><ul class="items">${items.map(x=>`<li>${x}</li>`).join('')}</ul>`}
  e.insertAdjacentHTML('afterbegin','<div class="msh"></div>');e.insertAdjacentHTML('beforeend','<div class="pbr"></div>');
  layer.append(e);C.push(e);
  const f=document.createElementNS(SVG,'filter');f.setAttribute('id','vm'+i);f.setAttribute('x','-20%');f.setAttribute('y','-60%');f.setAttribute('width','140%');f.setAttribute('height','220%');
  const g=document.createElementNS(SVG,'feGaussianBlur');g.setAttribute('stdDeviation','0 0');f.append(g);defs.append(f);
  BLUR.push(g);PREV.push(null);
}
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const clamp=v=>Math.max(0,Math.min(1,v)),lerp=(a,b,u)=>a+(b-a)*u;
const spring=v=>{v=clamp(v);return v==1?1:1-Math.exp(-6*v)*Math.cos(6*v)};
const T0=2.2,STEP=2.4;let STEPY=38;
let t=still?T0+5:0,last=0,pDrag=0,pPrev=0,vel=0,pStep=null,drawn=null;
// ring position of card i: continuous, wraps from +HALF back to -HALF where both ends are fully transparent
const slotOf=(i,p)=>((((i+p)%R)+R)%R)-HALF;
function draw(dt){
 const w=innerWidth,h=innerHeight;
 const FW=Math.min(w*.86,360),FH=FW*.66,FL=(w-FW)/2,MID=h*.5-FH/2;STEPY=Math.max(38,(h*.92-FH)/(R-1));
 const p=Math.max(0,(t-T0)/STEP)+pDrag;
 /* speed of the user's own scrolling drives blur and sound */
 const dv=dt?Math.abs(pDrag-pPrev)/dt:0;pPrev=pDrag;vel=still?0:vel+(dv-vel)*.35;if(vel<.12)vel=0;
 const step=Math.round(pDrag);if(step!==pStep){if(pStep!==null&&vel>.15)SFX.card(((-step%M)+M)%M,vel);pStep=step}
 C.forEach((e,i)=>{
  let Y,O,SC,Z,INFO;
  if(t<T0){
   const k=clamp((t-i*.12)/1.1),q=spring(k),s0=slotOf(i,0);
   const u0=clamp(s0);Y=lerp(h+FH,MID+s0*STEPY+u0*u0*(3-2*u0)*(FH-STEPY)*.72,q);O=clamp(k*2);SC=1;Z=50+Math.round(s0*10);INFO=clamp(1-Math.abs(s0)*2);
  } else {
   const s=slotOf(i,p),a=Math.abs(s);
   const u=clamp(s);Y=MID+s*STEPY+u*u*(3-2*u)*(FH-STEPY)*.72;O=clamp((HALF-a)/1.0);SC=1-.03*a;Z=50+Math.round(s*10);INFO=clamp(1-a*1.8);
  }
  /* glide: each card eases toward its slot, so fast scrolling stays smooth */
  const ky=1-Math.exp(-16*(dt||.016));if(e._y===undefined)e._y=Y;e._y+=(Y-e._y)*ky;Y=e._y;
  /* motion blur only while the stack moves: blur grows with scroll speed */
  const bl=vel>.12&&O>.5?Math.min(4,vel*5):0;
  if(bl){BLUR[i].setAttribute('stdDeviation','0 '+bl.toFixed(2));if(e._f!=1){e.style.filter=`url(#vm${i})`;e._f=1}}
  else if(e._f){e.style.filter='';e._f=0}
  if(e._w!=FW){e._w=FW;e.style.left=FL+'px';e.style.width=FW+'px';e.style.height=FH+'px'}
  e.style.transform=`translate3d(0,${Y.toFixed(1)}px,0) scale(${SC.toFixed(4)},${(SC*(1+Math.min(.06,vel*.012))).toFixed(4)})`;
  const o=clamp(O).toFixed(3),n=(Math.round(INFO*20)/20)+'';
  if(e._o!==o)e.style.opacity=e._o=o;if(e._z!==Z)e.style.zIndex=e._z=Z;if(e._n!==n)(e._bn||(e._bn=e.querySelector('.bnr'))).style.setProperty('--info',e._n=n);
 });
}
const run=document.createElement('div');run.id='vgx-run';va.prepend(run);run.append(layer);
const PER=92,RUN=(NR-1)*PER;run.style.height=`calc(100% + ${RUN}px)`;
layer.onclick=e=>{const c=e.target.closest('.c');if(!c||!window.VAPP)return;const i=+c.dataset.i%NR;sel('Home');window.VAPP.go(i)};
va.addEventListener('scroll',()=>vh.classList.toggle('dk',va.scrollTop>RUN+innerHeight*.55),{passive:true});
folders();credits();
const seen=new IntersectionObserver(l=>l.forEach(x=>{x.target.classList.toggle('pop',x.isIntersecting);if(x.isIntersecting&&va.scrollTop>40)SFX.folder(+x.target.dataset.k)}),{threshold:.7});
va.querySelectorAll('#vgx-fd .fd').forEach(n=>seen.observe(n));
(function f(now){const dt=Math.min((now-(last||now))/1000,.05);last=now;if(!still)t+=dt;
 const tg=-Math.min(va.scrollTop,RUN)/PER;pDrag+=(tg-pDrag)*(1-Math.exp(-12*dt));if(Math.abs(tg-pDrag)<.0008)pDrag=tg;
 const key=t<T0+2?t:pDrag+'|'+vel+'|'+innerWidth+'|'+innerHeight;if(key===drawn)return requestAnimationFrame(f);
 if(!va.classList.contains('off')&&va.scrollTop<RUN+va.clientHeight&&!ov&&!$('#vgx-pl')&&!$('#vgx-me')&&!an.classList.contains('on')){draw(dt);drawn=key}requestAnimationFrame(f)})(performance.now());
}
/* folders (mobile / web app only) */
const PACKS=[
 {t:'Special UC Packs',sub:'3 options',qty:true,o:[['1800 UC',400,'Special UC Pack 1800 UC'],['4500 UC',1300,'Special UC Pack 4500 UC'],['36000 UC',6000,'Special UC Pack 36000 UC']]},
 {t:'Special Posters Pack',sub:'3 months',o:[['Extreme GFX membership',499,'Extreme GFX Membership 3 Months','/3m']]},
 {t:'Locked',sub:'Coming soon',lock:true}
];
let ov=null;
function closeFold(){if(!ov)return;const o=ov;ov=null;o.f.classList.remove('out');o.el.style.pointerEvents='none';const c=o.el.querySelector('.v3d');
 if(c&&!calmA){const a=o.f.getBoundingClientRect(),z=c.getBoundingClientRect();c.animate([{transform:'none',opacity:1},{transform:`translate(${a.left+a.width/2-z.left-z.width/2}px,${a.top+a.height/2-z.top-z.height/2}px) scale(${a.width/z.width*.7})`,opacity:0}],{duration:420,easing:EASE,fill:'forwards'})}
 o.el.animate([{opacity:1},{opacity:0}],{duration:420,easing:'ease-in',fill:'forwards'}).onfinish=()=>o.el.remove()}
let uwuB=null,uwuT=0;fetch('sfx/uwu.mp3').then(r=>r.arrayBuffer()).then(d=>audio().decodeAudioData(d)).then(x=>{const d=x.getChannelData(0);let i=0;while(i<d.length&&Math.abs(d[i])<.02)i++;uwuT=i/x.sampleRate;uwuB=x}).catch(()=>{});
const playUwu=()=>{const c=audio();if(!c||!uwuB)return;const s=c.createBufferSource();s.buffer=uwuB;s.connect(c.destination);s.start(0,uwuT)};
function folders(){
 va.insertAdjacentHTML('beforeend',`<svg width="0" height="0" style="position:absolute"><defs>
<clipPath id="fdF" clipPathUnits="objectBoundingBox"><path d="M0 .1C0 .04 .03 0 .08 0H.36C.43 0 .44 .17 .52 .17H.93C.98 .17 1 .22 .995 .28L.95 .91C.945 .97 .92 1 .87 1H.13C.08 1 .055 .97 .05 .91L.005 .2Z"/></clipPath>
<clipPath id="fdB" clipPathUnits="objectBoundingBox"><path d="M0 .2C0 .16 .03 .13 .07 .13H.52C.59 .13 .6 0 .67 0H.93C.97 0 1 .03 1 .08V.93C1 .97 .97 1 .93 1H.07C.03 1 0 .97 0 .93Z"/></clipPath></defs></svg>
<section id="vgx-fd">${PACKS.map((p,k)=>`<button class="fd f${k}" data-k="${k}" aria-label="${p.t}"><span class="bk" style="background-image:url(bg/pack${k+1}.jpg)"></span><span class="sheet"></span><span class="fr"><b>${p.t}</b><small>${p.sub}</small><i>${['+','▫▫▫',''][k]}</i></span><span class="lk"><svg viewBox="0 0 24 24"><path d="M7 11V8a5 5 0 0110 0v3M5 11h14v10H5z"/></svg></span></button>`).join('')}</section>`);
 $('#vgx-fd').onclick=e=>{const f=e.target.closest('.fd');if(!f||ov)return;const k=+f.dataset.k,p=PACKS[k];
  if(p.lock){f.classList.remove('shake');f.offsetWidth;f.classList.add('shake');navigator.vibrate&&navigator.vibrate([40,40,40]);playUwu();return}
  openPack(f,k,p)};
}
async function openPack(f,k,p){
 const box=el(`<div id="vgx-pk"><button class="vx" aria-label="Close">✕</button><div class="vpc"><div class="v3d"><img src="bg/pack${k+1}.jpg" alt="${p.t}"><u></u></div><p class="hint">Swipe up for options</p><div class="vgl"><h2>${p.t}</h2>
<div class="vop">${p.o.map((o,i)=>`<label><input type="radio" name="vp" value="${i}" ${i?'':'checked'}><i></i><span>${o[0]}</span><b data-n="${o[2]}">₹${o[1]}${o[3]||''}</b></label>`).join('')}</div>
${p.qty?'<div class="vqt"><span>Select quantity</span><button data-q="-1" aria-label="Less">−</button><output>1</output><button data-q="1" aria-label="More">+</button></div>':''}
<p class="vtot"></p><button class="vbn"><span class="vth"><svg class="ar" viewBox="0 0 24 24">${[[8,4],[12,4],[12,8],[16,8],[16,12],[20,12],[12,16],[16,16],[8,20],[12,20]].map(c=>`<circle cx="${c[0]}" cy="${c[1]}" r="1.6"/>`).join('')}</svg><svg class="ph" viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.500 1.500a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2zM15 7a3 3 0 012 2M15 3a7 7 0 016 6"/></svg></span><em>Book now</em></button></div></div></div>`);
 let q=1,busy=false;const $b=s=>box.querySelector(s),cur=()=>p.o[+$b('input:checked').value];
 const tot=()=>$b('.vtot').textContent='Total ₹'+(cur()[1]*q).toLocaleString('en-IN');tot();
 SFX.folder(k);ov={el:box,f};f.classList.add('out');box.offsetWidth;box.classList.add('on');
 const c=$b('.v3d'),a=f.getBoundingClientRect();
 [...$b('.vgl').children].flatMap(n=>n.className=='vop'?[...n.children]:[n]).forEach((n,i)=>{n.classList.add('rv');n.style.setProperty('--d',i*110+'ms')});
 const z=c.getBoundingClientRect();
 if(!calm)c.animate([{transform:`translate3d(${a.left+a.width/2-z.left-z.width/2}px,${a.top+a.height/2-z.top-z.height/2}px,-300px) rotateY(-180deg) rotateX(35deg) scale(.5)`},{transform:'translate3d(0,-24px,90px) rotateY(12deg) rotateX(-8deg) scale(1.05)',offset:.75},{transform:'none'}],{duration:950,easing:'cubic-bezier(.2,.8,.2,1)'});
 let y0=null;const show=()=>box.classList.add('show');
 const tilt=e=>{const r=c.getBoundingClientRect(),x=Math.max(-.5,Math.min(.5,(e.clientX-r.left)/r.width-.5)),y=Math.max(-.5,Math.min(.5,(e.clientY-r.top)/r.height-.5));c.style.transform=`rotateY(${x*28}deg) rotateX(${-y*28}deg) scale(1.03)`;c.style.setProperty('--gx',(x+.5)*100+'%')};
 c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);tilt(e)};c.onpointermove=e=>{if(e.buttons||e.pointerType=='mouse')tilt(e)};c.onpointerup=c.onpointercancel=c.onpointerleave=()=>c.style.transform='';
 box.onpointerdown=e=>y0=e.clientY;box.onpointerup=e=>{if(y0!=null&&y0-e.clientY>30)show();y0=null};
 box.onwheel=e=>{if(e.deltaY>0)show()};box.ontouchmove=e=>{if(y0!=null&&y0-e.touches[0].clientY>30)show()};
 $b('.hint').onclick=show;
 box.onchange=tot;
 box.onclick=e=>{const t=e.target;if(t==box||t.closest('.vx'))return closeFold();
  const d=t.dataset.q;if(d){q=Math.max(1,Math.min(10,q+ +d));$b('output').textContent=q;return tot()}
  const bn=t.closest('.vbn');if(!bn||busy)return;busy=true;bn.classList.add('go');
  const [,price,name]=cur(),item=q>1?'Cart: '+Array(q).fill(name).join(', '):name;
  setTimeout(()=>{if(!ov||ov.el!=box)return;closeFold();window.vegaBuy&&window.vegaBuy(item,price*q)},750)};
 /* live prices from Supabase, same table the server checks */
 try{const db=getSb();if(!db)return;const {data}=await db.from('price_list').select('name,price').in('name',p.o.map(o=>o[2]));
  (data||[]).forEach(r=>{const o=p.o.find(x=>x[2]==r.name);if(o){o[1]=r.price;const n=box.querySelector(`[data-n="${r.name}"]`);if(n)n.textContent='₹'+r.price+(o[3]||'')}});tot()}catch(e){}
}
/* web pages open under the mobile screen: hide the screen while one is open */
const PGEL=$('#post'),STG=$('#stage');let was=false;
const sync=()=>{const on=!!(PGEL&&PGEL.classList.contains('on'))||STG.classList.contains('open');if(on==was)return;was=on;va.classList.toggle('off',on);vh.style.display=on?'none':'';if(!on&&!$('#vgx-soon')&&!$('#vgx-me')&&!an.classList.contains('on'))sel('Home')};
[PGEL,STG].forEach(n=>n&&new MutationObserver(sync).observe(n,{attributes:true,attributeFilter:['class']}));
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* preload + decode so cards never pop in late */
[...Object.values(CARD_BG),'bg/pack1.jpg','bg/pack2.jpg','bg/pack3.jpg'].forEach(u=>{const i=new Image();i.src=u;i.decode&&i.decode().catch(()=>{})});
/* spring release on every button */
document.addEventListener('pointerup',e=>{const b=e.target.closest('button');if(b&&!calm&&b.animate)b.animate([{scale:.9},{scale:1.07},{scale:.98},{scale:1}],{duration:480,easing:'ease-out'})},true);
/* login splash: original VEGA characters, falling coins, synthesized sound */
let ac=null;const audio=()=>{try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume()}catch(e){}return ac};
addEventListener('pointerdown',audio,{once:true,capture:true});
function tone(){}
const face=(c,body,cls)=>{const k='g'+cls.slice(-3),dk='#00000040';return `<svg class="${cls}" viewBox="-22 -4 144 128" overflow="visible"><defs><radialGradient id="${k}" cx=".34" cy=".26" r=".9"><stop offset="0" stop-color="#fff"/><stop offset=".22" stop-color="${c}"/><stop offset=".75" stop-color="${c}"/><stop offset="1" stop-color="#5a3a20"/></radialGradient></defs>
<ellipse cx="50" cy="117" rx="34" ry="5" fill="#0002"/><path stroke="#1b1b1f" stroke-width="6" stroke-linecap="round" fill="none" d="M40 82v28M60 82v28"/><ellipse cx="35" cy="112" rx="9" ry="5" fill="#1b1b1f"/><ellipse cx="65" cy="112" rx="9" ry="5" fill="#1b1b1f"/>
<path class="arm al" d="M18 58Q-4 62 -8 44" fill="none" stroke="#1b1b1f" stroke-width="5" stroke-linecap="round"/><path class="arm ar2" d="M82 58Q106 66 108 82" fill="none" stroke="#1b1b1f" stroke-width="5" stroke-linecap="round"/>
<path d="${body}" fill="${dk}" transform="translate(2 5)"/><path d="${body}" fill="url(#${k})" stroke="${c}" stroke-width="5" stroke-linejoin="round"/>
<g class="veye"><ellipse cx="39" cy="50" rx="8" ry="10" fill="#fff"/><ellipse cx="61" cy="50" rx="8" ry="10" fill="#fff"/><circle cx="40" cy="52" r="5.500" fill="#111"/><circle cx="60" cy="52" r="5.500" fill="#111"/><circle cx="42" cy="49" r="2" fill="#fff"/><circle cx="62" cy="49" r="2" fill="#fff"/></g>
<ellipse cx="28" cy="63" rx="6" ry="3.500" fill="#ff5a6e66"/><ellipse cx="72" cy="63" rx="6" ry="3.500" fill="#ff5a6e66"/><path class="vmo" fill="none" stroke="#111" stroke-width="3.500" stroke-linecap="round" d="M42 66q8 8 16 0"/></svg>`};
const STAR='M50 4l13 26 29 5-21 21 5 30-26-14-26 14 5-30L8 35l29-5z',BLOB='M50 14c28 0 40 20 40 42S76 88 50 88 10 78 10 56 22 14 50 14z',PAD='M28 24h44c22 0 30 56 14 60-10 2-15-12-24-12H38c-9 0-14 14-24 12C-2 80 6 24 28 24z';
function openLogin(){if($('#vgx-pl'))return;audio();let mode='up';
 const x=el(`<div id="vgx-pl" role="dialog" aria-label="Login"><i class="pl-d pl-d1"></i><i class="pl-d pl-d2"></i><i class="pl-d pl-d3"></i><div class="pl-hill"></div><div class="pl-face" aria-hidden="true"><span class="pl-tuft"></span><span class="pl-br"></span><span class="pl-br"></span><span class="pl-eye"><i></i></span><span class="pl-eye"><i></i></span><span class="pl-nose"></span></div><button class="pl-x" aria-label="Close">✕</button>
<section class="pl-a"><h1>Let's pop<br>some deals!</h1><p>Your store. Your loot.<br>Welcome to V€GA.</p><button class="pl-su">Sign Up</button><button class="pl-li">Log In</button></section>
<section class="pl-b"><button class="pl-bk" aria-label="Back">‹</button><h1 class="pl-h">Ready for focus?</h1><input class="pl-nm" placeholder="Your Name" autocomplete="name"><input class="pl-em" type="email" placeholder="Email" autocomplete="email"><input class="pl-pw" type="password" placeholder="Password" autocomplete="current-password">
<div class="pl-soc"><button class="pl-dc">Discord</button><button class="pl-gg">Google</button></div><button class="pl-go">Let's go!</button>
<p class="pl-sw-t"><span class="pl-sq">Already have an account?</span> <button class="pl-sw">Log in</button></p></section>
<p class="pl-msg" aria-live="polite"></p></div>`);
 const say=m=>{const p=x.querySelector('.pl-msg');p.textContent=m;if(!calm)p.animate([{opacity:0,transform:'scale(.94)'},{opacity:1,transform:'scale(1)'}],420)};
 const show=m=>{mode=m;x.classList.add('form');x.querySelector('.pl-nm').hidden=m=='in';x.querySelector('.pl-h').textContent=m=='in'?'Welcome back!':'Ready for focus?';x.querySelector('.pl-go').textContent=m=='in'?'Log in':"Let's go!";x.querySelector('.pl-sq').textContent=m=='in'?'New here?':'Already have an account?';x.querySelector('.pl-sw').textContent=m=='in'?'Sign up':'Log in';say('');
  if(!calm)x.querySelectorAll('.pl-b>*').forEach((n,i)=>n.animate([{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'none'}],{duration:520,delay:i*70,easing:'ease-out',fill:'backwards'}))};
 if(!calm){tone(523,.1,.12);tone(659,.2,.14);tone(784,.3,.18);
  x.querySelectorAll('.vm').forEach((m,i)=>m.animate([{scale:0,translate:'0 -40px'},{scale:'1.08 .92',translate:'0 6px',offset:.7},{scale:1,translate:'0 0'}],{duration:700,delay:150+i*150,fill:'backwards',easing:'ease-out'}));
  x.querySelectorAll('.pl-a>h1,.pl-a>p,.pl-su,.pl-li').forEach((n,i)=>n.animate([{opacity:0,transform:'translateY(22px)'},{opacity:1,transform:'none'}],{duration:600,delay:450+i*100,easing:'ease-out',fill:'backwards'}))}
 /* eyes follow the pointer */
 x.onpointermove=e=>{const r=x.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;x.style.setProperty('--ex',(px*7).toFixed(1)+'px');x.style.setProperty('--ey',(py*5).toFixed(1)+'px')};
 /* Discord sign-in link is prepared now so the popup can open straight from the tap */
 const links={};(async()=>{for(let i=0;i<40&&!getSb();i++)await new Promise(r=>setTimeout(r,150));const db=getSb();if(!db)return;
  const r=await db.auth.signInWithOAuth({provider:'discord',options:{redirectTo:new URL('auth.html',location.href).href,skipBrowserRedirect:true}});if(!r.error&&r.data&&r.data.url)links.discord=r.data.url})().catch(()=>{});
 const discord=async()=>{tone(880,0,.15);tone(1320,.08,.2);const db=getSb();
  if(solo&&links.discord){try{localStorage.setItem('vg_popup',Date.now());localStorage.setItem('vg_back',Date.now())}catch(e){}
   const w=window.open(links.discord,'_blank');say('Login window khul gayi hai. Login karke yahin wapas aayein.');
   const done=setInterval(()=>{let s=null;try{s=localStorage.getItem('vega-store-auth')}catch(e){}if(s){clearInterval(done);try{w&&w.close()}catch(e){}location.reload()}},500);
   if(w)return;clearInterval(done)}
  if(!db)return say('Login load nahi hua. Page refresh karein.');
  try{localStorage.setItem('vg_back',Date.now())}catch(e){}
  const {error}=await db.auth.signInWithOAuth({provider:'discord',options:{scopes:'identify email',redirectTo:new URL('auth.html',location.href).href}});if(error)say('Discord login fail hua. Dobara try karein.')};
 x.onclick=async e=>{const t=e.target.closest('button');if(!t)return;const c=t.className;
  if(c=='pl-x'){x.classList.add('bye');return setTimeout(()=>x.remove(),320)}
  if(c=='pl-su')return show('up');
  if(c=='pl-li')return show('in');
  if(c=='pl-sw')return show(mode=='in'?'up':'in');
  if(c=='pl-bk')return x.classList.remove('form');
  if(c=='pl-gg'){tone(220,0,.18,'square',.05);tone(165,.14,.25,'square',.05);say('Abhi sirf Discord login supported hai');t.animate([{transform:'translateX(-8px)'},{transform:'translateX(8px)'},{transform:'translateX(-5px)'},{transform:'none'}],{duration:420});return}
  if(c=='pl-dc')return discord();
  if(c=='pl-go'){const email=x.querySelector('.pl-em').value.trim(),password=x.querySelector('.pl-pw').value,db=getSb();
   if(!email||password.length<6)return say('Email aur 6+ letter ka password daalein.');
   if(!db)return say('Login load nahi hua. Page refresh karein.');
   t.disabled=true;say('Ruko…');
   try{const r=mode=='in'?await db.auth.signInWithPassword({email,password}):await db.auth.signUp({email,password,options:{data:{username:(x.querySelector('.pl-nm').value.trim()||email.split('@')[0]).replace(/\W/g,'').slice(0,5)+Math.floor(100+Math.random()*900)}}});
    if(r.error)say(r.error.message);else if(r.data.session)return location.reload();else say('Email check karke account confirm karein, phir yahan Log in karein.')}catch(err){say('Network error. Dobara try karein.')}
   t.disabled=false}
 };
}
addEventListener('load',()=>{const V=window.VA;if(!V)return;const old=V.login;V.login=()=>user?openMe():openLogin();V.__ax=openLogin;openWeb=V.open;V.open=()=>user?openMe():openLogin()});
let openWeb=null;
$('#vgx-vme').onclick=()=>user?openMe():openLogin();
/* profile (mobile / web app) */
const shrink=async(f,w,h)=>{const im=await createImageBitmap(f),c=document.createElement('canvas'),k=Math.max(w/im.width,h/im.height);c.width=w;c.height=h;c.getContext('2d').drawImage(im,(w-im.width*k)/2,(h-im.height*k)/2,im.width*k,im.height*k);return c.toDataURL('image/jpeg',.8)};
async function openMe(){if(!user)return openLogin();document.querySelectorAll('#vgx-me').forEach(n=>n.remove());
 const u=user,x=el('<div id="vgx-me"></div>'),av=u.avatar?`<img src="${esc(u.avatar)}" alt="">`:`<span>${esc((u.name||u.username||'U')[0].toUpperCase())}</span>`;
 const tags=[u.game_id&&'BGMI '+u.game_id,u.discord_id&&'Discord '+u.discord_id].filter(Boolean);
 x.innerHTML=`<div class="mtop"><button class="bk2" data-m="back" aria-label="Back">‹</button><button class="bnb" data-m="ban">Edit banner</button>
<div class="mrw2"><p><b id="f1">0</b>followers</p><button class="av2" data-m="pic" aria-label="Change profile picture">${av}</button><p><b id="f2">0</b>following</p></div>
<h2>${esc(u.name||u.username||'User')}${u.role=='admin'?' ✔':''}</h2><small>@${esc(u.username||'')}${tags.length?' | '+tags.map(esc).join(' | '):''}</small>
<div class="mtwo"><button data-m="edit">✎ Edit profile</button><button data-m="set">✦ Settings</button></div></div>
<div class="mgrid"><div class="mcd">${av}<p>${esc(u.bio||'Add a bio from Edit profile.')}</p><button data-m="set">My orders</button></div>
<div class="mcd mdim"><svg viewBox="0 0 100 90"><defs><linearGradient id="chr" x2="1" y2="1"><stop stop-color="#fff"/><stop offset=".35" stop-color="#555"/><stop offset=".55" stop-color="#eee"/><stop offset="1" stop-color="#222"/></linearGradient></defs><path fill="url(#chr)" d="M50 86C-20 44 8-8 50 22 92-8 120 44 50 86z"/></svg><i>₹${Number(u.wallet||0).toLocaleString('en-IN')}</i></div></div>
<button class="mwide" data-m="money"><span><small>✦ VEGA Vault</small>Add money to<br>your wallet</span><u>₹+</u></button>
<div class="mdock"><button data-m="edit" aria-label="Edit">✦</button><button data-m="news" aria-label="Updates">✉</button><button data-m="money" aria-label="Add money">＋</button><button data-m="out" aria-label="Log out">⏻</button></div>
<form class="med" hidden><h3>Edit profile</h3><label>Profile picture<input type="file" accept="image/*" data-f="avatar"></label><label>Banner<input type="file" accept="image/*" data-f="banner"></label>
${[['name','Name',40],['username','Username (max 8)',8],['bio','Bio',80],['game_id','BGMI ID',20],['discord_id','Discord ID',30],['phone','Phone',15]].map(([k,l,n])=>`<label>${l}<input name="${k}" maxlength="${n}" value="${esc(u[k]||'')}"></label>`).join('')}
<p class="msg" role="status"></p><button class="save">Save changes</button><button type="button" data-m="cancel">Cancel</button></form>`;
 const q=a=>x.querySelector(a),top=q('.mtop'),form=q('.med'),up={};
 if(u.banner&&/^(data:image|https:)/.test(u.banner))top.style.backgroundImage=`linear-gradient(#0006,#000e),url("${u.banner.replace(/"/g,'%22')}")`;
 const pick=k=>{form.hidden=false;form.querySelector(`[data-f="${k}"]`).click()};
 form.onchange=async e=>{const k=e.target.dataset.f,f=e.target.files&&e.target.files[0];if(!k||!f)return;try{up[k]=await(k=='avatar'?shrink(f,240,240):shrink(f,800,500));q('.msg').textContent='Photo ready. Tap Save changes.'}catch(err){q('.msg').textContent='Ye image nahi khuli. Dusri choose karein.'}};
 form.onsubmit=async e=>{e.preventDefault();const d={...up};['name','username','bio','game_id','discord_id','phone'].forEach(k=>d[k]=form.elements[k].value.trim());
  if(!d.name||!d.username)return q('.msg').textContent='Name aur username zaroori hain.';q('.msg').textContent='Saving…';
  const {error}=await getSb().from('profiles').update(d).eq('id',u.id);if(error)return q('.msg').textContent=error.code=='23505'?'Username pehle se liya hua hai.':'Save nahi hua. Dobara try karein.';
  await load();openMe()};
 x.onclick=async e=>{const t=e.target.closest('[data-m]');if(!t)return;const m=t.dataset.m;
  if(m=='back'){x.remove();sel('Home')}if(m=='edit')form.hidden=false;if(m=='cancel')form.hidden=true;if(m=='pic')pick('avatar');if(m=='ban')pick('banner');
  if(m=='set'){x.remove();openWeb?openWeb():window.VA.open()}if(m=='money'){x.remove();vs.className='on'}if(m=='news'){x.remove();sel('Updates');openAn()}
  if(m=='out'){await getSb().auth.signOut();location.reload()}};
 try{const db=getSb();if(!db)return;const n=c=>db.from('follows').select('*',{count:'exact',head:true}).eq(c,u.id);const [a,b]=await Promise.all([n('following'),n('follower')]);q('#f1').textContent=a.count||0;q('#f2').textContent=b.count||0}catch(e){}
}
/* sticker peel + credits under the folder sheet */
const PX={A:'01110 10001 10001 11111 10001 10001 10001',x:'00000 00000 10001 01010 00100 01010 10001',T:'11111 00100 00100 00100 00100 00100 00100',E:'11111 10000 10000 11110 10000 10000 11111',R:'11110 10001 10001 11110 10100 10010 10001'};
const pixel=w=>`<svg class="vpx" viewBox="0 0 ${w.length*6-1} 7" role="img" aria-label="${w}">${[...w].map((ch,i)=>PX[ch].split(' ').map((r,y)=>[...r].map((v,x)=>v=='1'?`<rect x="${i*6+x}" y="${y}" width=".92" height=".92"/>`:'').join('')).join('')).join('')}</svg>`;
function credits(){const fd=$('#vgx-fd');fd.insertAdjacentHTML('afterend',`<footer id="vgx-end"><p><b>V€GA STORE © | All-in-One Digital Marketplace</b></p><p>BGMI IDs &amp; UC • Wildcards • Discord Nitro &amp; Boosts<br>Websites • Apps • GFX Assets • Phones • Laptops &amp; More</p><p>Developed &amp; Managed by ${pixel('AxTER')}</p><p>v43</p></footer>`);
 /* page ends in a curl; scrolling further peels it and shows the credits behind */
 const end=$('#vgx-end'),tail=document.createElement('div'),sh=document.createElement('div'),gap=document.createElement('div');
 tail.id='vgx-tail';sh.id='vgx-sh';gap.id='vgx-gap';fd.before(tail);tail.append(sh,gap);sh.append(fd);va.append(end);
 sh.insertAdjacentHTML('beforeend','<svg id="vgx-curl" aria-hidden="true"><defs><linearGradient id="vgxPg" gradientUnits="userSpaceOnUse"><stop stop-color="#777b83"/><stop offset=".09" stop-color="#c4c7cd"/><stop offset=".26" stop-color="#fff"/><stop offset=".55" stop-color="#eceef1"/><stop offset=".85" stop-color="#d3d6dc"/><stop offset="1" stop-color="#f4f5f7"/></linearGradient></defs><path class="c1"/><path class="s1"/><path class="pg" fill="url(#vgxPg)"/><path class="hl"/></svg>');
 const Q=c=>sh.querySelector('#vgx-curl '+c),gr=Q('#vgxPg'),pg=Q('.pg'),hl=Q('.hl'),SH=[Q('.s1')],CR=[Q('.c1')],FOOT=90,RUNP=640;
 let W=0,H=0,cur=0,goal=0,raf=0,start=0,last=0,pv=0;
 const cut=(pts,f,keep)=>{const o=[];pts.forEach((A,i)=>{const B=pts[(i+1)%pts.length],x=f(A)*keep,y=f(B)*keep;if(x>=0)o.push(A);if(x*y<0){const k=x/(x-y);o.push([A[0]+(B[0]-A[0])*k,A[1]+(B[1]-A[1])*k])}});return o};
 const N=q=>q[0].toFixed(1)+' '+q[1].toFixed(1);
 const draw=p=>{if(!W)return;const e=p*p*(3-2*p),a=104*Math.pow(W*7/104,e),b=104+e*150,
  f=([x,y])=>(W-x)/a+(H-y)/b-1,len=Math.hypot(1/a,1/b),n2=len*len,nx=-1/a/len,ny=-1/b/len,k=1-.68*e,
  kept=cut([[0,-60],[W,-60],[W,H],[0,H]],f,1),off=cut([[0,0],[W,0],[W,H],[0,H]],f,-1),
  back=off.map(q=>{const m=(1+k)*f(q)/n2;return[q[0]+m/a,q[1]+m/b]}),
  on=off.map(q=>Math.abs(f(q))<1e-6),crease=off.filter((_,i)=>on[i]);
  fd.style.clipPath=`polygon(${kept.map(q=>q[0].toFixed(1)+'px '+q[1].toFixed(1)+'px').join(',')})`;
  end.style.setProperty('--o',Math.min(1,.15+e*1.2).toFixed(2));
  if(crease.length<2)return;
  /* flap outline: paper edges bow a little, the crease rolls over */
  const cx=back.reduce((s,q)=>s+q[0],0)/back.length,cy=back.reduce((s,q)=>s+q[1],0)/back.length;
  let d='M'+N(back[0]),far=1;
  back.forEach((A,i)=>{const j=(i+1)%back.length,B=back[j],mx=(A[0]+B[0])/2,my=(A[1]+B[1])/2;
   let ex=B[1]-A[1],ey=A[0]-B[0];const l=Math.hypot(ex,ey)||1;ex/=l;ey/=l;if(ex*(mx-cx)+ey*(my-cy)<0){ex=-ex;ey=-ey}
   const bow=on[i]&&on[j]?Math.min(16,l*.05):on[i]||on[j]?-Math.min(22,l*.09):0;
   d+='Q'+N([mx+ex*bow,my+ey*bow])+' '+N(B);far=Math.max(far,(A[0]-crease[0][0])*nx+(A[1]-crease[0][1])*ny)});
  d+='Z';
  const [P,R]=crease,mx=(P[0]+R[0])/2,my=(P[1]+R[1])/2;

  gr.setAttribute('x1',mx);gr.setAttribute('y1',my);gr.setAttribute('x2',mx+nx*far);gr.setAttribute('y2',my+ny*far);
  pg.setAttribute('d',d);hl.setAttribute('d',d);
  SH.forEach((s,i)=>{s.setAttribute('d',d);s.setAttribute('transform',`translate(${-5-i*5-e*6} ${-7-i*7-e*8})`)});
  CR.forEach((c,i)=>c.setAttribute('d','M'+N([P[0]-nx*i*7,P[1]-ny*i*7])+'L'+N([R[0]-nx*i*7,R[1]-ny*i*7])))};
 const tick=t=>{const was_=cur;const dt=Math.min(.05,last?(t-last)/1000:.016);last=t;if(calmA){cur=goal}else{cur+=(goal-cur)*(1-Math.exp(-13*dt))}if(Math.abs(goal-cur)<.0008){cur=goal;pv=0}if(Math.abs(cur-was_)>1e-5||!tick.n){draw(cur);tick.n=1}const sp=Math.abs(cur-was_)/(dt||.016);sh.classList.toggle('peeling',cur!=goal);if(sp>.03){SFX.peel(sp);if(was_<.02&&cur>=.02)SFX.snap()}if(cur==goal){raf=0;last=0}else raf=requestAnimationFrame(tick)};
 const onScroll=()=>{end.classList.toggle('on',tail.getBoundingClientRect().top<=0);goal=Math.max(0,Math.min(1,(va.scrollTop-start)/RUNP));if(!raf)raf=requestAnimationFrame(tick)};
 const size=()=>{const vh=va.clientHeight;if(!vh||!sh.offsetHeight)return;W=sh.offsetWidth;H=sh.offsetHeight;sh.style.top=Math.min(0,vh-FOOT-H)+'px';gap.style.height=(RUNP+FOOT)+'px';
  start=tail.offsetTop+H-vh+FOOT;onScroll();draw(cur)};
 new ResizeObserver(size).observe(sh);new ResizeObserver(size).observe(va);
 va.addEventListener('scroll',onScroll,{passive:true})}

/* Store tab: V€GA WiNT€R feasT */
const FEAST=[['1800 UC','BGMI UC PACK',400,'Special UC Pack 1800 UC','#ffc4e2','4.5 UC PER ₹'],['4500 UC','BGMI UC PACK',1300,'Special UC Pack 4500 UC','#4b9dff','3.5 UC PER ₹'],['36000 UC','BGMI UC PACK',6000,'Special UC Pack 36000 UC','#c8ffc6','6 UC PER ₹'],['GFX CLUB','EXTREME GFX MEMBERSHIP',499,'Extreme GFX Membership 3 Months','#ffc34d','3 MONTHS']];
function openFeast(){
 if(!$('#vgx-font'))document.head.insertAdjacentHTML('beforeend','<link id="vgx-font" rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@700;900&display=swap">');
 const x=el(`<div id="vgx-soon" class="wf"><div class="wfl"><header><i>V€</i><span>❄ ❄ ❄</span></header><h1>V€GA<br><em>WiNT€R feasT</em></h1>${FEAST.map((f,k)=>`<button class="wrow" data-k="${k}" style="--c:${f[4]};--n:${k}"><i>${k<3?'UC':'FX'}</i><small>${f[1]}</small><b>${f[0]}</b><u>₹<span data-n="${f[3]}">${f[2]}</span></u></button>`).join('')}</div></div>`);
 const price=k=>+x.querySelector(`[data-n="${FEAST[k][3]}"]`).textContent;
 x.onclick=e=>{const r=e.target.closest('.wrow');if(r)return detail(r,+r.dataset.k)};
 function detail(r,k){if(x.querySelector('.wdet'))return;const f=FEAST[k];
  x.insertAdjacentHTML('beforeend',`<section class="wdet" style="--c:${f[4]}"><header><i>V€</i><button class="wdx" aria-label="Back">⌄</button></header><div class="wgh" aria-hidden="true">WiNT€R<br>feasT<br>WiNT€R<br>feasT</div><div class="whd">${f[1]}<span>${f[0]}</span></div><div class="wbar"><span></span></div><div class="wst"><p><b>₹${price(k)}</b>PRICE</p><p><b>${k<3?'UC':'GFX'}</b>TYPE</p><p><b>${f[5].split(' ')[0]}</b>${f[5].split(' ').slice(1).join(' ')}</p></div><div class="wtk"><small>${f[5]}</small><strong>₹${price(k)}</strong><b>V€GA STOR€</b></div><button class="wgo">BOOK NOW</button></section>`);
  const d=x.querySelector('.wdet'),a=r.getBoundingClientRect(),h=innerHeight,from=`inset(${a.top}px ${innerWidth-a.right}px ${h-a.bottom}px ${a.left}px round 22px)`,o={duration:calmA?1:560,easing:EASE};
  d.animate([{clipPath:from},{clipPath:'inset(0 0 0 0 round 0px)'}],o);
  if(!calmA)[...d.children].forEach((n,i)=>{if(n.className!='wgh')n.animate([{opacity:0,translate:'0 50px'},{opacity:1,translate:'0 0'}],{duration:520,delay:160+i*65,easing:EASE,fill:'backwards'})});
  d.onclick=e=>{e.stopPropagation();if(e.target.closest('.wdx'))d.animate([{clipPath:'inset(0 0 0 0 round 0px)'},{clipPath:from}],{...o,fill:'forwards'}).onfinish=()=>d.remove();
   if(e.target.closest('.wgo'))window.vegaBuy&&window.vegaBuy(f[3],price(k))};
 }
 const db=getSb();db&&db.from('price_list').select('name,price').in('name',FEAST.map(f=>f[3])).then(r=>(r.data||[]).forEach(v=>{const n=x.querySelector(`[data-n="${v.name}"]`);if(n)n.textContent=v.price}),()=>{});
}
const flags=()=>{const B=document.body.classList;B.toggle('vme',!!$('#vgx-me'));B.toggle('vlg',!!$('#vgx-pl'));B.toggle('vsn',!!$('#vgx-soon'));B.toggle('vov',!!($('#vgx-me')||$('#vgx-pl')||$('#vgx-pk')||an.classList.contains('on')||$('#post.on')||$('#vgx-soon')))};
new MutationObserver(flags).observe(document.body,{childList:true});[an,$('#post')].forEach(n=>n&&new MutationObserver(flags).observe(n,{attributes:true,attributeFilter:['class']}));
start();
/* login finishes in Chrome's in-app tab: the installed app picks it up on return */
(async()=>{let db=getSb();for(let i=0;!db&&i<60;i++){await new Promise(r=>setTimeout(r,250));db=getSb()}if(!db)return;const has=async()=>!!(await db.auth.getSession()).data.session;
 const was=await has();let busy=false;
 const check=async()=>{if(busy||document.hidden)return;busy=true;try{if(await has()!==was)return location.reload()}catch(e){}busy=false};
 ['focus','pageshow','storage'].forEach(n=>addEventListener(n,check));document.addEventListener('visibilitychange',check);setInterval(check,3000);/* login or logout in Chrome shows up here too */
 let inst=false;try{inst=localStorage.getItem('vg_inst')=='1'}catch(e){}
 if(was&&back&&inst&&!solo){const n=el('<div id="vgx-done" role="status"><b>Login ho gaya ✓</b><span>App mein lautne ke liye upar ✕ dabayein.</span><input type="password" placeholder="Naya app password (6+)" autocomplete="new-password"><button class="sp">App password set karein</button><em></em><button class="ok">Yahin use karein</button></div>');n.querySelector('.ok').onclick=()=>n.remove();
  n.querySelector('.sp').onclick=async()=>{const v=n.querySelector('input').value,m=n.querySelector('em');if(v.length<6)return m.textContent='Kam se kam 6 letters.';const r=await db.auth.updateUser({password:v}),u=(await db.auth.getSession()).data.session?.user;m.textContent=r.error?r.error.message:'Ho gaya ✓ Ab app mein '+(u?.email||'apne email')+' aur is password se login karein.'}}
})().catch(e=>console.log('VGX',e.stack));
/* snow (web app only): soft lit flakes, settles on visible card tops, shaken off by movement and touch */
(()=>{if(!R.classList.contains('vapp')||calm)return;
 const cv=document.createElement('canvas');cv.id='vgx-snow';cv.setAttribute('aria-hidden','true');document.body.append(cv);
 const g=cv.getContext('2d'),B=5,MAX=13,air=[],piles=new Map();let W,H,els=[],scanAt=-1e9,last=0,touch=null;
 const fit=()=>{const d=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;cv.style.width=W+'px';cv.style.height=H+'px';g.setTransform(d,0,0,d,0,0)};fit();addEventListener('resize',fit);
 const spr=document.createElement('canvas');spr.width=spr.height=32;{const c=spr.getContext('2d'),r=c.createRadialGradient(13,12,1,16,16,15);r.addColorStop(0,'#fff');r.addColorStop(.5,'#f4f7fff0');r.addColorStop(.75,'#b9c4d699');r.addColorStop(1,'#b9c4d600');c.fillStyle=r;c.fillRect(0,0,32,32)}
 const move=e=>{const n=performance.now(),p=touch;touch={x:e.clientX,y:e.clientY,t:n,vx:p&&n-p.t<120?e.clientX-p.x:0,vy:p&&n-p.t<120?e.clientY-p.y:0}};
 ['pointerdown','pointermove'].forEach(n=>addEventListener(n,move,{capture:true,passive:true}));
 addEventListener('touchmove',e=>move(e.touches[0]),{capture:true,passive:true});
 const shed=(p,r,i,amt)=>{const h=Math.min(p.h[i],amt);if(h<.3)return;p.h[i]-=h;if(air.length<260)air.push({x:r.left+i*B,y:r.top-h,vx:(Math.random()-.5)*40,vy:20+Math.random()*40,r:1+h*.28,fall:1})};
 const frame=t=>{const dt=Math.min(.05,(t-last)/1000||.016);last=t;
  if(t-scanAt>300){scanAt=t;els=[...document.querySelectorAll('#vgx-fd .fd,#vgx-vl .c')];for(const [el,p] of piles)if(!el.isConnected)piles.delete(el);
   for(const el of els){const r=el.getBoundingClientRect(),n=Math.max(1,Math.floor(r.width/B));let p=piles.get(el);if(!p||Math.abs(p.h.length-n)>3)piles.set(el,p={h:new Float32Array(n),see:[],x:r.left,y:r.top});
    for(let i=0;i<p.h.length;i+=4){const top=document.elementFromPoint(r.left+i*B+2,r.top+9);p.see[i/4]=!!top&&el.contains(top)}}}
  g.clearRect(0,0,W,H);const tops=[];
  for(const el of els){const p=piles.get(el);if(!p)continue;const r=el.getBoundingClientRect(),n=p.h.length,moved=Math.hypot(r.left-p.x,r.top-p.y);p.x=r.left;p.y=r.top;
   if(r.bottom<0||r.top>H)continue;
   if(moved>2.5)for(let k=0;k<Math.min(8,moved/3);k++)shed(p,r,Math.random()*n|0,2+moved*.15);
   if(touch&&t-touch.t<90&&Math.abs(touch.y-r.top)<34)for(let i=0;i<n;i++)if(Math.abs(r.left+i*B-touch.x)<26)shed(p,r,i,4);
   tops.push({p,r});
   /* draw each visible run as one smooth, shaded drift */
   for(let i=0;i<n;){if(!p.see[i>>2]||p.h[i]<.4){i++;continue}let k=i;while(k<n&&p.see[k>>2]&&p.h[k]>=.4)k++;
    const x=m=>r.left+m*B+B/2,gr=g.createLinearGradient(0,r.top-MAX,0,r.top+3);gr.addColorStop(0,'#fff');gr.addColorStop(.65,'#eef2f9');gr.addColorStop(1,'#bcc6d8');
    g.beginPath();g.moveTo(x(i)-B,r.top+2);for(let m=i;m<k;m++){const nx=m+1<k?p.h[m+1]:0;g.quadraticCurveTo(x(m),r.top-p.h[m],x(m)+B/2,r.top-(p.h[m]+nx)/2)}
    g.lineTo(x(k-1)+B,r.top+2);g.closePath();g.fillStyle=gr;g.shadowColor='#3a456033';g.shadowBlur=5;g.shadowOffsetY=2;g.fill();g.shadowBlur=g.shadowOffsetY=0;i=k}}
  if(air.length<130&&Math.random()<.45){const z=Math.random();air.push({x:Math.random()*W,y:-8,z,vx:0,vy:28+z*62,r:1.2+z*2.6,ph:Math.random()*6.3})}
  const wind=Math.sin(t/4200)*13+5;
  for(let i=air.length-1;i>=0;i--){const f=air[i],py=f.y;
   if(f.fall)f.vy+=420*dt;else{f.ph+=dt*1.6;f.vx+=(Math.sin(f.ph)*14+wind-f.vx)*dt*2;f.vy+=(28+f.z*62-f.vy)*dt*2}
   if(touch&&t-touch.t<120){const dx=f.x-touch.x,dy=f.y-touch.y,d=Math.hypot(dx,dy);if(d<70&&d>1){const k=1-d/70;f.vx+=(dx/d*520+touch.vx*30)*k*dt;f.vy+=(dy/d*520+touch.vy*30)*k*dt}}
   f.x+=f.vx*dt;f.y+=f.vy*dt;let gone=f.y>H+10;
   if(!f.fall&&f.z>.3)for(const {p,r} of tops){const c=Math.floor((f.x-r.left)/B);if(c<0||c>=p.h.length||!p.see[c>>2])continue;const top=r.top-p.h[c];
    if(py<top&&f.y>=top){for(let d=-2;d<=2;d++){const m=c+d;if(m>=0&&m<p.h.length){const edge=Math.min(1,(Math.min(m,p.h.length-1-m)+1)/6);p.h[m]=Math.min(MAX*edge,p.h[m]+f.r*.35/(1+Math.abs(d)))}}gone=true;break}}
   if(gone){air.splice(i,1);continue}
   g.globalAlpha=f.fall?1:.55+f.z*.45;g.drawImage(spr,f.x-f.r*1.5,f.y-f.r*1.5,f.r*3,f.r*3);g.globalAlpha=1}
  requestAnimationFrame(frame)};
 requestAnimationFrame(frame)})();

})();
