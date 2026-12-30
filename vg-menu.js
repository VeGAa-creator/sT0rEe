/* web app: top-right menu (Store + Admin), smooth bottom bar, giveaway "Participated" button */
(()=>{
if(!document.documentElement.classList.contains('vapp'))return;
const vn=document.getElementById('vgx-vn'),vh=document.getElementById('vgx-vh');if(!vn||!vh)return;
const SPRING='cubic-bezier(.3,1.25,.4,1)';
const svg=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const ICON={Search:'M11 4.500a6.500 6.500 0 110 13 6.500 6.500 0 010-13zM16 16l4.500 4.500',Store:'M5 8h14l-1 12H6zM9 10V7a3 3 0 016 0v3',Admin:'M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6zM8.500 12l2.500 2.500 4.500-5',Lock:'M7 11V8a5 5 0 0110 0v3M5 11h14v10H5z'};
document.head.insertAdjacentHTML('beforeend',`<style>
/* bottom bar: equal slots, one pill that slides (only transform + opacity animate) */
html.vapp #vgx-vn [data-t=Store],html.vapp #vgx-vn [data-t=Admin]{display:none!important}
html.vapp #vgx-vn button{position:relative;z-index:1;flex:1 1 0;min-width:0;width:auto;height:56px;padding:0!important;border:0;border-radius:99px;background:none!important;color:#fff;transition:transform .25s ${SPRING},opacity .25s}
html.vapp #vgx-vn button:active{transform:scale(.9)}
html.vapp #vgx-vn button>svg,html.vapp #vgx-vn button>img{transition:transform .42s ${SPRING}}
html.vapp #vgx-vn button span{position:absolute;left:0;right:0;bottom:4px;max-width:none!important;margin:0!important;text-align:center;font:600 10px system-ui;opacity:0;transform:translateY(5px);transition:opacity .25s,transform .42s ${SPRING}}
html.vapp #vgx-vn button.on>svg,html.vapp #vgx-vn button.on>img{transform:translateY(-7px)}
html.vapp #vgx-vn button.on span{opacity:1;transform:none}
#vgx-vn .vgind{position:absolute;left:0;top:50%;width:60px;height:54px;margin-top:-27px;border-radius:99px;background:#2a2a2e;pointer-events:none;opacity:0;transition:transform .48s ${SPRING},opacity .2s;will-change:transform}
html.vapp body.vg-st:not(.vg-main) #vgx-vn .vgind{opacity:0!important}
/* menu under the wallet, top right */
#vghm{position:absolute;right:calc(14px + env(safe-area-inset-right,0px));top:calc(100% - 2px);display:flex;flex-direction:column;align-items:flex-end;gap:8px;z-index:30}
#vgx-vh #vghm button{height:46px;border:0;border-radius:99px;background:#101012;color:#fff;cursor:pointer;-webkit-tap-highlight-color:transparent}
#vgx-vh #vghm .tg{width:46px;padding:0;position:relative}
#vghm .tg i{position:absolute;left:13px;top:22px;width:20px;height:2px;border-radius:2px;background:#fff;transition:transform .36s ${SPRING},opacity .2s}
#vghm .tg i:nth-child(1){transform:translateY(-6px)}#vghm .tg i:nth-child(3){transform:translateY(6px)}
#vghm.open .tg i:nth-child(1){transform:rotate(45deg)}#vghm.open .tg i:nth-child(2){opacity:0}#vghm.open .tg i:nth-child(3){transform:rotate(-45deg)}
#vgx-vh #vghm .it{display:flex;align-items:center;gap:10px;min-width:132px;padding:0 16px 0 14px;font:700 14px system-ui;opacity:0;visibility:hidden;transform:translate3d(14px,-12px,0) scale(.8);transform-origin:100% 0;transition:transform .38s ${SPRING},opacity .22s,visibility 0s .38s}
#vgx-vh #vghm.open .it{opacity:1;visibility:visible;transform:none;transition:transform .38s ${SPRING},opacity .22s,visibility 0s}
#vghm.open .it[data-go=Admin]{transition-delay:.07s!important}
#vghm .it svg{width:21px;height:21px;flex:none;fill:none;stroke:#fff;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
#vghm .it em{margin-left:auto;display:none}#vghm .it.locked{color:#ffffff80}#vghm .it.locked>svg{stroke:#ffffff80}#vghm .it.locked em{display:flex}#vghm .it.locked em svg{width:16px;height:16px}
#vghm [hidden]{display:none!important}
body.ad #vghm{display:none}
/* giveaway: "Participated" looks like every other card button */
body.vg-joined .gwcol .gc::after{content:"Participated ✓"!important;background:#f4f4f4!important;color:#111!important;border-radius:18px!important;padding:16px!important;font:700 13px system-ui!important}
body.vg-joined .vb[data-a=px_join]{font-size:0!important;pointer-events:none}
body.vg-joined .vb[data-a=px_join]::after{content:"Participated ✓";font:700 13px system-ui}
/* subscription card on the main screen */
#vgx-va .c[data-sub] .bg{background-position:center!important}
#vgx-va .c[data-sub] .bg::before{background:linear-gradient(#000a,#0000 45%)!important}
#vgx-va .c[data-sub] .in{right:20px!important}
#vgx-va .c[data-sub] .in h3{color:#fff!important;text-shadow:0 2px 10px #000!important}
/* nothing moves behind a full screen layer */
body:has(#vgsub) #vgx-snow{display:none!important}
body:has(#vin:not(.morph)) #vgx-va,body:has(#vgsub) #vgx-va{animation-play-state:paused!important}
</style>`);

/* bottom bar */
const ind=document.createElement('i');ind.className='vgind';vn.prepend(ind);
const searchIcon=()=>{const b=vn.querySelector('.vgq');if(b&&!b.querySelector('svg'))b.innerHTML=svg(ICON.Search)+'<span>Search</span>'};
const slide=()=>{const b=vn.querySelector('button.on');if(!b||!b.offsetWidth){ind.style.opacity=0;return}
 ind.style.opacity=1;ind.style.transform=`translate3d(${b.offsetLeft+b.offsetWidth/2-30}px,0,0)`};
new ResizeObserver(slide).observe(vn);

/* menu */
const menu=document.createElement('div');menu.id='vghm';
menu.innerHTML=`<button class="tg" aria-label="Menu" aria-expanded="false"><i></i><i></i><i></i></button>`+['Store','Admin'].map(k=>`<button class="it" data-go="${k}">${svg(ICON[k])}<span>${k}</span><em>${svg(ICON.Lock)}</em></button>`).join('');
vh.append(menu);
const nav=k=>vn.querySelector(`[data-t=${k}]`),item=k=>menu.querySelector(`[data-go=${k}]`);
/* app.js decides who is admin; the menu only mirrors it */
const sync=()=>{const a=nav('Admin');item('Admin').hidden=!a||a.hidden;item('Store').classList.toggle('locked',nav('Store').classList.contains('locked'))};
const set=v=>{menu.classList.toggle('open',v);menu.querySelector('.tg').setAttribute('aria-expanded',v)};
menu.onclick=e=>{const b=e.target.closest('button');if(!b)return;e.stopPropagation();
 if(b.classList.contains('tg'))return set(!menu.classList.contains('open'));
 const k=b.dataset.go,t=nav(k);if(!t)return;
 if(k=='Store'&&t.classList.contains('locked')){b.animate([{translate:'-6px'},{translate:'6px'},{translate:'-4px'},{translate:'0'}],{duration:360});t.click();return}
 set(false);t.click()};
addEventListener('pointerdown',e=>{if(!menu.contains(e.target))set(false)},true);
new MutationObserver(()=>{searchIcon();sync();slide()}).observe(vn,{subtree:true,childList:true,attributes:true,attributeFilter:['class','hidden']});
searchIcon();sync();slide();
})();
