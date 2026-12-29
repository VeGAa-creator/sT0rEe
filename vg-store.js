/* STORE (web app). Design system:
   - 12-column grid, 18px gutters, every block aligned to it
   - one accent colour (Lukit Blue #0055FF); everything else is ink, paper or mist
   - type scale 12 / 14 / 16 / 20 / 28 / 40 (major third, 1.25 steps)
   - WebGL hero (falls back to CSS gradient), staggered reveal, scroll-linked motion, micro-interactions
   Data: Supabase store_items, store_banners, store_posts, store_settings. Empty table = sample content. */
(()=>{
const db=()=>window.vsb;
const E=v=>String(v??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const rub=n=>'₹'+Number(n||0).toLocaleString('en-IN');
const PAL={blue:'#0055FF',black:'#16191B',mist:'#DFE7F5'};
const ACCENT='#0055FF';
const DEF_UI={btn:'m',btnColour:'blue',postPos:'after_banner',bannerOn:'yes',cols:'2'};
const col=k=>PAL[k]||PAL.mist;
const fgOf=k=>(k=='mist'||!PAL[k])?'#16191B':'#fff';
const REDUCE=matchMedia('(prefers-reduced-motion:reduce)').matches;
const SAMPLE={
 items:[
  {id:-1,name:'Poached egg with cheese',category:'Breakfast',price:440,colour:'blue',description:'Poached egg with avocado, cheese and tomato sauce on toasted bread.',details:[['Calories','240 kcal'],['Protein','20 g'],['Fat','15 g'],['Carbs','12 g']],post_text:'Cooked fresh after you order.'},
  {id:-2,name:'Croissant with ham',category:'Breakfast',price:390,colour:'mist',description:'Butter croissant with ham and cheese, warmed to order.',details:[['Calories','310 kcal'],['Protein','14 g'],['Fat','18 g'],['Carbs','26 g']],post_text:'Best with a hot coffee.'},
  {id:-3,name:'Chicken caesar salad',category:'Salads',price:520,colour:'black',description:'Crisp romaine, grilled chicken, parmesan and caesar dressing.',details:[['Calories','390 kcal'],['Protein','32 g'],['Fat','20 g'],['Carbs','14 g']],post_text:'Light and filling.'},
  {id:-4,name:'Veggie sandwich',category:'Sandwiches',price:350,colour:'mist',description:'Fresh vegetables and hummus on wholegrain bread.',details:[['Calories','280 kcal'],['Protein','11 g'],['Fat','9 g'],['Carbs','40 g']],post_text:'Vegetarian pick.'},
  {id:-5,name:'Cold brew coffee',category:'Drinks',price:280,colour:'black',description:'Smooth cold brew served over ice.',details:[['Calories','5 kcal'],['Caffeine','150 mg'],['Volume','350 ml']],post_text:'Brewed for 18 hours.'},
  {id:-6,name:'Berry smoothie',category:'Drinks',price:320,colour:'blue',description:'Mixed berries, banana and yogurt, blended smooth.',details:[['Calories','210 kcal'],['Protein','6 g'],['Volume','400 ml']],post_text:'No added sugar.'}
 ],
 banners:[
  {id:-1,title:'Free delivery over ₹500',subtitle:'This week only',colour:'blue',item_id:null},
  {id:-2,title:'Try our new cold brew',subtitle:'Chilled and smooth',colour:'black',item_id:-5}
 ],
 posts:[
  {id:-1,title:'Fresh every morning',body:'Our kitchen starts at 6 AM, so every plate is warm when you order.',colour:'mist',item_id:null},
  {id:-2,title:'Build your own bowl',body:'Pick a base, a protein and two toppings.',colour:'black',item_id:-3}
 ]
};
const ICO={
 home:'<svg viewBox="0 0 24 24"><path d="M4 10l8-6 8 6v9a1 1 0 01-1 1H5a1 1 0 01-1-1z"/></svg>',
 menu:'<svg viewBox="0 0 24 24"><path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z"/></svg>',
 fav:'<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.5-7-10a4 4 0 017-2.5A4 4 0 0119 10c0 5.5-7 10-7 10z"/></svg>',
 cart:'<svg viewBox="0 0 24 24"><path d="M4 5h2l2 10h10l2-7H7"/><circle cx="9" cy="19" r="1.4"/><circle cx="17" cy="19" r="1.4"/></svg>',
 profile:'<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-5 16-5 16 0"/></svg>'
};
const CSS=`
/* type scale: 12 / 14 / 16 / 20 / 28 / 40 */
.vgs{--ink:#16191B;--ink2:#5b6470;--paper:#EEF4FD;--mist:#DFE7F5;--accent:#0055FF;--btn:#0055FF;
 --fs-xs:12px;--fs-sm:14px;--fs-md:16px;--fs-lg:20px;--fs-xl:28px;--fs-2xl:40px;--g:18px;
 position:fixed;inset:0;z-index:13;overflow:auto;background:var(--paper);color:var(--ink);font-family:Inter,'Red Hat Display',system-ui,sans-serif;font-size:var(--fs-md);line-height:1.45;padding:max(14px,env(safe-area-inset-top)) 0 110px;box-sizing:border-box;-webkit-tap-highlight-color:transparent;scroll-behavior:auto}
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
.vgs .sg-ib{width:42px;height:42px;border-radius:50%;background:#fff;display:grid;place-items:center;color:var(--ink);box-shadow:0 4px 14px #0055ff1a}
.vgs .sg-ib:hover{box-shadow:0 6px 18px #0055ff33}
.vgs .sg-ib svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2}
/* WebGL hero */
.vgs .sg-hero{position:relative;margin:0 var(--g) 8px;padding:0;min-height:260px;border-radius:28px;overflow:hidden;background:linear-gradient(160deg,#0055FF,#16191B);color:#fff;display:block;align-items:end}
.vgs .sg-gl{position:absolute;inset:0;width:100%;height:100%;display:block}
.vgs .sg-hero-in{position:relative;z-index:1;padding:26px 22px 24px;transform:translateY(calc(var(--p,0) * -36px));opacity:calc(1 - var(--p,0) * .5);transition:transform .15s linear}
.vgs .sg-kick{font-size:var(--fs-xs);letter-spacing:.08em;text-transform:uppercase;opacity:.85;font-weight:700}
.vgs .sg-hero h1{margin:8px 0 8px;font-size:var(--fs-2xl);line-height:1.05;font-weight:900;letter-spacing:-.02em;max-width:12ch}
.vgs .sg-hero p{margin:0 0 18px;font-size:var(--fs-sm);opacity:.9;max-width:30ch}
/* buttons: size set in admin (s/m/l), always accent */
.vgs .sg-btn{border-radius:99px;font-weight:700;color:#fff;background:var(--btn);white-space:nowrap;display:inline-flex;align-items:center;justify-content:center;gap:8px}
.vgs .sg-btn:hover{box-shadow:0 8px 20px #0055ff40}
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
.vgs .sg-chips button:hover{box-shadow:0 4px 12px #16191b1a}
.vgs .sg-q{grid-column:1/-1;display:block;width:100%;box-sizing:border-box;border:0;border-radius:99px;padding:14px 18px;margin:0 0 14px;background:#fff;font:inherit;font-size:var(--fs-sm);outline:none;color:var(--ink)}
.vgs .sg-q:focus{box-shadow:0 0 0 2px var(--accent)}
/* product grid: 12 columns, cards span 6 (2 per row) or 4 (3 per row) */
.vgs .sg-grid{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:12px;padding:0 var(--g);margin:0}
.vgs .sg-card{grid-column:span 6;background:#fff;border-radius:22px;padding:8px 8px 14px;cursor:pointer;display:flex;flex-direction:column;transition:transform .3s ease,box-shadow .3s ease}
.vgs .sg-card.c3{grid-column:span 4}
@media (hover:hover){.vgs .sg-card:hover{transform:translateY(-4px);box-shadow:0 14px 28px #16191b14}}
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
.vgs .sg-add:hover{box-shadow:0 6px 14px #0055ff55}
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
.vgs .rv.in{opacity:1;transform:none}
@keyframes rise{from{opacity:0;transform:translateY(18px)}}
/* tabs */
.vgs .sg-tabs{display:flex;justify-content:space-around;align-items:center;margin:24px var(--g) 0;background:var(--ink);border-radius:99px;padding:8px}
.vgs .sg-tabs button{position:relative;display:flex;flex-direction:column;align-items:center;gap:2px;color:#9ca3af;font-size:var(--fs-xs);padding:8px 10px;border-radius:99px;background:none}
.vgs .sg-tabs button.on{background:var(--accent);color:#fff}
.vgs .sg-tabs svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linejoin:round;stroke-linecap:round}
@media (prefers-reduced-motion:reduce){.vgs *,.vgs *::before,.vgs *::after{animation:none!important;transition:none!important}.vgs .rv{opacity:1;transform:none}}
`;
const norm=(x,i=0)=>({...x,colour:x.colour||['blue','black','mist'][i%3],details:Array.isArray(x.details)?x.details:[],images:Array.isArray(x.images)?x.images:[]});
const S={view:'home',cat:'All',q:'',items:[],banners:[],posts:[],ui:{...DEF_UI},cart:{},fav:new Set(),cur:null,curPost:null,qty:1,demo:true,root:null,splashed:false,
 profile:{name:'',phone:'',email:'',dob:'',notify:true},pop:null,bump:false,gl:null,io:null};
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
let rvIdx=0;const rv=(html,extra='')=>{const i=rvIdx++;return `<div class="rv ${extra}" style="--i:${Math.min(i,8)}">${html}</div>`};
function card(i){const f=S.fav.has(String(i.id));const pop=S.pop==String(i.id)?' pop':'';
 return `<article class="sg-card${span()} rv" style="--i:${Math.min(rvIdx++,8)}" data-open="${E(i.id)}"><div class="sg-img" style="--c:${col(i.colour)};--fg:${fgOf(i.colour)}">${imgOf(i)?`<img src="${E(url(imgOf(i)))}" alt="">`:`<span>${E((i.name||'?')[0])}</span>`}<button class="sg-fav${f?' on':''}${pop}" data-a="fav" data-id="${E(i.id)}" aria-label="Favourite">${ICO.fav}</button></div><b>${E(i.name)}</b><small>${E(i.category)}</small><div class="sg-row"><strong>${rub(i.price)}</strong><button class="sg-add" data-a="add" data-id="${E(i.id)}" aria-label="Add to cart">+</button></div></article>`}
function grid(list){rvIdx=0;return `<div class="sg-grid">${list.map(card).join('')||'<p class="sg-empty">No items here yet.</p>'}</div>`}
function heroBlock(){return `<section class="sg-hero" data-gl><canvas class="sg-gl" aria-hidden="true"></canvas><div class="sg-hero-in"><div class="sg-kick">VEGA Store</div><h1>What are you eating today?</h1><p>Pay from your wallet or UPI in seconds. Fresh every morning.</p><button class="sg-btn m" data-a="menu">Order now</button></div></section>`}
function bannerBlock(){if(S.ui.bannerOn!='yes'||!S.banners.length)return '';
 return `<div class="sg-banners">${S.banners.map((b,k)=>`<article class="sg-ban" style="--c:${col(b.colour)};--fg:${fgOf(b.colour)}">${b.image?`<img src="${E(url(b.image))}" alt="">`:''}<div class="sg-bt"><b>${E(b.title)}</b><small>${E(b.subtitle||'')}</small><button class="${bs()}" data-a="bopen" data-id="${E(b.item_id||'')}">${b.item_id?'Order now':'See menu'}</button></div></article>`).join('')}</div>`}
function postsBlock(){if(!S.posts.length)return '';
 return `<div class="sg-posts">${S.posts.map(p=>`<article class="sg-pc"><div class="pi" style="--c:${col(p.colour)};--fg:${fgOf(p.colour)}">${p.image?`<img src="${E(url(p.image))}" alt="">`:''}</div><div class="pb"><b>${E(p.title)}</b><p>${E(p.body||'')}</p><button class="${bs()}" data-a="pread" data-id="${E(p.id)}">${p.item_id?'View item':'Read more'}</button></div></article>`).join('')}</div>`}
function sec(t,btn){return `<div class="sg-sec"><h2>${t}</h2>${btn?'<button data-a="menu">See all</button>':''}</div>`}
function catsBlock(){return `${sec('Categories',1)}<div class="sg-chips">${cats().map(c=>`<button data-cat="${E(c)}" class="${c==S.cat?'on':''}">${E(c)}</button>`).join('')}</div>`}
function popular(){return `${sec('Popular now',0)}${grid(S.items.slice(0,4))}`}
function home(){rvIdx=0;
 const seq={top:['posts','banner','cats','grid'],after_banner:['banner','posts','cats','grid'],bottom:['banner','cats','grid','posts']}[S.ui.postPos]||['banner','posts','cats','grid'];
 const B={banner:()=>bannerBlock()?`${sec('Offers',0)}${bannerBlock()}`:'',posts:()=>postsBlock()?`${sec('From the kitchen',0)}${postsBlock()}`:'',cats:catsBlock,grid:popular};
 return heroBlock()+seq.map(k=>B[k]()).join('')}
function menu(){return `<div class="sg-q-wrap" style="display:block;padding:0 var(--g)"><input class="sg-q" data-q placeholder="Search the menu" value="${E(S.q)}" aria-label="Search"></div>
<div class="sg-chips-wrap" style="display:block;padding:0"><div class="sg-chips">${cats().map(c=>`<button data-cat="${E(c)}" class="${c==S.cat?'on':''}">${E(c)}</button>`).join('')}</div></div>
<div id="sgm">${grid(filtered())}</div>`}
function itemView(i){const q=S.qty;
 return `<section class="sg-spost">${media(imgOf(i),i.colour,i.name,'sg-pimg')}<div class="sg-pb"><small>${E(i.category)}</small><h2>${E(i.name)}</h2><div class="sg-price">${rub(i.price)}</div>
${i.description?`<p class="sg-desc">${E(i.description)}</p>`:''}
${i.post_text?`<span class="sg-tag">${E(i.post_text)}</span>`:''}
${i.details.length?`<dl class="sg-det">${i.details.map(([k,v])=>`<div><dt>${E(k)}</dt><dd>${E(v)}</dd></div>`).join('')}</dl>`:''}</div>
<div class="sg-qtyrow" style="padding:0 var(--g)"><div class="sg-qty"><button data-a="minus" aria-label="Less">−</button><b>${q}</b><button data-a="plus" aria-label="More">+</button></div><button class="${bs()} block" style="flex:1" data-a="addp" data-id="${E(i.id)}">Add to cart · ${rub(i.price*q)}</button></div></section>`}
function storePost(p){const i=item(p.item_id);
 return `<section class="sg-spost">${media(p.image,p.colour,p.title,'sg-pimg')}<div class="sg-pb"><small>From the kitchen</small><h2>${E(p.title)}</h2><p class="sg-desc">${E(p.body||'')}</p>${i?`<button class="${bs()} block" data-a="openitem" data-id="${E(i.id)}">View ${E(i.name)}</button>`:''}</div></section>`}
function favs(){const L=S.items.filter(i=>S.fav.has(String(i.id)));return L.length?grid(L):`<div class="sg-blank"><div class="sg-bask"><svg viewBox="0 0 24 24"><path d="M12 20s-7-4.5-7-10a4 4 0 017-2.5A4 4 0 0119 10c0 5.5-7 10-7 10z"/></svg></div><h2>No favourites yet</h2><p>Tap the heart on any item to save it here.</p></div>`}
function cart(){const L=cartLines();
 if(!L.length)return `<section class="sg-blank"><div class="sg-bask" aria-hidden="true"><svg viewBox="0 0 64 64"><path d="M10 26h44l-5 26H15z"/><path d="M22 26l10-16 10 16"/></svg></div><h2>Your cart is empty</h2><p>Add something tasty from the menu.</p><button class="${bs()}" data-a="menu">Browse menu</button></section>`;
 return `<section>${sec('Your cart',0)}${L.map(l=>`<div class="sg-line">${media(imgOf(l.i),l.i.colour,l.i.name,'sg-th')}<div><b>${E(l.i.name)}</b><small>${rub(l.i.price)} each</small></div><div class="sg-qty"><button data-a="dec" data-id="${E(l.i.id)}" aria-label="Less">−</button><b>${l.q}</b><button data-a="inc" data-id="${E(l.i.id)}" aria-label="More">+</button></div></div>`).join('')}
<div class="sg-total"><span>Total</span><b>${rub(total())}</b></div><div class="sg-cartbtn"><button class="${bs()} block" data-a="checkout">Checkout · ${rub(total())}</button></div></section>`}
function rewards(){return `${sec('Rewards',0)}<div class="sg-coin"><small>Your VEGA coins</small><b>0</b></div>${sec('How it works',0)}<div class="sg-list"><div class="row"><span>Earn coins on every order</span></div><div class="row"><span>Use coins at checkout</span></div><div class="row"><span>Coins never expire</span></div></div>`}
function profile(){const p=S.profile,tg=(k,on)=>`<button class="sg-tg${on?' on':''}" data-a="tg" data-k="${k}" aria-label="Toggle"></button>`;
 return `${sec('Your details',0)}<div class="sg-list"><label>Name<input data-p="name" type="text" value="${E(p.name)}" placeholder="Your name"></label><label>Phone<input data-p="phone" type="text" value="${E(p.phone)}" placeholder="Phone number"></label><label>Email<input data-p="email" type="text" value="${E(p.email)}" placeholder="Email"></label><label>Birthday<input data-p="dob" type="text" value="${E(p.dob)}" placeholder="DD/MM/YYYY"></label></div>
${sec('Settings',0)}<div class="sg-list"><div class="row"><span>Offers and updates</span>${tg('notify',p.notify)}</div><div class="row" data-a="rewards"><span>Rewards</span><span>›</span></div><div class="row" data-a="fullprofile"><span>Orders and account</span><span>›</span></div></div>`}
function splash(){return `<div class="sg-splash"><div><b>VEGA</b><small>Store</small></div></div>`}
function head(){const t={home:'Store',menu:'Menu',fav:'Favourites',cart:'Cart',profile:'Profile',item:'Item',spost:'Post',rewards:'Rewards'}[S.view]||'Store';
 const sub=['item','spost','rewards'].includes(S.view);
 return `<header class="sg-h${S.view=='home'&&S.scrolled?' sm':''}">${sub?`<button class="sg-ib" data-a="back" aria-label="Back">‹</button>`:`<button class="sg-ib" data-a="exit" aria-label="Close store">✕</button>`}<b>${t}</b></header>`}
function tabs(){const n=count();const t=(v,l)=>`<button data-a="tab" data-v="${v}" class="${S.view==v||(S.view=='item'&&v=='menu')?'on':''}">${ICO[v]}<span>${l}</span>${v=='cart'&&n?`<em class="sg-badge${S.bump?' bump':''}">${n}</em>`:''}</button>`;
 return `<nav class="sg-tabs" aria-label="Store">${t('home','Home')}${t('menu','Menu')}${t('fav','Favourites')}${t('cart','Cart')}${t('profile','Profile')}</nav>`}
/* WebGL hero: soft blue-to-ink flow. Falls back to the CSS gradient when WebGL is missing. */
function startGL(){if(S.gl){S.gl.stop();S.gl=null}
 const c=S.root&&S.root.querySelector('.sg-gl');if(!c||REDUCE)return;
 const gl=c.getContext('webgl',{alpha:true,premultipliedAlpha:false});if(!gl)return;
 const vs='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
 const fs='precision mediump float;uniform vec2 r;uniform float t;uniform float k;void main(){vec2 u=gl_FragCoord.xy/r;float a=sin(u.x*3.+t*.6)+cos(u.y*4.-t*.5)+sin((u.x+u.y)*2.+t*.3);float m=smoothstep(-.4,1.6,a+k*.6);vec3 b=vec3(0.,.333,1.);vec3 d=vec3(.086,.098,.106);vec3 col=mix(b,d,m*.85);gl_FragColor=vec4(col,1.);}';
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
 if(REDUCE){S.root.querySelectorAll('.rv').forEach(n=>n.classList.add('in'));return}
 S.io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');S.io.unobserve(e.target)}}),{root:S.root,threshold:.08});
 S.root.querySelectorAll('.rv:not(.in)').forEach(n=>S.io.observe(n))}
function onScroll(){if(!S.root)return;const y=S.root.scrollTop;const p=Math.max(0,Math.min(1,y/320));
 S.scrollP=p;S.root.style.setProperty('--p',p.toFixed(3));
 const sm=y>24;const h=S.root.querySelector('.sg-h');if(h&&S.view=='home'){if(sm!==!!S.scrolled){S.scrolled=sm;h.classList.toggle('sm',sm)}}}
function paint(){if(!S.root)return;
 if(S.view=='splash'){S.root.innerHTML=splash();return}
 if(S.view=='item'&&!item(S.cur))S.view='home';
 if(S.view=='spost'&&!S.curPost)S.view='home';
 const body={home,menu,fav:favs,cart,profile,rewards,item:()=>itemView(item(S.cur)),spost:()=>storePost(S.curPost)}[S.view]();
 const sc=S.root.scrollTop;
 S.root.innerHTML=head()+`<main>${body}</main>`+tabs();S.root.scrollTop=sc;S.pop=null;S.bump=false;
 startGL();reveal();onScroll()}
function closeStore(){const n=S.root;S.root=null;if(S.gl){S.gl.stop();S.gl=null}if(S.io)S.io.disconnect();if(n)n.remove();document.querySelector('#vgx-vn [data-t=Home]')?.click()}
function goto(v){S.view=v;paint();if(S.root)S.root.scrollTop=0}
function act(a,b){const id=b.dataset.id;
 switch(a){
  case 'exit':return closeStore();
  case 'back':return goto(S.view=='item'?'menu':'home');
  case 'tab':return goto(b.dataset.v);
  case 'menu':return goto('menu');
  case 'profile':return goto('profile');
  case 'rewards':return goto('rewards');
  case 'fullprofile':return document.querySelector('#vgx-vn [data-t=Profile]')?.click();
  case 'fav':S.fav.has(String(id))?S.fav.delete(String(id)):S.fav.add(String(id));S.pop=String(id);return paint();
  case 'add':add(id,1);S.bump=true;return paint();
  case 'addp':add(id,S.qty);S.qty=1;S.bump=true;return goto('cart');
  case 'plus':S.qty=Math.min(10,S.qty+1);return paint();
  case 'minus':S.qty=Math.max(1,S.qty-1);return paint();
  case 'inc':add(id,1);S.bump=true;return paint();
  case 'dec':add(id,-1);return paint();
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
 if(q){S.q=q.value.trim().toLowerCase();const g=S.root.querySelector('#sgm');if(g)g.innerHTML=grid(filtered());reveal();return}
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
 S.ui={...DEF_UI,...(ui||{})};S.demo=!items}
async function open(){
 if(!document.getElementById('vgx-store-css'))document.head.insertAdjacentHTML('beforeend',`<style id="vgx-store-css">${CSS}</style>`);
 S.root&&S.root.remove();
 const root=document.createElement('div');root.id='vgx-soon';root.className='vgs';
 document.body.append(root);S.root=root;root.onclick=onClick;root.oninput=onInput;
 root.addEventListener('scroll',onScroll,{passive:true});
 if(!S.splashed){S.splashed=true;S.view='splash';paint();setTimeout(()=>{if(S.root===root&&S.view=='splash'){S.view='home';paint()}},REDUCE?0:1100)}
 else{S.view='home';paint()}
 await load();if(S.root===root&&S.view!='splash')paint()}
window.vgStore={open};
})();
