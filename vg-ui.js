/* web app: card open animation, curved sliders + arc scrollbar, product page, motion login */
(()=>{
if(!document.documentElement.classList.contains('vapp'))return;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,EASE='cubic-bezier(.22,1,.36,1)';
const mk=(h,to=document.body)=>{to.insertAdjacentHTML('beforeend',h);return to.lastElementChild};
const anim=(n,k,o)=>calm?null:n.animate(k,{duration:520,easing:EASE,fill:'backwards',...o});
document.head.insertAdjacentHTML('beforeend',`<style>
.vg-grow{position:fixed;inset:0;z-index:5000;pointer-events:none;background:#fff;display:grid;place-items:center}.vg-grow img{width:46%;max-height:40%;object-fit:contain}
.arc{position:relative;height:150px;overflow:hidden;touch-action:pan-y;user-select:none;width:100%}
.arc b{position:absolute;left:50%;top:14px;width:62px;margin-left:-31px;height:58px;border:1px solid #0001;border-radius:16px;background:#fff;color:#111;display:grid;place-items:center;font:700 11px/1.15 system-ui;text-align:center;overflow:hidden;padding:3px;transform-origin:50% 270px;transition:transform .45s ${EASE},opacity .45s}
.arc b.on{background:#f0f0f3;font-weight:900;font-size:13px}
.arc:after{content:"";position:absolute;left:50%;top:92px;width:380px;height:380px;margin-left:-190px;border-radius:50%;background:#f3f3f5}
.dsub .dsl[data-side=l]{clip-path:url(#vgL)!important}.dsub .dsl[data-side=r]{clip-path:url(#vgR)!important}.dsub .dsl[data-side=c]{clip-path:url(#vgC)!important}.dsub+div{width:100%;padding-bottom:90px}
html.vapp #post .dsub .dsl{clip-path:url(#vgS)!important;height:340px!important;background:#1b1340!important;padding:0!important;border:0!important;box-shadow:none!important}
html.vapp #post .dsub .fi{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;margin:0!important;padding:0!important;transform:none!important;border-radius:0!important}
html.vapp #post .dsub .fi img{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;max-width:none!important;max-height:none!important;margin:0!important;border-radius:0!important;object-fit:cover!important;transform:none!important;box-shadow:none!important}
html.vapp #post .dsub .tx{position:absolute!important;left:20px!important;right:20px!important;bottom:26px!important;top:auto!important;z-index:2;display:block!important;padding:12px 20px!important;border-radius:99px;background:linear-gradient(100deg,#0522ff,#00a8ff);color:#fff!important;text-align:left;transform:rotate(-4deg)!important}
html.vapp #post .dsub .tx b,html.vapp #post .dsub .tx small{display:block!important;margin:0!important;color:#fff!important;letter-spacing:0!important;text-shadow:none!important;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
html.vapp #post .dsub .tx b{font-size:18px!important;font-style:normal!important}html.vapp #post .dsub .tx small{font-size:11px!important}html.vapp #post .dsub .tx small::before{content:none!important}
html.vapp #post .dsub .dsl .pp{display:none!important}
#vgp{position:fixed;inset:0;z-index:2000;overflow:auto;background:#f6f1de73;backdrop-filter:blur(48px);-webkit-backdrop-filter:blur(48px);color:#111;font-family:'Red Hat Display',system-ui;display:flex;flex-direction:column;padding:max(14px,env(safe-area-inset-top)) env(safe-area-inset-right,0px) env(safe-area-inset-bottom) env(safe-area-inset-left,0px)}
#vgp button{font:inherit;cursor:pointer;color:inherit}
#vgp header{display:flex;gap:14px;align-items:center;padding:0 18px}#vgp .bk{border:0;background:#f0f0f3;width:40px;height:40px;border-radius:50%;font-size:22px;flex:none}
#vgp header div{flex:1;min-width:0}#vgp header strong{display:block;font-size:22px;font-weight:900}#vgp header small{font-size:12px;color:#555}
#vgp .car{position:relative;flex:1;min-height:300px;margin:14px 0 44px;touch-action:pan-y}
#vgp figure{position:absolute;left:19%;width:62%;height:100%;margin:0;background:linear-gradient(160deg,#e9e4ff,#fdeeb8);display:grid;place-items:center;transition:transform .55s ${EASE};border-radius:28px}
#vgp figure{overflow:hidden}#vgp figure img{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;object-fit:cover}
#vgp figure{clip-path:url(#vgS);z-index:1}#vgp figure[data-side=c]{z-index:2}
#vgp .tag{display:block;position:relative;z-index:3;margin:-76px 34px 16px 22px;padding:14px 28px;border-radius:99px;color:#fff;background:linear-gradient(100deg,#0522ff,#00a8ff);transform:rotate(-4deg);box-shadow:0 14px 30px #0522ff44}
#vgp .tag b{display:block;font-size:18px;font-weight:900}#vgp .tag small{display:block;font-size:12px}
#vgp .buy{display:flex;gap:10px;padding:0 18px 14px}#vgp .q{display:flex;align-items:center;gap:6px;background:#f0f0f3;border-radius:99px;padding:4px}#vgp .q button{border:0;background:#fff;width:40px;height:40px;border-radius:50%;font-size:20px}#vgp .q b{min-width:22px;text-align:center}
#vgp .go{flex:1;border:0;border-radius:99px;background:#111;color:#fff;font-weight:900}
html.vapp body .axm{padding:0!important}html.vapp body .axm .axc{width:100%!important;max-width:none!important;height:100dvh!important;max-height:none!important;border-radius:0!important;display:flex!important;flex-direction:column!important;overflow:auto!important}
html.vapp body #axm .axc .axb{flex:0 0 34dvh!important;height:34dvh!important;overflow:hidden}html.vapp body #axm .axb::after{display:none}html.vapp body #axm .axb img{width:100%;height:34dvh!important;object-fit:cover;animation:vgZoom 9s ease-in-out infinite alternate}
html.vapp .axm .axf{flex:1 0 auto;overflow:visible}
html.vapp .axm:not([hidden]) .axf>*,html.vapp .axm:not([hidden]) #axform>*{animation:vgUp .7s ${EASE} backwards}
html.vapp .axm .axf>:nth-child(2),html.vapp .axm #axform>:nth-child(2){animation-delay:.08s}html.vapp .axm .axf>:nth-child(3),html.vapp .axm #axform>:nth-child(3){animation-delay:.16s}html.vapp .axm .axf>:nth-child(4),html.vapp .axm #axform>:nth-child(4){animation-delay:.24s}html.vapp .axm .axf>:nth-child(n+5),html.vapp .axm #axform>:nth-child(n+5){animation-delay:.32s}
html.vapp .axm .axgo{animation:vgUp .7s .4s backwards,vgBeat 2.4s 1.2s infinite!important}
@keyframes vgUp{from{opacity:0;transform:translateY(46px) scale(.94)}}@keyframes vgZoom{to{transform:scale(1.14) translateY(-2%)}}@keyframes vgBeat{50%{transform:scale(1.025)}}
@media(prefers-reduced-motion:reduce){.axm *{animation:none!important}}
</style>`);
mk(`<svg width="0" height="0" style="position:absolute"><defs>
<clipPath id="vgC" clipPathUnits="objectBoundingBox"><path d="M.2 0H.8Q.88 0 .91 .08Q1.06 .5 .91 .92Q.88 1 .8 1H.2Q.12 1 .09 .92Q-.06 .5 .09 .08Q.12 0 .2 0Z"/></clipPath>
<clipPath id="vgL" clipPathUnits="objectBoundingBox"><path d="M0 .03H.82Q.9 .03 .93 .11Q1.08 .5 .93 .89Q.9 .97 .82 .97H0Z"/></clipPath>
<clipPath id="vgR" clipPathUnits="objectBoundingBox"><path d="M1 .03H.18Q.1 .03 .07 .11Q-.08 .5 .07 .89Q.1 .97 .18 .97H1Z"/></clipPath><clipPath id="vgS" clipPathUnits="objectBoundingBox"><path d="M.24 .02C.45 -.01 .68 .06 .84 .03C1.03 .03 1 .2 .93 .33C.84 .52 1.04 .66 .98 .85C.95 1 .84 1 .72 .98C.52 .94 .34 1.02 .16 .98C-.02 .95 .01 .8 .07 .68C.17 .48 -.04 .35 .02 .17C.05 .04 .13 .03 .24 .02Z"/></clipPath></defs></svg>`);

/* one open animation for every card */
const grow=card=>{if(calm)return;const r=card.getBoundingClientRect(),im=card.querySelector('img'),g=mk('<div class="vg-grow"></div>');if(im){const c=new Image();c.src=im.src;g.append(c)}
 const from=`inset(${r.top}px ${innerWidth-r.right}px ${innerHeight-r.bottom}px ${r.left}px round 28px)`;
 g.animate([{clipPath:from,opacity:1},{clipPath:'inset(0px 0px 0px 0px round 0px)',opacity:1,offset:.65},{clipPath:'inset(0px 0px 0px 0px round 0px)',opacity:0}],{duration:760,easing:EASE,fill:'forwards'}).onfinish=()=>g.remove()};

/* arc scrollbar: drag or tap */
const arc=(to,labels,pick)=>{const a=mk('<div class="arc" role="listbox"></div>',to),B=labels.map((t,i)=>{const b=mk('<b role="option" tabindex="0"></b>',a);b.textContent=t;b.dataset.i=i;return b});
 let cur=0,x=null,s=0,drag=false;const set=n=>{cur=n;B.forEach((b,i)=>{const d=i-n;b.style.transform=`rotate(${d*16}deg)`;b.style.opacity=Math.abs(d)>3?0:1-Math.abs(d)*.18;b.classList.toggle('on',Math.abs(d)<.5);b.setAttribute('aria-selected',Math.abs(d)<.5)})};
 const go=n=>pick(Math.max(0,Math.min(B.length-1,Math.round(n))));
 a.onpointerdown=e=>{e.stopPropagation();x=e.clientX;s=cur;drag=false};
 a.onpointermove=e=>{e.stopPropagation();if(x===null)return;const n=Math.round(s-(e.clientX-x)/60);if(Math.abs(e.clientX-x)>8){drag=true;if(n!==cur)go(n)}};
 a.onpointerup=a.onpointercancel=e=>{e.stopPropagation();x=null};
 a.onclick=e=>{e.stopPropagation();const b=e.target.closest('b');if(b&&!drag)go(+b.dataset.i)};
 a.onkeydown=e=>{const k={ArrowLeft:-1,ArrowRight:1}[e.key];if(k)go(cur+k)};
 set(0);return set};

/* product page */
const read=list=>list.map(v=>{const t=v.querySelector('.vb')?.dataset.t||'',m=t.match(/₹([\d,]+)/);return m&&{name:v.querySelector('.vt').textContent,sub:v.querySelector('.vs').textContent,img:v.querySelector('.vi img').src,price:+m[1].replace(/,/g,''),item:t}}).filter(Boolean);
function product(P,start=0){
 document.getElementById('vgp')?.remove();
 const p=mk(`<div id="vgp" role="dialog" aria-modal="true" aria-label="Product"><header><button class="bk" aria-label="Back">←</button><div><strong class="pr"></strong><small class="su"></small></div><div><strong>UPI</strong><small>Secure order</small></div></header><div class="car"></div><div class="tag"><b></b><small></small></div><div class="dl"></div><div class="buy"><div class="q"><button data-q="-1" aria-label="Kam">−</button><b>1</b><button data-q="1" aria-label="Zyada">+</button></div><button class="go">Buy now</button></div></div>`);
 const q=s=>p.querySelector(s),F=P.map(x=>{const f=mk('<figure><img alt=""></figure>',q('.car'));f.firstChild.src=x.img;return f});
 let i=0,n=1,x0=null;
 const price=()=>{q('.q b').textContent=n;q('.go').textContent=`Buy now ₹${(P[i].price*n).toLocaleString('en-IN')}`};
 const show=k=>{i=Math.max(0,Math.min(P.length-1,k));n=1;F.forEach((f,j)=>{const d=j-i;f.style.transform=`translateX(${d*84}%) scale(${d?.86:1})`;f.dataset.side=d<0?'l':d>0?'r':'c'});
  q('.pr').textContent='₹'+P[i].price.toLocaleString('en-IN');q('.su').textContent=P[i].sub;q('.tag b').textContent=P[i].name;q('.tag small').textContent=P[i].sub;dial(i);price();anim(q('.tag'),[{opacity:0,translate:'0 30px'},{opacity:1,translate:'0 0'}])};
 const dial=arc(q('.dl'),P.map(x=>x.name),k=>show(k));
 show(start);
 [...p.children].forEach((c,j)=>anim(c,[{opacity:0,translate:'0 60px'},{opacity:1,translate:'0 0'}],{delay:220+j*70}));
 q('.car').onpointerdown=e=>x0=e.clientX;q('.car').onpointerup=e=>{if(x0!==null&&Math.abs(e.clientX-x0)>40)show(i+(e.clientX<x0?1:-1));x0=null};
 q('.bk').onclick=()=>{const a=anim(p,[{opacity:1,transform:'none'},{opacity:0,transform:'scale(.9)'}],{duration:280,fill:'forwards'});a?a.onfinish=()=>p.remove():p.remove()};
 q('.q').onclick=e=>{const b=e.target.closest('button');if(b){n=Math.max(1,Math.min(10,n+ +b.dataset.q));price()}};
 q('.go').onclick=()=>{const x=P[i],item=n>1?`${x.item} × ${n}`:x.item;p.remove();window.checkout&&window.checkout(item,x.price*n)};
}

/* clicks: product card or slider opens the product page, other cards just animate open */
let replay=false;
addEventListener('click',e=>{
 if(replay||e.target.closest('#vgp,.arc'))return;
 const card=e.target.closest('#vgx-vl .c,#vgx-fd .fd:not(.f2),.dsub .dsl:not(.soon),.vc,#ad45 .ak');if(!card||e.target.closest('.vh'))return;
 if(card.matches('.vc')){const all=[...card.parentElement.querySelectorAll('.vc')],P=read(all),k=P.findIndex(x=>x.item==card.querySelector('.vb')?.dataset.t);if(k<0)return;e.stopPropagation();e.preventDefault();grow(card);product(P,k);return}
 grow(card);
 const a=card.dataset.a||'';
 if(card.matches('.dsl')&&a.startsWith('px_')&&a!='px_join'){
  e.stopPropagation();const box=card.closest('.db_').parentElement,keep=[...box.childNodes];
  replay=true;card.dispatchEvent(new MouseEvent('click',{bubbles:true}));replay=false;
  const P=read([...box.querySelectorAll('.vc')]);if(P.length){box.replaceChildren(...keep);product(P)}
 }
},true);

/* arc scrollbar under every card slider */
new MutationObserver(()=>document.querySelectorAll('.dsub[data-sl]:not([data-arc])').forEach(s=>{if(!s.vgGo)return;s.dataset.arc=1;const w=mk('<div></div>',s.parentElement);s.after(w);
 const set=arc(w,[...s.querySelectorAll('.dsl b')].map(b=>b.textContent),s.vgGo);s.addEventListener('vgpos',e=>set(e.detail))})).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['data-sl']});
})();

/* system bars take the main screen colour */
if(document.documentElement.classList.contains('vapp')){const paint=()=>document.querySelectorAll('meta[name=theme-color]').forEach(m=>{if(m.content!='#f4efd8')m.content='#f4efd8'});paint();new MutationObserver(paint).observe(document.head,{subtree:true,attributes:true,attributeFilter:['content']})}
