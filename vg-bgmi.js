/* BGMI section, sirf web app: cards vertical list mein, pale background aur shadows */
(()=>{
if(!document.documentElement.classList.contains('vapp'))return;
const css=document.createElement('style');
css.textContent=`
html.vapp #stage.open{background:#f4efd8!important;animation:none!important}
html.vapp #stage.open::before,html.vapp #stage.open::after{display:none!important}
html.vapp #stage.open>:not(#back):not(#vbg){display:none!important}
html.vapp #stage.open #back{left:30px;top:40px;background:#fff;color:#14151c;font-size:18px;padding:12px 22px;box-shadow:0 6px 16px #5a4a1a33}
#vbg{display:none}
html.vapp #stage.open #vbg{display:flex;flex-direction:column;gap:22px;position:absolute;left:0;right:0;top:110px;bottom:0;padding:10px 30px 210px;overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y;z-index:5}
#vbg h2{all:unset;font-weight:900;font-style:italic;font-size:40px;color:#14151c!important;opacity:1!important;filter:none!important}
#vbg button{position:relative;flex:none;height:190px;border:0;border-radius:28px;padding:0;overflow:hidden;cursor:pointer;background:#222 center/cover;color:#fff;text-align:left;box-shadow:0 16px 30px #5a4a1a4d,0 4px 10px #5a4a1a33}
#vbg button::before{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#000c,#0005 55%,#0000)}
#vbg img{position:absolute;right:18px;top:15px;width:160px;height:160px;object-fit:cover;border-radius:50%;border:4px solid #fff;box-shadow:0 8px 18px #0006}
#vbg b{position:absolute;left:26px;bottom:62px;font-size:28px;font-weight:900;font-style:italic}
#vbg span{position:absolute;left:26px;bottom:22px;background:#fff;color:#14151c;font-size:16px;font-weight:800;padding:7px 22px;border-radius:20px}
`;
css.textContent+=`
#vbg button{transition:scale .18s ease}#vbg button:active{scale:.96}
html.vapp #stage.open #vbg button{animation:vbgIn .6s cubic-bezier(.22,1,.36,1) backwards;animation-delay:calc(var(--i)*90ms)}
@keyframes vbgIn{from{opacity:0;transform:translateY(40px) scale(.94)}}
html.vapp #post .pk{background:#fff!important;border:1.5px solid #e1e3e9!important;box-shadow:0 8px 18px #5a4a1a1f;transition:scale .18s ease,border-color .2s}
html.vapp #post .pk:active{scale:.97}
html.vapp #post .pk.on{border-color:#d99a00!important;background:#fff8e1!important}
html.vapp #post .pk b{color:#0b0d17!important;font-size:16px}
html.vapp #post .pk small{color:#5d627a!important;font-size:13px}
@media(prefers-reduced-motion:reduce){#vbg button{animation:none!important}}
`;
document.head.append(css);
/* SUB ka order: Accounts, UC, Popularity, Room Cards, Wildcards */
const go=[()=>openPost(0),()=>openPage('uc'),()=>openPage('pop'),()=>openPage('rooms'),()=>openPage('wild')];
const L=document.createElement('div');L.id='vbg';
L.innerHTML='<h2>BGMI</h2>'+SUB.map((c,i)=>{const src=(c.art.match(/src="([^"]+)"/)||[])[1];
return `<button data-i="${i}" style="--i:${i};background-image:url(${c.bg})">${src?`<img alt="" src="${src}">`:''}<b>${c.name}</b><span>Open</span></button>`}).join('');
L.onclick=e=>{const b=e.target.closest('button');if(b)go[+b.dataset.i]()};
document.getElementById('stage').append(L);
})();
