/* Opening screen (sirf web app).
   Video loop + sound. Top-left corner: web app logo (red octopus). Corners par halka black fade.
   GET STARTED -> login card stretch hokar khulta hai (background = VEGA poster).
   Back = ulta. Login ho chuka ho to confirm (blue loader gif) -> LOGIN SUCCESSFUL -> main page zoom se. */
(()=>{
if(!document.documentElement.classList.contains('vapp'))return;
const VIDEO='vid/intro.mp4',APPLOGO='intro-assets/app-logo.png',STORE='intro-assets/store-logo.png',BG='intro-assets/login-bg.jpg',GIF='intro-assets/confirm.gif',POSTER='bg/card1.jpg',ACC='#d84311';
const EASE='cubic-bezier(.16,1,.3,1)';
let busy=false,auto=false;
const stored=()=>{try{return !!localStorage.getItem('vega-store-auth')}catch(e){return false}};
try{const f=sessionStorage.getItem('vg_intro_skip');sessionStorage.removeItem('vg_intro_skip');auto=!!f&&stored()}catch(e){}

const css=document.createElement('style');
css.textContent=`
@import url('https://fonts.googleapis.com/css2?family=Fredoka:wght@600;700&family=Inter:wght@600;800;900&display=swap');
#vin{position:fixed;inset:0;z-index:2147483200;background:#000;overflow:hidden;font-family:Inter,Arial,sans-serif;touch-action:manipulation;will-change:transform,opacity}
#vin video{position:absolute;inset:-16px;width:calc(100% + 32px);height:calc(100% + 32px);object-fit:cover}
#vin.behind video{filter:blur(12px) brightness(.45)}
#vin .fadeTop{position:absolute;left:0;top:0;width:100%;height:30%;pointer-events:none;background:linear-gradient(#000 0%,#000d 40%,#0000 100%)}
#vin .fadeBot{position:absolute;left:0;bottom:0;width:100%;height:62%;pointer-events:none;background:linear-gradient(#0000 0%,#000c 35%,#000 100%)}
#vin .corners{position:absolute;inset:0;pointer-events:none;background:
 radial-gradient(55% 22% at 0% 0%,#000a 0%,#0000 100%),
 radial-gradient(55% 22% at 100% 0%,#000a 0%,#0000 100%),
 radial-gradient(55% 22% at 0% 100%,#000a 0%,#0000 100%),
 radial-gradient(55% 22% at 100% 100%,#000a 0%,#0000 100%)}
#vin .top{position:absolute;left:4px;top:calc(env(safe-area-inset-top) + 2px);z-index:3;animation:vin-in .6s .3s both;transition:opacity .35s}
#vin .top img{width:60px;height:60px;object-fit:cover;border-radius:16px;display:block;box-shadow:0 6px 16px #000b}
#vin .foot{position:absolute;left:0;right:0;bottom:0;z-index:3;padding:0 24px calc(env(safe-area-inset-bottom) + 24px);text-align:center;color:#fff;animation:vin-in .6s .45s both;transition:opacity .35s}
#vin.behind .top,#vin.behind .foot{opacity:0;pointer-events:none}
#vin .copy{-webkit-mask-image:linear-gradient(#000 20%,#0000 100%);mask-image:linear-gradient(#000 20%,#0000 100%);margin-bottom:6px}
#vin .mono{font:500 10px ui-monospace,Menlo,Consolas,monospace;letter-spacing:.2em;color:#cfcfcf;margin:0 0 6px}
#vin h1{margin:0;font:800 28px/1.1 Inter,Arial,sans-serif;letter-spacing:-.02em;opacity:.8}
#vin h1 .g{color:#8a8a8a}
#vin .go{display:flex;align-items:center;justify-content:center;width:100%;max-width:300px;margin:14px auto 0;height:48px;border:0;border-radius:99px;background:${ACC};color:#fff;font:800 13px Inter,Arial,sans-serif;letter-spacing:.08em;box-shadow:0 10px 22px #000b;cursor:pointer;opacity:.7;transition:transform .15s,opacity .2s}
#vin .go:active{transform:scale(.97)}
#vin .hint{margin:10px 0 0;color:#fff;font:600 12px Inter,Arial,sans-serif;text-shadow:0 1px 4px #000}
@keyframes vin-in{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}
#vlogin{position:fixed;z-index:2147483300;left:50%;top:50%;width:min(390px,92vw);height:min(720px,92dvh);margin:calc(min(720px,92dvh) / -2) 0 0 calc(min(390px,92vw) / -2);border-radius:38px;overflow:hidden;background:#0a0a0a;box-shadow:0 30px 70px #000d;color:#fff;font-family:Inter,Arial,sans-serif;text-align:center;will-change:transform,opacity}
#vlogin .bgimg{position:absolute;inset:0;background:url(${BG}) center/cover;opacity:.3}
#vlogin .shade{position:absolute;inset:0;background:linear-gradient(#0a0a0a00 0%,#0a0a0a 62%)}
#vlogin .in{position:relative;height:100%;display:flex;flex-direction:column;justify-content:flex-end;padding:0 24px 26px;box-sizing:border-box}
#vlogin .store{width:88px;margin:0 auto auto;padding-top:56px;filter:drop-shadow(0 6px 14px #000c)}
#vlogin h2{margin:0;font:800 30px Inter,Arial,sans-serif;letter-spacing:-.02em}
#vlogin .sub{margin:8px 0 0;color:#a9a9a9;font-size:14px}
#vlogin .btns{display:flex;flex-direction:column;gap:12px;margin-top:24px}
#vlogin .pb{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;height:54px;border:0;border-radius:99px;background:#1d1d1f;color:#fff;font:600 15px Inter,Arial,sans-serif;cursor:pointer}
#vlogin .pb:active{transform:scale(.98)}
#vlogin .pb svg{width:20px;height:20px;flex:none}
#vlogin .msg{min-height:18px;margin:12px 0 0;font-size:12px;color:${ACC}}
#vlogin .terms{margin:10px 0 0;font-size:11px;line-height:1.45;color:#8a8a8a}
#vlogin .terms u{color:${ACC};text-decoration:none}
#vlogin .x{position:absolute;top:16px;right:16px;z-index:2;width:38px;height:38px;border-radius:50%;border:0;background:#ffffff1f;color:#fff;font-size:17px;cursor:pointer}
#vconf{position:fixed;inset:0;z-index:2147483400;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#fff;opacity:0;animation:conf-bg .35s ease forwards;font-family:Inter,Arial,sans-serif;color:#111}
#vconf img.load{width:min(70vw,300px);height:auto;object-fit:contain}
#vconf .txt{margin-top:-10px;font:800 20px Inter,Arial,sans-serif;letter-spacing:.04em;opacity:0;animation:conf-txt .5s 1.1s ease forwards}
#vconf .sub{margin-top:6px;font:500 11px ui-monospace,Menlo,Consolas,monospace;letter-spacing:.18em;color:#666;opacity:0;animation:conf-txt .5s 1.3s ease forwards}
@keyframes conf-bg{to{opacity:1}}
@keyframes conf-txt{to{opacity:1}}
`;
document.head.append(css);

const V=document.createElement('div');V.id='vin';V.style.visibility='hidden';
V.innerHTML=`<video id="vin-v" playsinline webkit-playsinline loop preload="auto" poster="${POSTER}" src="${VIDEO}"></video>
<div class="fadeTop"></div><div class="fadeBot"></div><div class="corners"></div>
<div class="top"><img src="${APPLOGO}" alt="VEGA"></div>
<div class="foot">
 <div class="copy">
  <p class="mono">MORE HANDS, LESS HASSLE</p>
  <h1>Better Work<br><span class="g">Happens</span> Together.</h1>
 </div>
 <button class="go" type="button">GET STARTED</button>
 <p class="hint" hidden>Tap anywhere for sound</p>
</div>`;
document.body.append(V);
const vid=V.querySelector('#vin-v'),btn=V.querySelector('.go'),hint=V.querySelector('.hint');

async function playWithSound(){
 vid.loop=true;vid.muted=false;vid.volume=1;
 try{await vid.play();hint.hidden=true}catch(e){
  vid.muted=true;try{await vid.play()}catch(_){}
  hint.hidden=false;
  const unlock=()=>{vid.muted=false;hint.hidden=true;vid.play().catch(()=>{});V.removeEventListener('pointerdown',unlock)};
  V.addEventListener('pointerdown',unlock);
 }
}
async function session(){try{const db=window.vsb;if(db){const r=await db.auth.getSession();return !!r.data.session}}catch(e){}return stored()}

/* main page: intro stretched zoom se bahar */
function launch(){
 vid.pause();
 V.animate([{transform:'scale(1)',opacity:1},{transform:'scale(1.3)',opacity:0}],{duration:900,easing:EASE,fill:'forwards'}).onfinish=()=>V.remove();
}

/* login confirm: blue loader gif (white screen), phir "LOGIN SUCCESSFUL", phir main page */
function confirmLogin(){
 if(document.getElementById('vconf'))return;
 busy=true;V.classList.add('behind');
 const c=document.createElement('div');c.id='vconf';
 c.innerHTML=`<img class="load" src="${GIF}" alt=""><div class="txt">LOGIN SUCCESSFUL</div><div class="sub">WELCOME TO VEGA</div>`;
 document.body.append(c);
 setTimeout(()=>{c.style.transition='opacity .5s';c.style.opacity='0';setTimeout(()=>{c.remove();launch()},500)},2900);
}

let fadeT=null;
function soundTo(target,ms){clearInterval(fadeT);const from=vid.volume,t0=performance.now();
 fadeT=setInterval(()=>{const k=Math.min(1,(performance.now()-t0)/ms);vid.volume=Math.max(0,Math.min(1,from+(target-from)*k));if(k>=1)clearInterval(fadeT)},40)}

/* button se card tak: ek hi transform + opacity. Open aur back dono ek hi path par */
let openFrom=null,card=null;
const GOOGLE='<svg viewBox="0 0 48 48"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 8 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.6-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 8 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.3 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.6-.4-3.5z"/></svg>';
const DISCORD='<svg viewBox="0 0 24 24"><path fill="#5865F2" d="M20.3 4.4A19 19 0 0 0 15.6 3l-.6 1.3a17 17 0 0 0-6 0L8.4 3A19 19 0 0 0 3.7 4.4C.8 8.7.1 12.9.4 17a19 19 0 0 0 5.8 2.9l1.3-2.1a12 12 0 0 1-2-1l.5-.4a13.6 13.6 0 0 0 11.6 0l.5.4a12 12 0 0 1-2 1l1.3 2.1A19 19 0 0 0 23.6 17c.4-4.8-.7-9-3.3-12.6zM8.5 14.6c-1.1 0-2-1-2-2.3s.9-2.3 2-2.3 2 1 2 2.3-.9 2.3-2 2.3zm7 0c-1.1 0-2-1-2-2.3s.9-2.3 2-2.3 2 1 2 2.3-.9 2.3-2 2.3z"/></svg>';

function loginCard(){
 if(card)return;
 const src=btn.getBoundingClientRect();
 card=document.createElement('div');card.id='vlogin';
 card.innerHTML=`<div class="bgimg"></div><div class="shade"></div>
 <button class="x" type="button" aria-label="Close">✕</button>
 <div class="in">
  <img class="store" src="${STORE}" alt="VEGA Store Private Ltd">
  <h2>Let's Get Started</h2>
  <p class="sub">Login karke apne favourite creators se milein</p>
  <div class="btns">
   <button class="pb" data-p="discord" type="button">${DISCORD}<span>Continue with Discord</span></button>
   <button class="pb" data-p="google" type="button">${GOOGLE}<span>Continue with Google</span></button>
  </div>
  <div class="msg"></div>
  <p class="terms">By signing up, you are creating a VEGA account and agree to VEGA's <u>Terms</u> and <u>Privacy Policy</u>.</p>
 </div>`;
 document.body.append(card);
 const r=card.getBoundingClientRect();
 openFrom=`translate(${src.left+src.width/2-(r.left+r.width/2)}px,${src.top+src.height/2-(r.top+r.height/2)}px) scale(${src.width/r.width},${src.height/r.height})`;
 card.animate([{transform:openFrom,opacity:.4},{transform:'none',opacity:1}],{duration:900,easing:EASE});
 V.classList.add('behind');soundTo(0.12,900);
 card.querySelector('.x').onclick=closeCard;
 const msg=card.querySelector('.msg');
 card.querySelectorAll('.pb').forEach(b=>b.onclick=async()=>{
  const p=b.dataset.p,db=window.vsb;
  if(!db){msg.textContent='Loading… ek baar phir tap karein.';return}
  msg.textContent=(p==='discord'?'Discord':'Google')+' khul raha hai…';
  const opts={redirectTo:new URL('auth.html',location.href).href};
  if(p==='discord')opts.scopes='identify email';
  try{const {error}=await db.auth.signInWithOAuth({provider:p,options:opts});
   if(error)msg.textContent=error.message}catch(e){msg.textContent='Login abhi nahi ho paya. Dobara try karein.'}
 });
}
/* back: card wapas button mein (opening ka ulta) */
function closeCard(){
 if(!card)return;
 const c=card;card=null;
 c.animate([{transform:'none',opacity:1},{transform:openFrom,opacity:0}],{duration:800,easing:EASE,fill:'forwards'}).onfinish=()=>c.remove();
 V.classList.remove('behind');soundTo(1,800);busy=false;
}

btn.onclick=async()=>{
 if(busy)return;busy=true;
 if(await session()){return confirmLogin()}
 busy=false;
 btn.animate([{transform:'scale(1)'},{transform:'scaleX(1.06) scaleY(.92)'},{transform:'scale(1)'}],{duration:260,easing:'ease-out'});
 setTimeout(loginCard,180);
};

async function start(){
 V.style.visibility='';playWithSound();
 if(await session()){return confirmLogin()}
 if(auto)setTimeout(()=>{if(!busy){busy=true;launch()}},1500);
}
const t0=performance.now();
(function wait(){const b=document.getElementById('boot');const gone=!b||getComputedStyle(b).opacity==='0';if(gone||performance.now()-t0>9000)return start();setTimeout(wait,120)})();
})();
