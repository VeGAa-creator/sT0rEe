/* STORE (web app). Design system:
   - 12-column grid, 18px gutters, every block aligned to it
   - one accent colour (Lukit Blue #710014); everything else is ink, paper or mist
   - type scale 12 / 14 / 16 / 20 / 28 / 40 (major third, 1.25 steps)
   - WebGL hero (falls back to CSS gradient), staggered reveal, scroll-linked motion, micro-interactions
   Data: Supabase store_items, store_banners, store_posts, store_settings. Empty table = sample content. */
(()=>{
const db=()=>window.vsb;
const E=v=>String(v??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const rub=n=>'₹'+Number(n||0).toLocaleString('en-IN');
const PAL={blue:'#710014',black:'#161616',mist:'#E7E3DA'};
const ACCENT='#710014';
const DEF_UI={btn:'m',btnColour:'blue',postPos:'after_banner',bannerOn:'yes',cols:'2'};
const col=k=>PAL[k]||PAL.mist;
const fgOf=k=>(k=='mist'||!PAL[k])?'#161616':'#fff';
const REDUCE=matchMedia('(prefers-reduced-motion:reduce)').matches;
const SAMPLE={items:[{id:-1,name:'Nova 5G phone',category:'Phones',price:18999,colour:'blue',description:'6.6 inch display, all-day battery.',details:[['RAM','8 GB'],['Storage','128 GB'],['Battery','5000 mAh']],post_text:'Sample item'},{id:-2,name:'AeroBook 14 laptop',category:'Laptops',price:52999,colour:'black',description:'Light 14 inch laptop for work and study.',details:[['RAM','16 GB'],['SSD','512 GB'],['Weight','1.4 kg']],post_text:'Sample item'},{id:-3,name:'Oversized hoodie',category:'Clothes',price:1499,colour:'mist',description:'Soft cotton blend, relaxed fit.',details:[['Sizes','S to XXL'],['Fabric','Cotton']],post_text:'Sample item'},{id:-4,name:'Pixel Lite phone',category:'Phones',price:12499,colour:'mist',description:'Clean software and a sharp camera.',details:[['RAM','6 GB'],['Storage','128 GB']],post_text:'Sample item'},{id:-5,name:'Studio 16 laptop',category:'Laptops',price:84999,colour:'blue',description:'Big screen and fast graphics.',details:[['RAM','32 GB'],['SSD','1 TB']],post_text:'Sample item'},{id:-6,name:'Everyday tee',category:'Clothes',price:599,colour:'black',description:'Plain crew neck t-shirt.',details:[['Sizes','S to XL'],['Fabric','Cotton']],post_text:'Sample item'}],
 banners:[{id:-1,title:'New phones are in',subtitle:'See the latest models',colour:'blue',item_id:-1},{id:-2,title:'Winter wear',subtitle:'Hoodies and more',colour:'black',item_id:-3}],
 posts:[{id:-1,title:'Laptops for students',body:'Light machines that last through classes.',colour:'mist',item_id:-2},{id:-2,title:'Fresh fits',body:'New clothing every season.',colour:'black',item_id:-3}]};
const ICO={
 home:'<svg viewBox="0 0 24 24"><path d="M4 10l8-6 8 6v9a1 1 0 01-1 1H5a1 1 0 01-1-1z"/></svg>',
 menu:'<svg viewBox="0 0 24 24"><path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/></svg>',
 fav:'<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.5-7-10a4 4 0 017-2.5A4 4 0 0119 10c0 5.5-7 10-7 10z"/></svg>',
 cart:'<svg viewBox="0 0 24 24"><path d="M4 5h2l2 10h10l2-7H7"/><circle cx="9" cy="19" r="1.4"/><circle cx="17" cy="19" r="1.4"/></svg>',
 profile:'<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-5 16-5 16 0"/></svg>'
};
const CSS=`
/* type scale: 12 / 14 / 16 / 20 / 28 / 40 */
.vgs{--ink:#161616;--ink2:#5b5853;--paper:#F2F1ED;--mist:#E7E3DA;--accent:#710014;--btn:#710014;
 --fs-xs:12px;--fs-sm:14px;--fs-md:16px;--fs-lg:20px;--fs-xl:28px;--fs-2xl:40px;--g:18px;
 position:fixed;inset:0;z-index:13;overflow:auto;background-color:var(--paper);background-image:radial-gradient(#16161621 1px,transparent 1.3px);background-size:18px 18px;color:var(--ink);font-family:'Red Hat Display',Inter,system-ui,sans-serif;overflow-x:hidden;font-size:var(--fs-md);line-height:1.45;padding:max(14px,env(safe-area-inset-top)) 0 110px;box-sizing:border-box;-webkit-tap-highlight-color:transparent;scroll-behavior:auto}
.vgs button{font:inherit;color:inherit;border:0;cursor:pointer;transition:transform .18s ease,background .25s ease,color .25s ease,box-shadow .25s ease}
.vgs button:active{transform:scale(.96)}
.vgs .sg-grid12,.vgs .sg-sec,.vgs .sg-hero,.vgs .sg-banners-wrap,.vgs .sg-pg,.vgs .sg-chips-wrap,.vgs .sg-q-wrap{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:12px;padding:0 var(--g)}
.vgs .sg-sec{align-items:baseline;margin:28px var(--g) 12px;padding:0}
.vgs .sg-sec h2{grid-column:span 9;margin:0;font-size:var(--fs-lg);line-height:1.2;font-weight:800;letter-spacing:-.01em}
.vgs .sg-sec button{grid-column:span 3;justify-self:end;font-size:var(--fs-sm);font-weight:700;color:var(--accent);background:none;padding:0}
.vgs .sg-h{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:12px;align-items:center;padding:4px var(--g) 14px;transition:padding .3s}
.vgs .sg-h b{grid-column:span 9;font-size:var(--fs-lg);font-weight:800;letter-spacing:-.01em}
.vgs .sg-h .sg-ib{grid-column:1/span 2;justify-self:start}
.vgs .sg-h.sm b{font-size:var(--fs-md)}
.vgs .sg-ib{width:42px;height:42px;border-radius:50%;background:#fff;display:grid;place-items:center;color:var(--ink);box-shadow:0 4px 14px #7100141a}
.vgs .sg-ib:hover{box-shadow:0 6px 18px #71001433}
.vgs .sg-ib svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2}
/* WebGL hero */
.vgs .sg-hero{position:relative;margin:0 var(--g) 8px;padding:0;min-height:260px;border-radius:28px;overflow:hidden;background:linear-gradient(160deg,#710014,#161616);color:#fff;display:block;align-items:end}
.vgs .sg-gl{position:absolute;inset:0;width:100%;height:100%;display:block}
.vgs .sg-hero-in{position:relative;z-index:1;padding:26px 22px 24px;transform:translateY(calc(var(--p,0) * -36px));opacity:calc(1 - var(--p,0) * .5);transition:transform .15s linear}
.vgs .sg-kick{font-size:var(--fs-xs);letter-spacing:.08em;text-transform:uppercase;opacity:.85;font-weight:700}
.vgs .sg-hero h1{margin:8px 0 8px;font-size:var(--fs-2xl);line-height:1.05;font-weight:900;letter-spacing:-.02em;max-width:12ch}
.vgs .sg-hero p{margin:0 0 18px;font-size:var(--fs-sm);opacity:.9;max-width:30ch}
/* buttons: size set in admin (s/m/l), always accent */
.vgs .sg-btn{border-radius:99px;font-weight:700;color:#fff;background:var(--btn);white-space:nowrap;display:inline-flex;align-items:center;justify-content:center;gap:8px}
.vgs .sg-btn:hover{box-shadow:0 8px 20px #71001440}
.vgs .sg-btn.s{padding:7px 12px;font-size:var(--fs-xs)}
.vgs .sg-btn.m{padding:13px 20px;font-size:var(--fs-sm)}
.vgs .sg-btn.l{padding:18px 28px;font-size:var(--fs-md)}
.vgs .sg-btn.block{display:flex;width:100%}
.vgs .sg-hero .sg-btn{background:#fff;color:var(--ink)}
/* banners (where search was) */
.vgs .sg-banners{grid-column:1/-1;display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;margin:0;padding:0 var(--g) 4px;scroll-padding-inline:var(--g);scrollbar-width:none}
.vgs .sg-banners::-webkit-scrollbar{display:none}
.vgs .sg-ban{position:relative;flex:0 0 84%;scroll-snap-align:start;min-height:168px;border-radius:24px;background:var(--c);color:#fff;overflow:hidden;display:flex;align-items:flex-end;padding:18px}
.vgs .sg-ban img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.vgs .sg-ban::after{content:"";position:absolute;inset:0;background:linear-gradient(transparent 35%,#0009)}
.vgs .sg-bt{position:relative;z-index:1;width:100%}
.vgs .sg-bt b{display:block;font-size:var(--fs-lg);line-height:1.2}
.vgs .sg-bt small{display:block;opacity:.9;font-size:var(--fs-sm);margin:4px 0 12px}
/* posts */
.vgs .sg-posts{grid-column:1/-1;display:flex;gap:12px;overflow-x:auto;margin:0;padding:0 var(--g) 4px;scroll-padding-inline:var(--g);scrollbar-width:none}
.vgs .sg-posts::-webkit-scrollbar{display:none}
.vgs .sg-pc{flex:0 0 76%;background:#fff;border-radius:22px;overflow:hidden;display:flex;flex-direction:column;transition:transform .3s ease,box-shadow .3s ease}
.vgs .sg-pc .pi{height:112px;background:var(--c);position:relative;overflow:hidden}
.vgs .sg-pc .pi img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.vgs .sg-pc .pb{padding:14px 16px 16px}
.vgs .sg-pc b{display:block;font-size:var(--fs-md)}
.vgs .sg-pc p{margin:4px 0 12px;font-size:var(--fs-sm);color:var(--ink2);line-height:1.4}
/* chips and search */
.vgs .sg-chips{grid-column:1/-1;display:flex;gap:8px;overflow-x:auto;margin:0;padding:0 var(--g) 4px;scroll-padding-inline:var(--g);scrollbar-width:none}
.vgs .sg-chips::-webkit-scrollbar{display:none}
.vgs .sg-chips button{flex:none;padding:9px 16px;border-radius:99px;background:#fff;font-size:var(--fs-sm);font-weight:600}
.vgs .sg-chips button.on{background:var(--ink);color:#fff}
.vgs .sg-chips button:hover{box-shadow:0 4px 12px #1616161a}
.vgs .sg-q{grid-column:1/-1;display:block;width:100%;box-sizing:border-box;border:0;border-radius:99px;padding:14px 18px;margin:0 0 14px;background:#fff;font:inherit;font-size:var(--fs-sm);outline:none;color:var(--ink)}
.vgs .sg-q:focus{box-shadow:0 0 0 2px var(--accent)}
/* product grid: 12 columns, cards span 6 (2 per row) or 4 (3 per row) */
.vgs .sg-grid{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:12px;padding:0 var(--g);margin:0}
.vgs .sg-card{grid-column:span 6;background:#fff;border-radius:22px;padding:8px 8px 14px;cursor:pointer;display:flex;flex-direction:column;transition:transform .3s ease,box-shadow .3s ease}
.vgs .sg-card.c3{grid-column:span 4}
@media (hover:hover){.vgs .sg-card:hover{transform:translateY(-4px);box-shadow:0 14px 28px #16161614}}
.vgs .sg-img{position:relative;height:124px;border-radius:16px;background:var(--c);display:grid;place-items:center;overflow:hidden;color:#fff;font-size:var(--fs-xl);font-weight:800}
.vgs .sg-img img,.vgs .sg-pimg img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.vgs .sg-fav{position:absolute;top:8px;right:8px;width:32px;height:32px;border-radius:50%;background:#fff;color:var(--ink2);display:grid;place-items:center;padding:0}
.vgs .sg-fav svg{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:2}
.vgs .sg-fav.on{color:var(--accent)}.vgs .sg-fav.on svg{fill:var(--accent)}
.vgs .sg-fav.pop{animation:pop .4s cubic-bezier(.3,1.6,.5,1)}
@keyframes pop{0%{transform:scale(.6)}100%{transform:scale(1)}}
.vgs .sg-card b{margin:10px 6px 2px;font-size:var(--fs-sm);line-height:1.25;font-weight:700;min-height:2.5em;display:block}
.vgs .sg-img span{color:var(--fg,#fff)}
.vgs .sg-card small{margin:0 6px;color:var(--ink2);font-size:var(--fs-xs)}
.vgs .sg-row{display:flex;align-items:center;justify-content:space-between;margin:auto 6px 0;padding-top:10px}
.vgs .sg-row strong{font-size:var(--fs-md);color:var(--accent);font-weight:800}
.vgs .sg-add{width:36px;height:36px;border-radius:12px;background:var(--accent);color:#fff;font-size:var(--fs-lg);font-weight:700;display:grid;place-items:center}
.vgs .sg-add:hover{box-shadow:0 6px 14px #71001455}
.vgs .sg-empty{grid-column:1/-1;text-align:center;color:var(--ink2);padding:30px 0;margin:0}
/* item post template */
.vgs .sg-spost{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));column-gap:12px}
.vgs .sg-pimg{grid-column:1/-1;position:relative;height:300px;background:var(--c);display:grid;place-items:center;overflow:hidden;color:#fff;font-size:var(--fs-2xl);font-weight:900;border-radius:0 0 28px 28px}
.vgs .sg-pb{grid-column:1/-1;padding:22px var(--g) 0}
.vgs .sg-pb small{color:var(--accent);font-weight:700;font-size:var(--fs-xs);text-transform:uppercase;letter-spacing:.08em}
.vgs .sg-pb h2{margin:6px 0 4px;font-size:var(--fs-xl);line-height:1.15;font-weight:800;letter-spacing:-.015em}
.vgs .sg-price{font-size:var(--fs-lg);font-weight:800;color:var(--accent)}
.vgs .sg-desc{color:var(--ink2);font-size:var(--fs-sm);line-height:1.55;margin:10px 0}
.vgs .sg-tag{display:inline-block;background:var(--ink);color:#fff;border-radius:99px;padding:6px 14px;font-size:var(--fs-xs);font-weight:700;margin:4px 0 14px}
.vgs .sg-det{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:0 0 20px}
.vgs .sg-det div{background:#fff;border-radius:16px;padding:12px 8px;text-align:center}
.vgs .sg-det dt{font-size:var(--fs-xs);color:var(--ink2)}
.vgs .sg-det dd{margin:4px 0 0;font-weight:700;font-size:var(--fs-sm)}
.vgs .sg-qtyrow{grid-column:1/-1;display:flex;gap:10px;align-items:center;margin-top:8px}
.vgs .sg-qty{display:flex;align-items:center;gap:6px;background:#fff;border-radius:99px;padding:4px}
.vgs .sg-qty button{width:38px;height:38px;border-radius:50%;background:var(--paper);font-size:var(--fs-lg);font-weight:700}
.vgs .sg-qty b{min-width:22px;text-align:center}
/* cart */
.vgs .sg-line{display:grid;grid-template-columns:auto 1fr auto;gap:12px;align-items:center;background:#fff;border-radius:20px;padding:10px;margin:0 var(--g) 10px}
.vgs .sg-line b{display:block;font-size:var(--fs-sm)}
.vgs .sg-line small{color:var(--ink2);font-size:var(--fs-xs)}
.vgs .sg-th{width:56px;height:56px;border-radius:14px;background:var(--c);display:grid;place-items:center;color:#fff;font-weight:800;position:relative;overflow:hidden}
.vgs .sg-th img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.vgs .sg-total{display:flex;justify-content:space-between;align-items:center;padding:14px var(--g) 18px;font-size:var(--fs-md)}
.vgs .sg-total b{font-size:var(--fs-lg);color:var(--accent);font-weight:800}
.vgs .sg-cartbtn{margin:0 var(--g)}
.vgs .sg-badge{position:absolute;top:-6px;right:-4px;min-width:18px;height:18px;border-radius:99px;background:var(--accent);color:#fff;font-style:normal;font-size:var(--fs-xs);font-weight:800;display:grid;place-items:center;padding:0 5px}
.vgs .sg-badge.bump{animation:bump .45s cubic-bezier(.3,1.6,.5,1)}
@keyframes bump{0%{transform:scale(.5)}100%{transform:scale(1)}}
.vgs .sg-blank{text-align:center;padding:56px var(--g) 0}
.vgs .sg-blank h2{margin:18px 0 6px;font-size:var(--fs-lg)}
.vgs .sg-blank p{color:var(--ink2);margin:0 0 24px;font-size:var(--fs-sm)}
.vgs .sg-bask{width:120px;height:120px;margin:0 auto;border-radius:50%;background:#fff;display:grid;place-items:center}
.vgs .sg-bask svg{width:56px;height:56px;fill:none;stroke:var(--accent);stroke-width:2.4;stroke-linejoin:round;stroke-linecap:round}
/* menu tiles and rewards */
.vgs .sg-coin{grid-column:1/-1;margin:0 var(--g);background:var(--ink);color:#fff;border-radius:26px;padding:24px}
.vgs .sg-coin small{opacity:.7;font-size:var(--fs-sm)}.vgs .sg-coin b{display:block;font-size:var(--fs-2xl);margin-top:6px;font-weight:900}
.vgs .sg-list{grid-column:1/-1;margin:0 var(--g);background:#fff;border-radius:22px;overflow:hidden}
.vgs .sg-list label,.vgs .sg-list .row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:15px 16px;border-bottom:1px solid var(--paper);font-size:var(--fs-sm)}
.vgs .sg-list .row[data-a]{cursor:pointer}
.vgs .sg-list label:last-child,.vgs .sg-list .row:last-child{border-bottom:0}
.vgs .sg-list input{border:0;outline:none;text-align:right;font:inherit;font-size:var(--fs-sm);color:var(--ink);width:60%;background:transparent}
.vgs .sg-tg{width:46px;height:28px;border-radius:99px;background:#c9d1de;position:relative;flex:none;padding:0}
.vgs .sg-tg::after{content:"";position:absolute;top:3px;left:3px;width:22px;height:22px;border-radius:50%;background:#fff;transition:transform .28s cubic-bezier(.3,1.4,.5,1)}
.vgs .sg-tg.on{background:var(--accent)}.vgs .sg-tg.on::after{transform:translateX(18px)}
/* splash */
.vgs .sg-splash{position:fixed;inset:0;background:var(--accent);color:#fff;display:grid;place-items:center;text-align:center;z-index:13}
.vgs .sg-splash b{font-size:var(--fs-2xl);font-weight:900;letter-spacing:-.02em;display:block;animation:rise .8s cubic-bezier(.2,.8,.2,1) both}
.vgs .sg-splash small{display:block;font-size:var(--fs-sm);opacity:.85;margin-top:6px;animation:rise .8s .12s cubic-bezier(.2,.8,.2,1) both}
/* staggered reveal: children appear one after another */
.vgs .rv{opacity:0;transform:translateY(22px);transition:opacity .6s ease,transform .6s cubic-bezier(.2,.8,.2,1);transition-delay:calc(var(--i,0) * 70ms)}
.vgs .rv.vin{opacity:1;transform:none}
@keyframes rise{from{opacity:0;transform:translateY(18px)}}
/* tabs */
.vgs .sg-tabs{position:fixed;left:0;right:0;bottom:calc(env(safe-area-inset-bottom) + 12px);margin:0 auto;width:calc(100% - 36px);max-width:440px;height:72px;box-sizing:border-box;z-index:14;display:grid;grid-template-columns:1fr 1fr 64px 1fr 1fr;align-items:center;background:var(--ink);border-radius:99px;padding:8px}
.vgs .sg-tabs button{position:relative;display:flex;flex-direction:column;align-items:center;gap:2px;color:#9ca3af;font-size:var(--fs-xs);padding:8px 10px;border-radius:99px;background:none}
.vgs .sg-tabs button.on{background:var(--accent);color:#fff}
.vgs .sg-tabs svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linejoin:round;stroke-linecap:round}
@media (prefers-reduced-motion:reduce){.vgs *,.vgs *::before,.vgs *::after{animation:none!important;transition:none!important}.vgs .rv{opacity:1;transform:none}}

/* ---- screens 2: header, segmented mode, offer, tiles, rewards, settings rows ---- */
.vgs .sg-top{display:grid;grid-template-columns:auto 1fr auto auto;gap:10px;align-items:center;padding:4px var(--g) 14px}
.vgs .sg-top small{display:block;color:var(--ink2);font-size:var(--fs-xs)}
.vgs .sg-top b{display:block;font-size:var(--fs-md);font-weight:800}
.vgs .sg-av{width:42px;height:42px;border-radius:50%;background:var(--ink);color:#fff;font-weight:800;display:grid;place-items:center}
.vgs .sg-coins{background:#fff;border-radius:99px;padding:9px 13px;font-weight:800;font-size:var(--fs-xs);color:var(--accent)}
.vgs .sg-seg{display:grid;grid-template-columns:1fr 1fr;background:#fff;border-radius:99px;padding:4px;margin:0 var(--g) 16px}
.vgs .sg-seg button{padding:10px;border-radius:99px;font-weight:700;font-size:var(--fs-sm);background:none}
.vgs .sg-seg button.on{background:var(--ink);color:#fff}
.vgs .sg-offer{margin:0 var(--g) 16px;background:#fff;border-radius:22px;padding:18px;display:grid;grid-template-columns:1fr auto;align-items:center;gap:12px}
.vgs .sg-offer small{display:block;color:var(--accent);font-size:var(--fs-xs);font-weight:700;text-transform:uppercase;letter-spacing:.06em}
.vgs .sg-offer b{font-size:var(--fs-md);line-height:1.3}
.vgs .sg-tiles2{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:0 var(--g) 16px}
.vgs .sg-tile2{background:#fff;border-radius:20px;padding:16px;text-align:left;font-weight:700;font-size:var(--fs-sm);min-height:92px;display:flex;flex-direction:column;justify-content:space-between}
.vgs .sg-tile2 small{display:block;color:var(--ink2);font-weight:500;font-size:var(--fs-xs);margin-top:4px}
.vgs .sg-ctile{height:118px;border-radius:22px;background:var(--c);color:var(--fg,#fff);text-align:left;padding:16px;font-weight:800;font-size:var(--fs-md);display:flex;flex-direction:column;justify-content:space-between}
.vgs .sg-ctile small{font-size:var(--fs-xs);font-weight:600;opacity:.85}
.vgs .sg-ctiles{display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:0 var(--g);margin:0 0 14px}
.vgs .sg-cut{display:flex;align-items:center;justify-content:space-between;margin:0 var(--g) 12px;background:#fff;border-radius:20px;padding:14px 16px;font-size:var(--fs-sm)}
.vgs .sg-code{margin:0 var(--g);background:#fff;border-radius:26px;padding:24px;text-align:center}
.vgs .sg-code small{color:var(--ink2);font-size:var(--fs-sm)}
.vgs .sg-code b{display:block;font-size:var(--fs-lg);letter-spacing:.14em;margin:12px 0 4px;font-weight:800}
.vgs .sg-bars{height:86px;margin:14px auto 0;max-width:260px;background:repeating-linear-gradient(90deg,var(--ink) 0 3px,#fff 3px 5px,var(--ink) 5px 6px,#fff 6px 10px,var(--ink) 10px 14px,#fff 14px 16px)}
.vgs .sg-para{margin:0 var(--g) 12px;background:#fff;border-radius:20px;padding:16px;font-size:var(--fs-sm);color:var(--ink2);line-height:1.55}
.vgs .sg-para b{display:block;color:var(--ink);font-size:var(--fs-md);margin-bottom:6px}
.vgs .sg-danger{color:#B42318}
.vgs .sg-pill{font-size:var(--fs-xs);font-weight:700;padding:4px 10px;border-radius:99px;background:var(--paper);color:var(--ink2)}
.vgs .sg-pill.ok{background:var(--accent);color:#fff}
.vgs .sg-list .row[data-a]:active{background:var(--paper)}
.vgs .sg-step{display:flex;justify-content:space-between;align-items:center;gap:12px;background:#fff;border-radius:20px;padding:14px 16px;margin:0 var(--g) 10px;font-size:var(--fs-sm)}

/* store: no snowfall, ever */
body.vg-st #vgx-snow{display:none!important}
/* two hamburgers: black = main app slider, accent = store slider */
.vgs .sg-tabs{top:auto;right:auto;left:max(18px,calc(50% - 220px));width:min(calc(100% - 36px),440px);height:68px;margin:0;gap:0;padding:0 8px;display:flex;justify-content:space-between;background:var(--accent);bottom:calc(env(safe-area-inset-bottom) + 14px);transition:left .55s cubic-bezier(.2,.8,.2,1),width .55s cubic-bezier(.2,.8,.2,1),height .55s cubic-bezier(.2,.8,.2,1),opacity .25s}
.vgs .sg-tabs button{color:#ffffffb3}.vgs .sg-tabs button.on{background:var(--ink);color:#fff}.vgs .sg-tabs button::after{display:none}
.vgs .sg-mid{flex:none;width:48px;height:48px;border-radius:50%;position:relative;cursor:pointer}
.vgs .sg-mid::before{content:"";position:absolute;left:50%;top:50%;width:22px;height:2px;margin:-1px 0 0 -11px;border-radius:2px;background:#fff;box-shadow:0 -7px 0 #fff,0 7px 0 #fff}
.vgs .sg-tabs:not(.open){width:56px;height:56px;left:calc(50% + 6px);padding:0;justify-content:center;overflow:hidden}
html:not(.vapp) .vgs .sg-tabs:not(.open){left:calc(50% - 28px)}
.vgs .sg-tabs:not(.open)>button{width:0;min-width:0;padding:0;opacity:0;overflow:hidden;pointer-events:none}
body.vg-main .vgs .sg-tabs{opacity:0;pointer-events:none}
body.vg-st #vgx-vh{display:none!important}
html.vapp #vgx-vn{transition:left .55s cubic-bezier(.2,.8,.2,1),width .55s cubic-bezier(.2,.8,.2,1),height .55s cubic-bezier(.2,.8,.2,1),opacity .25s,background .55s}
html.vapp body.vg-st:not(.vg-main) #vgx-vn{left:calc(50% - 62px)!important;right:auto!important;width:56px!important;height:56px!important;min-width:0!important;padding:0!important;margin:0!important;bottom:calc(env(safe-area-inset-bottom) + 14px)!important;overflow:hidden!important;cursor:pointer}
html.vapp body.vg-st.vg-main #vgx-vn{left:max(12px,calc(50% - 220px))!important;right:auto!important;width:min(calc(100% - 24px),440px)!important;margin:0!important;bottom:calc(env(safe-area-inset-bottom) + 14px)!important}
html.vapp body.vg-st.vg-sn #vgx-vn{opacity:0!important;pointer-events:none!important}
html.vapp body.vg-st:not(.vg-main) #vgx-vn button{opacity:0!important;pointer-events:none!important}
html.vapp body.vg-st:not(.vg-main) #vgx-vn::before{content:"";position:absolute;left:50%;top:50%;width:22px;height:2px;margin:-1px 0 0 -11px;border-radius:2px;background:#fff;box-shadow:0 -7px 0 #fff,0 7px 0 #fff}
/* ---- layout fixes: nothing shifts, nothing scrolls sideways ---- */
.vgs,.vgs *{box-sizing:border-box}
.vgs main{width:100%;min-width:0;overflow-x:clip}
/* ---- logo header ---- */
.vgs .sg-logo-h{padding:16px var(--g) 12px;display:flex;align-items:center}
.vgs .sg-logo{font:900 30px/1 'Red Hat Display',system-ui,sans-serif;letter-spacing:.02em;color:var(--ink)}
.vgs .sg-logo i{font-style:normal;color:var(--accent)}
/* ---- search panel: hard zenz shadow ---- */
.vgs .sg-search{padding:0 var(--g);margin:0 0 18px}
.vgs .sg-sbox{position:relative;background:#fff;border:1.5px solid var(--ink);border-radius:16px;box-shadow:4px 4px 0 var(--ink);margin-bottom:12px}
.vgs .sg-sbox svg{position:absolute;left:14px;top:50%;margin-top:-10px;width:20px;height:20px;fill:none;stroke:var(--ink);stroke-width:2;pointer-events:none}
.vgs .sg-sbox .sg-q{margin:0;width:100%;padding:14px 14px 14px 44px;background:transparent;box-shadow:none;border-radius:16px;font-size:var(--fs-sm)}
/* ---- hero: crimson/obsidian/pearl with doodle labels ---- */
.vgs .sg-hero{background:linear-gradient(160deg,var(--accent),var(--ink));border:1.5px solid var(--ink);box-shadow:6px 6px 0 var(--ink)}
.vgs .sg-hero .sg-btn{background:linear-gradient(180deg,#F2F1ED,#E2DED4);color:var(--ink);border:1.5px solid var(--ink);box-shadow:0 8px 18px #0006,inset 0 -3px 0 #0002}
.vgs .sg-doodle{position:absolute;font-family:'Caveat','Comic Sans MS',cursive;font-size:22px;line-height:1;color:var(--paper);pointer-events:none;z-index:2;white-space:nowrap}
.vgs .sg-doodle.d1{top:16px;right:18px;transform:rotate(-8deg)}
.vgs .sg-doodle.d2{bottom:26px;right:26px;transform:rotate(-6deg)}
.vgs .sg-search .sg-chips{padding:0 0 4px;margin:0}
.vgs .sg-doodle::after{content:"";display:block;width:46px;height:14px;margin:2px 0 0 10px;border-bottom:2px solid currentColor;border-radius:0 0 40px 40px;opacity:.9}
/* ---- zenz sticker cards: tilt, hard shadow, border ---- */
.vgs .sg-card{border:1.5px solid var(--ink);box-shadow:4px 4px 0 var(--ink);border-radius:20px}
.vgs .sg-card:nth-child(odd){rotate:-1deg}
.vgs .sg-card:nth-child(even){rotate:1deg}
@media (hover:hover){.vgs .sg-card:hover{rotate:0deg;box-shadow:6px 6px 0 var(--ink)}}
.vgs .sg-card .sg-img{border:1.5px solid var(--ink);border-radius:14px}
.vgs .sg-add{border:1.5px solid var(--ink);box-shadow:2px 2px 0 var(--ink)}
.vgs .sg-btn{border:1.5px solid var(--ink)}
.vgs .sg-btn:active{box-shadow:none;transform:translate(2px,2px) scale(.98)}
.vgs .sg-btn:not(.s){box-shadow:3px 3px 0 var(--ink)}
.vgs .sg-ban,.vgs .sg-pc{border:1.5px solid var(--ink);box-shadow:4px 4px 0 var(--ink)}
.vgs .sg-tabs{border:1.5px solid var(--ink);box-shadow:4px 4px 0 var(--ink)}
.vgs .sg-sec h2::after{content:"";display:inline-block;width:44px;height:8px;margin-left:8px;vertical-align:middle;background:var(--accent);border-radius:2px;transform:rotate(-3deg)}

.vgs h2{display:block}
.vgs .sg-grid>.sg-card:first-child:not(.c3){grid-column:1/-1;border-color:var(--accent);box-shadow:5px 5px 0 var(--accent);rotate:0deg}
.vgs .sg-grid>.sg-card:first-child:not(.c3) .sg-img{height:190px}
.vgs .sg-grid{align-items:start;grid-auto-rows:max-content;height:auto}.vgs .sg-card{height:auto;min-height:0}
.vgs .sg-ban,.vgs .sg-pc{position:relative}
.vgs .sg-ed{position:absolute;top:8px;left:8px;z-index:3;width:34px;height:34px;border-radius:50%;background:var(--ink);color:#fff;font-weight:800;border:2px solid #fff}
.vg-sheet{position:fixed;inset:0;z-index:30;background:#0008;display:flex;align-items:flex-end;justify-content:center;animation:vgfade .25s both}
.vg-sheet>div{width:min(100%,480px);max-height:90%;overflow:auto;background:#F2F1ED;color:#161616;border-radius:24px 24px 0 0;padding:18px;animation:vgup .4s cubic-bezier(.2,.8,.2,1) both;font:14px 'Red Hat Display',system-ui,sans-serif}
.vg-sheet label{display:block;font-weight:700;margin:0 0 10px}
.vg-sheet :is(input,textarea,select){display:block;width:100%;box-sizing:border-box;margin-top:4px;padding:11px;border:1.5px solid #161616;border-radius:12px;background:#fff;font:inherit}
.vg-sheet button{width:100%;padding:13px;margin-top:8px;border-radius:99px;background:#fff;border:1.5px solid #161616;font:700 14px system-ui}
.vg-sheet button[value=save]{background:#710014;color:#fff}
.vg-sheet form{all:unset;display:block}
@keyframes vgfade{from{opacity:0}}@keyframes vgup{from{transform:translateY(100%)}}
`;
const norm=(x,i=0)=>({...x,colour:x.colour||['blue','black','mist'][i%3],details:Array.isArray(x.details)?x.details:[],images:Array.isArray(x.images)?x.images:[]});
const S={view:'home',cat:'All',q:'',items:[],banners:[],posts:[],ui:{...DEF_UI},cart:{},fav:new Set(),cur:null,curPost:null,qty:1,demo:true,root:null,splashed:false,
 profile:{name:'',phone:'',email:'',dob:'',notify:true},mode:'delivery',role:'',cutlery:1,coins:0,orders:null,pop:null,bump:false,gl:null,io:null,scrollP:0,scrolled:false};
const item=id=>S.items.find(x=>x.id==id);
const cats=()=>['All',...new Set(S.items.map(x=>x.category).filter(Boolean))];
const filtered=()=>S.items.filter(i=>(S.cat=='All'||i.category==S.cat)&&(!S.q||i.name.toLowerCase().includes(S.q)));
const cartLines=()=>Object.entries(S.cart).map(([id,q])=>({i:item(id),q})).filter(l=>l.i&&l.q>0);
const count=()=>cartLines().reduce((a,l)=>a+l.q,0);
const total=()=>cartLines().reduce((a,l)=>a+l.q*l.i.price,0);
const add=(id,n)=>{S.cart[id]=(S.cart[id]||0)+n;if(S.cart[id]<=0)delete S.cart[id]};
const bs=()=>'sg-btn '+(['s','m','l'].includes(S.ui.btn)?S.ui.btn:'m');
const url=p=>!p?'':/^https?:/.test(p)?p:(db()?db().storage.from('post-images').getPublicUrl(p).data.publicUrl:'');
const media=(path,colour,label,cls)=>`<div class="${cls}" style="--c:${col(colour)};--fg:${fgOf(colour)}">${path?`<img src="${E(url(path))}" alt="">`:`<span>${E((label||'?')[0])}</span>`}</div>`;
const imgOf=i=>(i.images&&i.images[0])||'';
const span=()=>+S.ui.cols===3?' c3':'';
let rvIdx=0;
const ed=(t,id)=>S.role=='admin'?`<button class="sg-ed" data-a="edit" data-t="${t}" data-id="${E(id)}" aria-label="Edit">$</button>`:'';
const initial=()=>(S.profile.name||'V').trim()[0].toUpperCase();
function card(i){const f=S.fav.has(String(i.id));const pop=S.pop==String(i.id)?' pop':'';
 return `<article class="sg-card${span()} rv" style="--i:${Math.min(rvIdx++,8)}" data-open="${E(i.id)}"><div class="sg-img" style="--c:${col(i.colour)};--fg:${fgOf(i.colour)}">${imgOf(i)?`<img src="${E(url(imgOf(i)))}" alt="">`:`<span>${E((i.name||'?')[0])}</span>`}${ed('store_items',i.id)}<button class="sg-fav${f?' on':''}${pop}" data-a="fav" data-id="${E(i.id)}" aria-label="Favourite">${ICO.fav}</button></div><b>${E(i.name)}</b><small>${E(i.category)}</small><div class="sg-row"><strong>${rub(i.price)}</strong><button class="sg-add" data-a="add" data-id="${E(i.id)}" aria-label="Add to cart">+</button></div></article>`}
function grid(list){rvIdx=0;return `<div class="sg-grid">${list.map(card).join('')||'<p class="sg-empty">No items here yet.</p>'}</div>`}
function topBar(){return `<div class="sg-top"><button class="sg-av" data-a="profile" aria-label="Account">${initial()}</button><div><small>Hello${S.profile.name?'':''}</small><b>${E(S.profile.name||'Welcome')}</b></div><button class="sg-coins" data-a="rewards">${S.coins} coins</button><button class="sg-ib" data-a="profile" aria-label="Settings"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/></svg></button></div>`}
function modeSeg(){return `<div class="sg-seg" role="tablist"><button class="${S.mode=='delivery'?'on':''}" data-a="mode" data-v="delivery">Delivery</button><button class="${S.mode=='restaurant'?'on':''}" data-a="mode" data-v="restaurant">Store pickup</button></div>`}
function heroBlock(){return `<section class="sg-hero" data-gl><canvas class="sg-gl" aria-hidden="true"></canvas><div class="sg-hero-in"><div class="sg-kick">VEGA Store</div><h1>Phones, laptops and clothes</h1><p>Pay from your wallet or UPI in seconds. All in one store.</p><button class="sg-btn m" data-a="menu">Order now</button></div><span class="sg-doodle d1">tap tap tap</span><span class="sg-doodle d2">press</span></section>`}
function bannerBlock(){if(S.ui.bannerOn!='yes'||!S.banners.length)return '';
 return `<div class="sg-banners">${S.banners.map(b=>`<article class="sg-ban" style="--c:${col(b.colour)}">${ed('store_banners',b.id)}${b.image?`<img src="${E(url(b.image))}" alt="">`:''}<div class="sg-bt"><b>${E(b.title)}</b><small>${E(b.subtitle||'')}</small><button class="${bs()}" data-a="bopen" data-id="${E(b.item_id||'')}">${b.item_id?'Order now':'See menu'}</button></div></article>`).join('')}</div>`}
function postsBlock(){if(!S.posts.length)return '';
 return `<div class="sg-posts">${S.posts.map(p=>`<article class="sg-pc">${ed('store_posts',p.id)}<div class="pi" style="--c:${col(p.colour)}">${p.image?`<img src="${E(url(p.image))}" alt="">`:''}</div><div class="pb"><b>${E(p.title)}</b><p>${E(p.body||'')}</p><button class="${bs()}" data-a="pread" data-id="${E(p.id)}">${p.item_id?'View item':'Read more'}</button></div></article>`).join('')}</div>`}
function sec(t,btn){return `<div class="sg-sec"><h2>${t}</h2>${btn?'<button data-a="menu">See all</button>':''}</div>`}
function offer(){const f=S.items[0];return `<div class="sg-offer"><div><small>Personal offer</small><b>${f?E(f.name)+' just for you':'Welcome offer for you'}</b></div><button class="${bs()}" data-a="${f?'openitem':'menu'}" data-id="${f?E(f.id):''}">Order</button></div>`}
function tiles2(){return `<div class="sg-tiles2"><button class="sg-tile2" data-a="go" data-v="referral">Referral programme<small>Invite friends, earn coins</small></button><button class="sg-tile2" data-a="go" data-v="orders">Order history<small>Track and repeat orders</small></button></div>`}
function catsBlock(){return `${sec('Categories',1)}<div class="sg-chips">${cats().map(c=>`<button data-cat="${E(c)}" class="${c==S.cat?'on':''}">${E(c)}</button>`).join('')}</div>`}
function catTiles(){const list=cats().filter(c=>c!='All');const tone=['blue','black','mist'];
 return `<div class="sg-ctiles">${list.map((c,k)=>{const n=S.items.filter(x=>x.category==c).length;const cc=tone[k%3];return `<button class="sg-ctile" style="--c:${col(cc)};--fg:${fgOf(cc)}" data-cat="${E(c)}"><span>${E(c)}</span><small>${n} item${n==1?'':'s'}</small></button>`}).join('')}</div>`}
function popular(){return `${sec(S.q||S.cat!='All'?'Results':'Popular now',0)}<div id="sgm">${grid(homeList())}</div>`}
function homeList(){return (S.q||S.cat!='All')?filtered():S.items.slice(0,4)}
function searchPanel(){return `<section class="sg-search"><div class="sg-sbox"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/></svg><input class="sg-q" data-q placeholder="Search phones, laptops, clothes" value="${E(S.q)}" aria-label="Search"></div><div class="sg-chips">${cats().map(c=>`<button data-cat="${E(c)}" class="${c==S.cat?'on':''}">${E(c)}</button>`).join('')}</div></section>`}
function home(){rvIdx=0;
 const seq={top:['posts','banner','cats','grid'],after_banner:['banner','posts','cats','grid'],bottom:['banner','cats','grid','posts']}[S.ui.postPos]||['banner','posts','cats','grid'];
 const B={banner:()=>bannerBlock()?`${sec('Offers',0)}${bannerBlock()}`:'',posts:()=>postsBlock()?`${sec('From the store',0)}${postsBlock()}`:'',cats:catsBlock,grid:popular};
 return heroBlock()+searchPanel()+modeSeg()+offer()+tiles2()+seq.map(k=>B[k]()).join('')}
function menu(){return `<div style="padding:0 var(--g)"><input class="sg-q" data-q placeholder="Search the store" value="${E(S.q)}" aria-label="Search" style="margin:0 0 14px;width:100%;box-sizing:border-box"></div>
${catTiles()}<div class="sg-chips-wrap" style="display:block;padding:0"><div class="sg-chips">${cats().map(c=>`<button data-cat="${E(c)}" class="${c==S.cat?'on':''}">${E(c)}</button>`).join('')}</div></div>
<div id="sgm">${grid(filtered())}</div>`}
function itemView(i){const q=S.qty;
 return `<section class="sg-spost">${ed('store_items',i.id)}${media(imgOf(i),i.colour,i.name,'sg-pimg')}<div class="sg-pb"><small>${E(i.category)}</small><h2>${E(i.name)}</h2><div class="sg-price">${rub(i.price)}</div>
${i.description?`<p class="sg-desc">${E(i.description)}</p>`:''}
${i.post_text?`<span class="sg-tag">${E(i.post_text)}</span>`:''}
${i.details.length?`<dl class="sg-det">${i.details.map(([k,v])=>`<div><dt>${E(k)}</dt><dd>${E(v)}</dd></div>`).join('')}</dl>`:''}</div>
<div class="sg-qtyrow" style="padding:0 var(--g)"><div class="sg-qty"><button data-a="minus" aria-label="Less">−</button><b>${q} pc</b><button data-a="plus" aria-label="More">+</button></div><button class="${bs()} block" style="flex:1" data-a="addp" data-id="${E(i.id)}">Add to cart · ${rub(i.price*q)}</button></div></section>`}
function storePost(p){const i=item(p.item_id);
 return `<section class="sg-spost">${media(p.image,p.colour,p.title,'sg-pimg')}<div class="sg-pb"><small>From the store</small><h2>${E(p.title)}</h2><p class="sg-desc">${E(p.body||'')}</p>${i?`<button class="${bs()} block" data-a="openitem" data-id="${E(i.id)}">View ${E(i.name)}</button>`:''}</div></section>`}
function favs(){const L=S.items.filter(i=>S.fav.has(String(i.id)));return L.length?grid(L):`<div class="sg-blank"><div class="sg-bask"><svg viewBox="0 0 24 24"><path d="M12 20s-7-4.5-7-10a4 4 0 017-2.5A4 4 0 0119 10c0 5.5-7 10-7 10z"/></svg></div><h2>No favourites yet</h2><p>Tap the heart on any item to save it here.</p><button class="${bs()}" data-a="menu">Browse menu</button></div>`}
function cart(){const L=cartLines();
 if(!L.length)return `<section class="sg-blank"><div class="sg-bask" aria-hidden="true"><svg viewBox="0 0 64 64"><path d="M10 26h44l-5 26H15z"/><path d="M22 26l10-16 10 16"/></svg></div><h2>Your cart is empty</h2><p>Add something from the menu.</p><button class="${bs()}" data-a="menu">Go to menu</button></section>`;
 return `<section>${modeSeg()}${sec('Your cart',0)}${L.map(l=>`<div class="sg-line">${media(imgOf(l.i),l.i.colour,l.i.name,'sg-th')}<div><b>${E(l.i.name)}</b><small>${rub(l.i.price)} each</small></div><div class="sg-qty"><button data-a="dec" data-id="${E(l.i.id)}" aria-label="Less">−</button><b>${l.q}</b><button data-a="inc" data-id="${E(l.i.id)}" aria-label="More">+</button></div></div>`).join('')}
<div class="sg-total"><span>Total</span><b>${rub(total())}</b></div><div class="sg-cartbtn"><button class="${bs()} block" data-a="checkout">Checkout · ${rub(total())}</button></div></section>`}
function rewards(){return `${sec('Your coins',0)}<div class="sg-coin"><small>Available coins</small><b>${S.coins}</b></div>${sec('Member code',0)}<div class="sg-code"><small>Show this code at the counter</small><div class="sg-bars" aria-hidden="true"></div><b>VEGA-${initial()}${(S.profile.phone||'0000').slice(-4)}</b></div>${sec('How it works',0)}<div class="sg-para"><b>Earn</b>Get coins on every order.</div><div class="sg-para"><b>Use</b>Apply coins at checkout.</div><div class="sg-para"><b>Expiry</b>Coins never expire.</div>`}
function orders(){if(S.orders===null)return `<div class="sg-blank"><p>Loading your orders…</p></div>`;
 if(!S.orders.length)return `<div class="sg-blank"><h2>No orders yet</h2><p>Your orders will show here after checkout.</p><button class="${bs()}" data-a="menu">Browse menu</button></div>`;
 return `${sec('Recent orders',0)}${S.orders.map(o=>`<div class="sg-step"><div><b>${E(o.item)}</b><small style="display:block;color:var(--ink2);font-size:var(--fs-xs)">#${E(o.id)} · ${E(o.when||'')}</small></div><div style="text-align:right"><b>${rub(o.amount)}</b><div><span class="sg-pill${o.status=='confirmed'?' ok':''}">${E(o.status)}</span></div></div></div>`).join('')}`}
function referral(){return `${sec('Invite friends',0)}<div class="sg-para"><b>Your code</b>VEGA-${initial()}${(S.profile.phone||'0000').slice(-4)}</div><div class="sg-para"><b>How it works</b>Share your code. When a friend places their first order, you both get coins.</div><div class="sg-step"><span>Friends joined</span><b>0</b></div><div style="padding:0 var(--g)"><button class="${bs()} block" data-a="copyref">Copy invite code</button></div>`}
function payments(){return `${sec('Payment methods',0)}<div class="sg-step"><div><b>UPI</b><small style="display:block;color:var(--ink2);font-size:var(--fs-xs)">Pay with any UPI app</small></div><span class="sg-pill ok">Default</span></div><div class="sg-step"><div><b>Wallet balance</b><small style="display:block;color:var(--ink2);font-size:var(--fs-xs)">Use your VEGA balance</small></div><span class="sg-pill">Available</span></div><div class="sg-step"><div><b>Cards</b><small style="display:block;color:var(--ink2);font-size:var(--fs-xs)">Coming soon</small></div><span class="sg-pill">Soon</span></div>`}
function legal(){return `${sec('Legal documents',0)}<div class="sg-para"><b>Terms of use</b>By using the VEGA store you agree to these terms. Prices include applicable taxes.</div><div class="sg-para"><b>Privacy</b>We store only the details you give us, such as name, phone and email, to run your orders.</div><div class="sg-para"><b>Refunds</b>Refunds are reviewed by the VEGA team after payment is verified.</div>`}
function profile(){const p=S.profile,tg=(k,on)=>`<button class="sg-tg${on?' on':''}" data-a="tg" data-k="${k}" aria-label="Toggle"></button>`;
 return `${sec('Your details',0)}<div class="sg-list"><label>Name<input data-p="name" type="text" value="${E(p.name)}" placeholder="Your name"></label><label>Phone<input data-p="phone" type="text" value="${E(p.phone)}" placeholder="Phone number"></label><label>Email<input data-p="email" type="text" value="${E(p.email)}" placeholder="Email"></label><label>Birthday<input data-p="dob" type="text" value="${E(p.dob)}" placeholder="DD/MM/YYYY"></label></div>
${S.role=='admin'||S.role=='management'?`${sec('Admin',0)}<div class="sg-list"><div class="row" data-a="adminstore"><span>Manage store (banners, posts, items, look)</span><span>›</span></div></div>`:''}${sec('Settings',0)}<div class="sg-list"><div class="row"><span>Offers and updates</span>${tg('notify',p.notify)}</div><div class="row" data-a="go" data-v="fav"><span>Favourites</span><span>›</span></div><div class="row" data-a="go" data-v="rewards"><span>Rewards</span><span>›</span></div><div class="row" data-a="go" data-v="payments"><span>Payment methods</span><span>›</span></div><div class="row" data-a="go" data-v="referral"><span>Referral</span><span>›</span></div><div class="row" data-a="go" data-v="orders"><span>Order history</span><span>›</span></div><div class="row" data-a="go" data-v="legal"><span>Legal documents</span><span>›</span></div><div class="row" data-a="fullprofile"><span>Account and login</span><span>›</span></div><div class="row" data-a="fullprofile"><span class="sg-danger">Delete account</span><span>›</span></div></div>`}
function splash(){return `<div class="sg-splash"><div><b>VEGA</b><small>Store</small></div></div>`}
const TITLES={home:'Store',menu:'Menu',fav:'Favourites',cart:'Cart',profile:'Profile',item:'Item',spost:'Post',rewards:'Rewards',orders:'Order history',referral:'Referral',payments:'Payment methods',legal:'Legal documents'};
const SUB=['item','spost','rewards','orders','referral','payments','legal','fav'];
function head(){if(S.view=='home')return `<header class="sg-h sg-logo-h"><span class="sg-logo">V<i>€</i>GA</span></header>`;const t=TITLES[S.view]||'Store';
 return `<header class="sg-h${S.view=='home'&&S.scrolled?' sm':''}">${SUB.includes(S.view)?`<button class="sg-ib" data-a="back" aria-label="Back">‹</button>`:`<button class="sg-ib" data-a="exit" aria-label="Close store">✕</button>`}<b>${t}</b></header>`}
function tabs(){const n=count();const t=(v,l)=>`<button data-a="tab" data-v="${v}" class="${S.view==v||(S.view=='item'&&v=='menu')?'on':''}">${ICO[v]}<span>${l}</span>${v=='cart'&&n?`<em class="sg-badge${S.bump?' bump':''}">${n}</em>`:''}</button>`;
 return `<nav class="sg-tabs${S.nav?' open':''}" aria-label="Store">${t('home','Home')}${t('menu','Menu')}<span class="sg-mid" data-a="burger" role="button" aria-label="Store menu"></span>${t('cart','Cart')}${t('profile','Profile')}</nav>`}
/* WebGL hero */
/* WebGL hero: soft blue-to-ink flow. Falls back to the CSS gradient when WebGL is missing. */
function startGL(){if(S.gl){S.gl.stop();S.gl=null}
 const c=S.root&&S.root.querySelector('.sg-gl');if(!c||REDUCE)return;
 const gl=c.getContext('webgl',{alpha:true,premultipliedAlpha:false});if(!gl)return;
 const vs='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
 const fs='precision mediump float;uniform vec2 r;uniform float t;uniform float k;void main(){vec2 u=gl_FragCoord.xy/r;float a=sin(u.x*3.+t*.6)+cos(u.y*4.-t*.5)+sin((u.x+u.y)*2.+t*.3);float m=smoothstep(-.4,1.6,a+k*.6);vec3 red=vec3(.443,0.,.078);vec3 blk=vec3(.086,.086,.086);vec3 pearl=vec3(.949,.945,.929);vec3 col=mix(red,blk,m*.85);col=mix(col,pearl,smoothstep(.82,1.,a)*.10);gl_FragColor=vec4(col,1.);}';
 const sh=(type,src)=>{const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);return gl.getShaderParameter(s,gl.COMPILE_STATUS)?s:null};
 const v=sh(gl.VERTEX_SHADER,vs),f=sh(gl.FRAGMENT_SHADER,fs);if(!v||!f)return;
 const pr=gl.createProgram();gl.attachShader(pr,v);gl.attachShader(pr,f);gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return;
 gl.useProgram(pr);
 const buf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 const loc=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
 const ur=gl.getUniformLocation(pr,'r'),ut=gl.getUniformLocation(pr,'t'),uk=gl.getUniformLocation(pr,'k');
 let raf=0,on=true;const t0=performance.now();
 const size=()=>{const d=Math.min(1.5,devicePixelRatio||1);c.width=c.clientWidth*d;c.height=c.clientHeight*d;gl.viewport(0,0,c.width,c.height)};
 size();const ro=new ResizeObserver(size);ro.observe(c);
 const frame=now=>{if(!on)return;gl.uniform2f(ur,c.width,c.height);gl.uniform1f(ut,(now-t0)/1000);gl.uniform1f(uk,S.scrollP||0);gl.drawArrays(gl.TRIANGLES,0,3);raf=requestAnimationFrame(frame)};
 raf=requestAnimationFrame(frame);
 S.gl={stop(){on=false;cancelAnimationFrame(raf);ro.disconnect()}}}
/* staggered reveal + scroll-linked motion */
function reveal(){if(!S.root)return;S.io&&S.io.disconnect();
 if(REDUCE){S.root.querySelectorAll('.rv').forEach(n=>n.classList.add('vin'));return}
 S.io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vin');S.io.unobserve(e.target)}}),{root:S.root,threshold:.08});
 S.root.querySelectorAll('.rv:not(.vin)').forEach(n=>S.io.observe(n))}
function onScroll(){if(!S.root)return;const y=S.root.scrollTop;const p=Math.max(0,Math.min(1,y/320));
 if((S.nav||document.body.classList.contains('vg-main'))&&Math.abs(y-(S.y||0))>12)setNav(false);S.y=y;S.scrollP=p;S.root.style.setProperty('--p',p.toFixed(3));
 const sm=y>24;const h=S.root.querySelector('.sg-h');if(h&&S.view=='home'){if(sm!==!!S.scrolled){S.scrolled=sm;h.classList.toggle('sm',sm)}}}
function paint(){if(!S.root)return;
 if(S.view=='splash'){S.root.innerHTML=splash();return}
 if(S.view=='item'&&!item(S.cur))S.view='home';
 if(S.view=='spost'&&!S.curPost)S.view='home';
 const body={home,menu,fav:favs,cart,profile,rewards,orders,referral,payments,legal,item:()=>itemView(item(S.cur)),spost:()=>storePost(S.curPost)}[S.view]();
 const sc=S.root.scrollTop;
 S.root.innerHTML=head()+`<main>${body}</main>`+tabs();S.root.scrollTop=sc;S.pop=null;S.bump=false;
 const fresh=S.shown!==S.view;S.shown=S.view;
 if(fresh)S.root.querySelectorAll('main>*:not(#sgm)').forEach((n,k)=>{n.classList.add('rv');n.style.setProperty('--i',Math.min(k,8))});
 else S.root.querySelectorAll('.rv').forEach(n=>{n.style.transition='none';n.classList.add('vin')});
 startGL();reveal();onScroll()}
function setNav(v,main){S.nav=v;const b=document.body.classList;b.toggle('vg-main',!!main);b.toggle('vg-sn',v);S.root&&S.root.querySelector('.sg-tabs')?.classList.toggle('open',v)}
function closeStore(keep){setNav(false);const n=S.root;S.root=null;document.body.classList.remove('vg-st');if(S.gl){S.gl.stop();S.gl=null}if(S.io)S.io.disconnect();if(n)n.remove();if(keep!==true)document.querySelector('#vgx-vn [data-t=Home]')?.click()}
function goto(v){S.view=v;paint();if(S.root)S.root.scrollTop=0;if(v=='orders')loadOrders()}
async function loadOrders(){const c=db();let rows=null;
 try{const u=(await c.auth.getSession()).data.session?.user;if(u){const r=await c.from('orders').select('id,item,amount,pay_amount,status,created_at').eq('user_id',u.id).order('created_at',{ascending:false}).limit(30);if(!r.error&&r.data)rows=r.data}}catch(e){}
 S.orders=rows?rows.map(o=>({id:o.id,item:o.item,amount:o.pay_amount||o.amount,status:o.status,when:o.created_at?new Date(o.created_at).toLocaleDateString('en-IN'):''})):[];
 if(S.view=='orders')paint()}
function act(a,b){const id=b.dataset.id;
 switch(a){
  case 'exit':return closeStore();
  case 'burger':return setNav(!S.nav);
  case 'edit':return editor(b.dataset.t,id);
  case 'back':return goto(S.view=='item'?'menu':'home');
  case 'tab':return goto(b.dataset.v);
  case 'menu':return goto('menu');
  case 'profile':return goto('profile');
  case 'go':return goto(b.dataset.v);
  case 'adminstore':closeStore();return setTimeout(()=>window.vgCards&&vgCards.open(),60);
  case 'rewards':return goto('rewards');
  case 'fullprofile':return document.querySelector('#vgx-vn [data-t=Profile]')?.click();
  case 'mode':S.mode=b.dataset.v;return paint();
  case 'copyref':{const code='VEGA-'+initial()+(S.profile.phone||'0000').slice(-4);try{navigator.clipboard&&navigator.clipboard.writeText(code)}catch(e){}b.textContent='Copied: '+code;return}
  case 'fav':S.fav.has(String(id))?S.fav.delete(String(id)):S.fav.add(String(id));S.pop=String(id);return paint();
  case 'add':add(id,1);S.bump=true;return paint();
  case 'addp':add(id,S.qty);S.qty=1;S.bump=true;return goto('cart');
  case 'plus':S.qty=Math.min(10,S.qty+1);return paint();
  case 'minus':S.qty=Math.max(1,S.qty-1);return paint();
  case 'inc':add(id,1);S.bump=true;return paint();
  case 'dec':add(id,-1);return paint();
  case 'cinc':S.cutlery=Math.min(5,S.cutlery+1);return paint();
  case 'cdec':S.cutlery=Math.max(0,S.cutlery-1);return paint();
  case 'openitem':S.cur=id;S.qty=1;return goto('item');
  case 'bopen':if(id){S.cur=id;S.qty=1;return goto('item')}return goto('menu');
  case 'pread':{const p=S.posts.find(x=>x.id==id);if(!p)return;if(p.item_id&&item(p.item_id)){S.cur=p.item_id;S.qty=1;return goto('item')}S.curPost=p;return goto('spost')}
  case 'tg':S.profile[b.dataset.k]=!S.profile[b.dataset.k];return paint();
  case 'checkout':{const L=cartLines();if(!L.length)return;
   window.vegaBuy&&window.vegaBuy(L.map(l=>`${l.q}x ${l.i.name}`).join(', '),total());return}
 }}
function onClick(e){const b=e.target.closest('[data-a],[data-cat]');
 if(b&&b.dataset.cat){S.cat=b.dataset.cat;return paint()}
 if(b&&b.dataset.a)return act(b.dataset.a,b);
 const o=e.target.closest('[data-open]');
 if(o){S.cur=o.dataset.open;S.qty=1;goto('item')}}
function onInput(e){const q=e.target.closest('[data-q]');
 if(q){S.q=q.value.trim().toLowerCase();const g=S.root.querySelector('#sgm');if(g)g.innerHTML=grid(S.view=='home'?homeList():filtered());reveal();return}
 const p=e.target.closest('[data-p]');if(p)S.profile[p.dataset.p]=p.value}
async function load(){let items=null,banners=null,posts=null,ui=null;const c=db();
 if(c){try{const [a,b,p,u]=await Promise.all([
  c.from('store_items').select('*').eq('active',true).order('sort').order('id',{ascending:false}),
  c.from('store_banners').select('*').eq('active',true).order('sort').order('id',{ascending:false}),
  c.from('store_posts').select('*').eq('active',true).order('sort').order('id',{ascending:false}),
  c.from('store_settings').select('value').eq('key','ui').maybeSingle()]);
  items=a.data&&a.data.length?a.data:null;banners=b.data&&b.data.length?b.data:null;posts=p.data&&p.data.length?p.data:null;ui=u.data?.value||null}catch(e){}}
 S.items=(items||SAMPLE.items).map((x,i)=>norm(x,i));
 S.banners=banners||SAMPLE.banners;S.posts=posts||SAMPLE.posts;
 S.ui={...DEF_UI,...(ui||{})};S.demo=!items;
 try{const u=c&&(await c.auth.getSession()).data.session?.user;if(u){const r=await c.from('profiles').select('name,phone,wallet,role').eq('id',u.id).single();if(r.data){S.profile.name=S.profile.name||r.data.name||'';S.profile.phone=S.profile.phone||r.data.phone||'';S.coins=Math.round(r.data.wallet||0);S.role=r.data.role||''}}}catch(e){}}
function editor(t,id){const list={store_items:S.items,store_banners:S.banners,store_posts:S.posts}[t],x=list.find(r=>r.id==id);if(!x)return;
 const f=(k,l,type)=>`<label>${l}<input name="${k}" type="${type||'text'}" value="${E(x[k]??'')}"></label>`,ta=(k,l,v)=>`<label>${l}<textarea name="${k}" rows="3">${E(v??'')}</textarea></label>`,
 sel=(k,l,o,v)=>`<label>${l}<select name="${k}">${o.map(([a,b])=>`<option value="${E(a)}"${String(a)==String(v??'')?' selected':''}>${E(b)}</option>`).join('')}</select></label>`;
 const isItem=t=='store_items';
 const body=(isItem?f('name','Name')+f('category','Category')+f('price','Price ₹','number')+ta('description','Description',x.description)+ta('details','Specs, one per line (RAM: 8 GB)',(x.details||[]).map(d=>d.join(': ')).join('\n'))+f('post_text','Post text'):f('title','Title')+(t=='store_banners'?f('subtitle','Subtitle'):ta('body','Text',x.body))+sel('item_id','Linked item',[['','None'],...S.items.filter(i=>i.id>0).map(i=>[i.id,i.name])],x.item_id))
  +sel('colour','Colour',[['blue','Accent'],['black','Black'],['mist','Mist']],x.colour)+f('sort','Sort order','number')+'<label>New image<input name="file" type="file" accept="image/*"></label>'+sel('active','Visibility',[['1','Live'],['0','Hidden']],'1');
 const w=document.createElement('div');w.className='vg-sheet';
 w.innerHTML=`<div><form><h3>${x.id<0?'Save sample as new':'Edit'}</h3>${body}<p role="status"></p><button value="save">Save changes</button>${x.id>0?'<button value="del">Delete</button>':''}<button value="x">Close</button></form></div>`;
 document.body.append(w);w.onclick=e=>{if(e.target===w)w.remove()};
 w.querySelector('form').onsubmit=async e=>{e.preventDefault();const a=e.submitter.value,msg=w.querySelector('[role=status]');if(a=='x')return w.remove();
  if(a=='del'&&e.submitter.dataset.sure!='1'){e.submitter.dataset.sure='1';e.submitter.textContent='Tap again to delete';return}
  const btn=e.submitter;btn.disabled=true;msg.textContent='Saving…';
  try{const c=db();let r;
   if(a=='del')r=await c.from(t).delete().eq('id',x.id).select();
   else{const v=Object.fromEntries(new FormData(e.target)),file=v.file;delete v.file;v.active=v.active=='1';v.sort=+v.sort||0;
    if('item_id' in v)v.item_id=v.item_id?+v.item_id:null;
    if(isItem){v.price=Math.round(+v.price||0);v.details=v.details.split('\n').filter(l=>l.includes(':')).map(l=>{const k=l.indexOf(':');return [l.slice(0,k).trim(),l.slice(k+1).trim()]})}
    if(file&&file.size){const path='store/'+Date.now()+'-'+file.name.replace(/[^\w.]/g,'_');const up=await c.storage.from('post-images').upload(path,file);if(up.error)throw up.error;if(isItem)v.images=[path];else v.image=path}
    r=await (x.id<0?c.from(t).insert(v):c.from(t).update(v).eq('id',x.id)).select()}
   if(r.error)throw r.error;if(!r.data.length)throw new Error('Not saved: admin permission needed');
   w.remove();await load();paint()}catch(err){msg.textContent=err.message;btn.disabled=false}}}
let navHooked=false;
function fonts(){if(document.getElementById('vgx-store-font'))return;document.head.insertAdjacentHTML('beforeend','<link id="vgx-store-font" rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=Red+Hat+Display:wght@500;700;900&display=swap">')}
async function open(){
 if(!document.getElementById('vgx-store-css'))document.head.insertAdjacentHTML('beforeend',`<style id="vgx-store-css">${CSS}</style>`);
 S.root&&S.root.remove();
 const root=document.createElement('div');root.id='vgx-store';root.className='vgs';
 document.body.append(root);S.root=root;root.onclick=onClick;root.oninput=onInput;
 root.addEventListener('scroll',onScroll,{passive:true});
 document.body.classList.add('vg-st');fonts();
 if(!navHooked){navHooked=true;const nav=document.getElementById('vgx-vn');
  nav&&nav.addEventListener('click',e=>{if(!document.body.classList.contains('vg-st'))return;const t=e.target.closest('button');if(!t)return setNav(false,!document.body.classList.contains('vg-main'));if(t.dataset.t=='Store')return setNav(false);closeStore(true)})}
 setNav(false);S.view='home';S.shown=null;paint();
 await load();if(S.root===root&&S.view=='home')paint()}
window.vgStore={open};
})();
