/* web app: Subscription wheel. Admin fills details/amount/duration, saved in site_settings > subscriptions.
   The price is checked again on the server by order_total (see subscriptions.sql). */
(()=>{
if(!document.documentElement.classList.contains('vapp'))return;
const APPS=[['Netflix','#e50914','ad681cc0ce'],['Spotify','#1db954','be2ff48b45'],['Discord','#5865f2','64c7eab572'],['Prime Video','#0ea5e9','bd4b0784ce'],['Crunchyroll','#f47521','de63f039dd'],['Disney+ Hotstar','#1e3a8a','ac3393db2d'],['ElevenLabs','#333333','6f6209e5c8'],['Claude','#c2410c','e8340e9aab'],['ChatGPT','#0f766e','c602ed001d']];
const N=APPS.length,GAP=72,ROOM=62,calm=matchMedia('(prefers-reduced-motion:reduce)').matches,EASE='cubic-bezier(.22,1,.36,1)';
const db=()=>window.vsb,E=v=>String(v??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),mod=i=>((i%N)+N)%N;
let data={},admin=false;
async function load(){const c=db();if(!c)return;
 const r=await c.from('site_settings').select('value').eq('key','subscriptions').maybeSingle();if(r.error)throw r.error;data=r.data?.value||{}}
async function role(){try{const c=db(),u=(await c.auth.getSession()).data.session?.user;admin=!!u&&(await c.from('profiles').select('role').eq('id',u.id).single()).data?.role=='admin'}catch(e){admin=false}}

document.head.insertAdjacentHTML('beforeend',`<style>
html body #vgsub{position:fixed;inset:0;z-index:2000;display:flex;flex-direction:column;overflow:hidden;background:radial-gradient(70% 45% at 85% 45%,color-mix(in srgb,var(--bgc,#ffd400) 34%,transparent),transparent),radial-gradient(60% 35% at 0 100%,#ffd4004d,transparent),linear-gradient(160deg,#fbf8e8,#e9e6da)!important;color:#1c1d22;font-family:'Red Hat Display',system-ui,sans-serif;user-select:none;-webkit-user-select:none;padding:env(safe-area-inset-top) env(safe-area-inset-right,0px) env(safe-area-inset-bottom) env(safe-area-inset-left,0px)}
#vgsub button,#vgsub input,#vgsub textarea{font:inherit;color:inherit}#vgsub button{cursor:pointer;-webkit-tap-highlight-color:transparent}
#vgsub header{display:flex;align-items:center;gap:12px;padding:14px 16px 0;position:relative;z-index:3}#vgsub h1{flex:1;margin:0;font-size:22px;font-weight:900;color:#1c1d22}
#vgsub header button{height:42px;min-width:42px;border:0;border-radius:99px;background:#fff;box-shadow:0 4px 14px #0000001a;font-weight:800}#vgsub .bk{font-size:24px}#vgsub .ed{padding:0 18px;background:#1c1d22;color:#fff}
#vgsub [hidden]{display:none!important}
#vgsub .wh{position:relative;flex:1;min-height:0;touch-action:none;overflow:hidden;cursor:grab}
#vgsub .ring{position:absolute;border:2px solid #0000001f;border-radius:50%;pointer-events:none}
#vgsub .mark{position:absolute;width:56px;height:20px;margin-top:-10px;border-radius:5px 12px 12px 5px;background:#4a4c52;pointer-events:none}
#vgsub .ap{position:absolute;left:0;top:0;height:52px;display:flex;align-items:center;justify-content:flex-end;gap:16px;will-change:transform,opacity;transform-origin:calc(100% - 34px) 50%}
#vgsub .ap span{font-weight:700;font-size:15px;color:#55575f;white-space:nowrap;transition:opacity .2s}
#vgsub .ap i{width:68px;height:52px;border-radius:26px;background:#fff;display:grid;place-items:center;border:2px solid transparent;transition:border-color .25s,background .25s,scale .35s ${EASE}}
#vgsub .ap img{width:32px;height:32px;object-fit:contain;border-radius:8px;pointer-events:none}
#vgsub .ap.on i{border-color:var(--c);background:color-mix(in srgb,var(--c) 12%,#fff);scale:1.12}#vgsub .ap.on span{opacity:0}
#vgsub .info{position:absolute;left:14px;translate:0 -50%;pointer-events:none;text-align:right;display:grid;justify-items:end;gap:4px}
#vgsub .info b{font-size:17px;font-weight:900;border:1px solid #0000001f;background:#fff;border-radius:99px;padding:5px 13px}
#vgsub .info p{margin:0;font-size:12.5px;line-height:1.35;color:#4c4e57;white-space:pre-line;overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:4;overflow-wrap:anywhere}
#vgsub .info strong{font-size:26px;font-weight:900}#vgsub .info small{font-size:12px;font-weight:700;color:#6a6c74}
#vgsub footer{display:flex;gap:10px;padding:10px 16px 18px;position:relative;z-index:3}
#vgsub .q{display:flex;align-items:center;gap:6px;background:#fff;border-radius:99px;padding:5px;box-shadow:0 6px 18px #0000001a}#vgsub .q button{width:44px;height:44px;border:0;border-radius:50%;background:#f0f0f3;font-size:22px}#vgsub .q output{min-width:26px;text-align:center;font-weight:900}
#vgsub .go{flex:1;border:0;border-radius:99px;background:#1c1d22;color:#fff;font-weight:900;font-size:15px;transition:transform .3s ${EASE},opacity .2s}#vgsub .go:active{transform:scale(.96)}#vgsub .go:disabled{opacity:.45;cursor:default}
#vgsub form{position:absolute;left:0;right:0;bottom:0;z-index:5;background:#fff!important;border-radius:30px 30px 0 0;box-shadow:0 -14px 40px #0003;padding:20px 18px calc(env(safe-area-inset-bottom) + 18px);display:grid;gap:10px;max-height:90%;overflow:auto}
#vgsub form h3{margin:0;color:#1c1d22}#vgsub label{display:grid;gap:4px;font-size:12px;font-weight:800;color:#6a6c74}
#vgsub input,#vgsub textarea{box-sizing:border-box;width:100%;border:1px solid #0002;border-radius:14px!important;background:#f6f6f8!important;border:1px solid #0002!important;padding:12px 14px;font-size:16px;user-select:text;-webkit-user-select:text;color:#1c1d22!important}
#vgsub form .row{display:flex;gap:8px}#vgsub form .row button{flex:1;height:48px;border:0;border-radius:99px;background:#f0f0f3;color:#1c1d22!important;font-weight:900}#vgsub form .row .sv{background:#1c1d22;color:#fff!important}#vgsub .msg{margin:0;color:#c81e1e;font-size:13px;min-height:16px}
#vgsub .hasdr-info{box-sizing:border-box;padding-left:58px}
#vgsub .dr{position:absolute;left:max(4px,calc((100% - 460px)/2));top:50%;height:280px;width:60px;margin-top:-140px;touch-action:none;z-index:2}
#vgsub .dr::before{content:"";position:absolute;left:50%;top:0;bottom:0;width:2px;background:linear-gradient(#0000,#0000004d,#0000)}
#vgsub .dr button{position:absolute;left:3px;top:115px;width:54px;height:50px;padding:2px;border:2px solid transparent;border-radius:18px;background:#fff;font-size:11px;font-weight:800;line-height:1.15;transition:transform .2s ease-out,opacity .2s}
#vgsub .dr button.on{border-color:var(--bgc)}

</style>`);

let box=null;
async function open(name){
 if(box)return;
 const p=box=document.createElement('div');p.id='vgsub';p.setAttribute('role','dialog');p.setAttribute('aria-modal','true');p.setAttribute('aria-label','Subscription');
 p.innerHTML=`<header><button class="bk" aria-label="Back">‹</button><h1>Subscription</h1><button class="ed" hidden>Edit</button></header>
<div class="wh" tabindex="0"><i class="ring"></i><i class="mark"></i><div class="dr" hidden></div>${APPS.map((a,i)=>`<div class="ap" data-i="${i}" style="--c:${a[1]}"><span>${E(a[0])}</span><i><img src="a/${a[2]}.webp" alt="${E(a[0])}"></i></div>`).join('')}<div class="info" aria-live="polite"></div></div>
<footer><div class="q"><button data-q="-1" aria-label="Kam">−</button><output>1</output><button data-q="1" aria-label="Zyada">+</button></div><button class="go" disabled>Loading…</button></footer>`;
 document.body.append(p);
 const $=s=>p.querySelector(s),wh=$('.wh'),info=$('.info'),ring=$('.ring'),mark=$('.mark'),els=[...p.querySelectorAll('.ap')];
 let pos=Math.max(0,APPS.findIndex(a=>a[0]==name)),goal=pos,auto=!name&&!calm,cur=-1,drag=null,qty=1,idle=0,drawn=null,last=0,W=0,H=0,cx=0,ready=false,form=null,di=0,sy=null,swiped=false;
 const size=()=>{W=wh.clientWidth;H=wh.clientHeight;const col=Math.min(W,460),x0=(W-col)/2;cx=x0+col*.74;
  const R=Math.max(H*.62,300),edge=cx+54;ring.style.cssText=`width:${R*2}px;height:${R*2}px;left:${edge}px;top:${H/2-R}px`;mark.style.left=edge-22+'px';mark.style.top=H/2+'px';
  info.style.left=x0+14+'px';info.style.width=cx-x0-56+'px';info.style.top=H/2+'px';els.forEach(e=>e.style.width=cx+34-x0+'px');drawn=null};
 const plans=()=>{const v=data[APPS[cur][0]]||{};return [v,...(v.plans||[])].filter(x=>+x.amount>0&&x.duration)};
 const price=()=>plans()[di]||null;
 const dr=$('.dr'),lay=()=>[...dr.children].forEach((b,i)=>{const d=i-di,a=Math.abs(d);b.style.transform=`translateY(${d*58}px) scale(${a?.86:1.06})`;b.style.opacity=Math.max(0,1-a*.38);b.style.pointerEvents=a>2?'none':'';b.classList.toggle('on',!d)});
 const rail=()=>{const l=plans();dr.hidden=l.length<2;info.classList.toggle('hasdr-info',!dr.hidden);dr.innerHTML=l.map((x,i)=>`<button type="button" data-d="${i}">${E(x.duration)}</button>`).join('');lay()};
 const pick=i=>{const n=Math.max(0,Math.min(plans().length-1,i));if(n===di)return;di=n;navigator.vibrate&&navigator.vibrate(8);lay();details(false)};
 dr.onpointerdown=e=>{e.stopPropagation();hold();sy=e.clientY;swiped=false};
 dr.onpointermove=e=>{e.stopPropagation();if(sy===null)return;const s=Math.trunc((sy-e.clientY)/40);if(s){swiped=true;sy=e.clientY;pick(di+s)}};
 dr.onpointerup=dr.onpointercancel=e=>{e.stopPropagation();sy=null};
 dr.onclick=e=>{const b=e.target.closest('button');if(b&&!swiped)pick(+b.dataset.d)};
 function details(animate){const a=APPS[cur],v=data[a[0]]||{},ph=(x,t)=>x?E(x):admin?t:'';
  const live=price(),o=live||v;
  info.innerHTML=`<b>${E(a[0])}</b>`+(live||admin?`<p>${ph(v.text,'Text (fill)')}</p><strong>${o.amount?'₹'+Number(o.amount).toLocaleString('en-IN'):admin?'Amount (fill)':''}</strong><small>${ph(o.duration,'Duration (fill)')}</small>`:`<p>${ready?'Coming soon':'Loading…'}</p>`);
  if(animate&&!calm)info.animate([{opacity:0,transform:'translateX(-14px)'},{opacity:1,transform:'none'}],{duration:260,easing:EASE});button()}
 function button(){const v=price(),go=$('.go');$('.q output').textContent=qty;go.disabled=!v;go.textContent=v?`Book now · ₹${(v.amount*qty).toLocaleString('en-IN')}`:ready?'Coming soon':'Loading…'}
 function paint(){const x0=cx+34;
  els.forEach((e,i)=>{let d=mod(i-pos);if(d>N/2)d-=N;const a=Math.abs(d),near=Math.min(1,a);
   const y=H/2+d*GAP+Math.sign(d)*near*ROOM,x=cx+34-parseFloat(e.style.width)+Math.min(a,4)**2*7;
   e.style.transform=`translate3d(${x.toFixed(1)}px,${(y-26).toFixed(1)}px,0) rotate(${(-d*3.500).toFixed(2)}deg)`;
   e.style.opacity=Math.max(0,Math.min(1,a<1?1-a*.15:.85-(a-1)*.26)).toFixed(3);e.style.pointerEvents=a>3.500?'none':''});
  const n=mod(Math.round(pos));if(n!==cur){const first=cur<0;cur=n;qty=1;di=0;p.style.setProperty('--bgc',APPS[n][1]);rail();els.forEach((e,i)=>e.classList.toggle('on',i==n));details(!first)}}
 /* one loop: slow endless spin until the user touches, then it settles on an icon */
 (function frame(t){if(box!==p)return;const dt=Math.min(.05,last?(t-last)/1000:0);last=t;
  if(auto&&!drag&&!form)pos+=dt*.34;
  else if(!drag){pos+=(goal-pos)*(1-Math.exp(-11*dt));if(Math.abs(goal-pos)<.001)pos=goal}
  if(pos!==drawn){drawn=pos;paint()}requestAnimationFrame(frame)})(performance.now());
 const hold=to=>{auto=false;goal=to??Math.round(pos);clearTimeout(idle);if(!calm)idle=setTimeout(()=>{if(qty==1&&!form&&!drag)auto=true},12000)};
 wh.onpointerdown=e=>{hold(pos);drag={y:e.clientY,p:pos,last:pos,t:e.timeStamp,v:0,m:0,hit:e.target.closest('.ap')};wh.setPointerCapture(e.pointerId)};
 wh.onpointermove=e=>{if(!drag)return;const dy=e.clientY-drag.y;drag.m=Math.max(drag.m,Math.abs(dy));pos=drag.p-dy/GAP;const ms=Math.max(8,e.timeStamp-drag.t);drag.v=(pos-drag.last)/ms*1000;drag.last=pos;drag.t=e.timeStamp};
 wh.onpointerup=wh.onpointercancel=e=>{if(!drag)return;const d=drag;drag=null;
  if(d.m<8&&d.hit){let k=mod(+d.hit.dataset.i-pos);if(k>N/2)k-=N;return hold(Math.round(pos+k))}
  const fling=e.timeStamp-d.t<90?Math.max(-3,Math.min(3,d.v*.18)):0;hold(Math.round(pos+fling))};
 let wheelAt=0;wh.addEventListener('wheel',e=>{e.preventDefault();if(Date.now()-wheelAt<160)return;wheelAt=Date.now();hold(Math.round(goal)+Math.sign(e.deltaY))},{passive:false});
 wh.onkeydown=e=>{const k={ArrowUp:-1,ArrowDown:1}[e.key];if(k){e.preventDefault();hold(Math.round(pos)+k)}};

 const close=()=>{if(box!==p)return;box=null;clearTimeout(idle);ro.disconnect();removeEventListener('keydown',esc);
  if(calm)return p.remove();p.style.pointerEvents='none';p.animate([{opacity:1},{opacity:0}],{duration:240,fill:'forwards'}).onfinish=()=>p.remove()};
 const esc=e=>{if(e.key=='Escape')close()};addEventListener('keydown',esc);
 $('.bk').onclick=close;
 $('.q').onclick=e=>{const b=e.target.closest('button');if(!b)return;hold();paint();qty=Math.max(1,Math.min(10,qty+ +b.dataset.q));button()};
 $('.go').onclick=()=>{hold();paint();const v=price();if(!v)return;
  const item=`Subscription: ${APPS[cur][0]} (${v.duration}) x${qty}`,total=v.amount*qty;close();window.checkout&&window.checkout(item,total)};

 /* admin only: the database also refuses writes from anyone else */
 $('.ed').onclick=()=>{if(form)return;hold();paint();const name=APPS[cur][0],v=data[name]||{};
  form=document.createElement('form');
  form.innerHTML=`<h3>${E(name)}</h3><label>Text<textarea name="text" rows="3" maxlength="300" placeholder="Text (fill)">${E(v.text||'')}</textarea></label><label>Amount ₹<input name="amount" type="number" inputmode="numeric" min="1" max="100000" step="1" placeholder="Amount (fill)" value="${E(v.amount||'')}"></label><label>Duration<input name="duration" maxlength="30" placeholder="Duration (fill), e.g. 1 month" value="${E(v.duration||'')}"></label><p class="msg" role="status"></p>${[0,1,2,3].map(k=>{const x=(v.plans||[])[k]||{};return `<div class="row"><label>Duration ${k+2}<input name="d${k}" maxlength="30" value="${E(x.duration||'')}"></label><label>Price ₹<input name="a${k}" type="number" inputmode="numeric" min="1" max="100000" value="${+x.amount||''}"></label></div>`}).join('')}<div class="row"><button type="button" class="cn">Cancel</button><button class="sv">Save &amp; go live</button></div>`;
  p.append(form);if(!calm)form.animate([{transform:'translateY(100%)'},{transform:'none'}],{duration:380,easing:EASE});
  const f=form,done=()=>{f.remove();form=null;hold()};f.querySelector('.cn').onclick=done;
  f.onsubmit=async e=>{e.preventDefault();const msg=f.querySelector('.msg'),sv=f.querySelector('.sv');
   const amount=Math.round(+f.elements.amount.value||0),duration=f.elements.duration.value.replace(/[()]/g,'').trim(),text=f.elements.text.value.trim();
   if(amount&&!duration||!amount&&duration)return msg.textContent='Amount aur Duration dono bharein (ya dono khali chhodein).';
   const plans=[];for(let k=0;k<4;k++){const d=f.elements['d'+k].value.replace(/[()]/g,'').trim(),a=Math.round(+f.elements['a'+k].value||0);
    if(!d&&!a)continue;if(!d||!a||!duration||d==duration||plans.some(x=>x.duration==d))return msg.textContent='Har duration alag ho, uska price bhi bharein, aur pehla Amount/Duration khali na ho.';plans.push({duration:d,amount:a})}
   sv.disabled=true;msg.textContent='Saving…';
   try{await load();const next={...data,[name]:{text,amount,duration,plans}};
    const r=await db().from('site_settings').upsert({key:'subscriptions',value:next,updated_at:new Date().toISOString()}).select();
    if(r.error)throw r.error;if(!r.data?.length)throw new Error('Admin permission needed');
    data=next;done();di=0;rail();details(true)}catch(x){msg.textContent=x.message;sv.disabled=false}}};

 const ro=new ResizeObserver(()=>{size();paint()});size();paint();ro.observe(wh);
 if(!calm){p.animate([{opacity:0},{opacity:1}],{duration:260});
  els.forEach((e,i)=>{let d=mod(i-Math.round(pos));if(d>N/2)d-=N;e.firstChild.nextSibling.animate([{opacity:0,translate:'80px 0'},{opacity:1,translate:'0 0'}],{duration:460,delay:80+(d+4)*45,easing:EASE,fill:'backwards'})})}
 try{await Promise.all([load(),role()])}catch(e){}
 if(box!==p)return;ready=true;$('.ed').hidden=!admin;rail();details(true)}

window.vgSubs={open};
addEventListener('click',e=>{const b=e.target.closest('[data-sub-app]');if(b){e.preventDefault();e.stopPropagation();open(b.dataset.subApp)}},true);
})();
