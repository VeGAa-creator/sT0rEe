/* wallet stack, settings (Supabase: user_settings), profile page, search */
(()=>{
if(!document.documentElement.classList.contains('vapp'))return;
const $=(s,r=document)=>r.querySelector(s),E=v=>String(v??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),db=()=>window.vsb;
const DEF={accounts:[],categories:['BGMI','Discord','GFX','Tech','Other'],currency:'INR',theme:'Light',date:'DD/MM/YYYY',notify:{Orders:true,Offers:true,Giveaways:true}};
const RATE={INR:[1,'₹'],USD:[92,'$'],EUR:[99,'€']};
let S={...DEF},uid=null,email='';
const run=async q=>{const r=await q;if(r.error)throw r.error;return r.data};
const load=async()=>{const s=(await db()?.auth.getSession())?.data.session;uid=s?.user.id||null;email=s?.user.email||'';S={...DEF};
 try{const c=JSON.parse(localStorage.getItem('vg_set_'+uid));if(c)S={...DEF,...c}}catch(e){}
 if(uid){const r=await run(db().from('user_settings').select('data').eq('user_id',uid).maybeSingle());if(r)S={...DEF,...r.data}}};
const keep=()=>{try{localStorage.setItem('vg_set_'+uid,JSON.stringify(S))}catch(e){}};
const save=async()=>{keep();if(uid)try{await run(db().from('user_settings').upsert({user_id:uid,data:S}))}catch(e){toast('Save nahi hua. user_settings.sql run hua hai?')}};
const day=d=>{const x=new Date(d),p=n=>String(n).padStart(2,'0'),[D,M,Y]=[p(x.getDate()),p(x.getMonth()+1),x.getFullYear()];return S.date=='MM/DD/YYYY'?`${M}/${D}/${Y}`:S.date=='YYYY-MM-DD'?`${Y}-${M}-${D}`:`${D}/${M}/${Y}`};
const toast=m=>{const t=document.createElement('div');t.className='vgt';t.textContent=m;document.body.append(t);setTimeout(()=>t.remove(),2600)};

document.head.insertAdjacentHTML('beforeend',`<style>
.vgs{position:fixed;inset:0;z-index:1900;overflow:auto;background:#f6f6f7;color:#111;font:500 15px 'Red Hat Display',system-ui;padding:calc(env(safe-area-inset-top,0px) + 12px) 16px calc(env(safe-area-inset-bottom,0px) + 24px);animation:vgIn .45s cubic-bezier(.22,1,.36,1)}
.vgs.dk{background:#101114;color:#eee}.vgs.dk .box,.vgs.dk .tile{background:#1b1d22;border-color:#2b2e35}.vgs>*{max-width:560px;margin-left:auto;margin-right:auto}
.vgs button,.vgs input{font:inherit;color:inherit}.vgs header{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px}.vgs header button{width:42px;height:42px;border-radius:50%;border:0;background:#8881;font-size:22px}.vgs h1{font-size:19px}.vgs h2{font-size:17px;margin:18px auto 8px}
.vgs .box{background:#fff;border:1px solid #0000000f;border-radius:18px;padding:6px;box-shadow:0 2px 6px #0000000d;animation:vgRise .5s cubic-bezier(.22,1,.36,1) backwards}
.vgs .row{display:flex;align-items:center;gap:12px;width:100%;border:0;background:none;padding:13px 10px;border-radius:12px;text-align:left;transition:background .2s,transform .2s}.vgs .row:active{background:#3b82f61a;transform:scale(.98)}.vgs .row span{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis}.vgs .row em{font-style:normal;font-size:13px;opacity:.55}.vgs .row i{font-style:normal;width:22px;text-align:center}
.vgs input{width:100%;box-sizing:border-box;border:1px solid #8884;border-radius:12px;padding:12px;background:none;margin:6px 0}.vgs .main{width:100%;border:0;border-radius:99px;background:#111;color:#fff;padding:14px;margin-top:10px;font-weight:800}
.vgs .ava{display:block;width:96px;height:96px;margin:4px auto;border-radius:50%;border:0;padding:0;overflow:hidden;background:#dbe7ee;font-size:34px}.vgs .ava img{width:100%;height:100%;object-fit:cover}
.vgs .tiles{display:flex;gap:10px;overflow-x:auto;scrollbar-width:none}.vgs .tile{flex:0 0 116px;border:1px solid #0000000f;border-radius:18px;background:#fff;padding:14px;text-align:left}.vgs .tile small{display:block;opacity:.5}
.vgt{position:fixed;left:50%;bottom:110px;translate:-50%;z-index:6000;background:#111;color:#fff;border-radius:99px;padding:10px 18px;font:600 13px system-ui;width:max-content;max-width:90vw}
#vgx-me .vgw{position:relative;overflow:hidden;background:#222326!important;border-radius:26px;min-height:170px;padding:0;display:block;color:#fff}
.vgw u{position:absolute;left:8%;right:8%;height:70px;border-radius:14px;border:2px solid #fff;text-decoration:none;font:900 italic 13px system-ui;padding:8px 10px;animation:vgCard .8s cubic-bezier(.34,1.4,.64,1) backwards}
.vgw u:nth-of-type(1){top:16px;rotate:6deg;background:linear-gradient(120deg,#3355cc,#eef)}.vgw u:nth-of-type(2){top:36px;rotate:-4deg;color:#123;background:linear-gradient(100deg,#fff 35%,#f4788a);animation-delay:.1s}.vgw u:nth-of-type(3){top:58px;background:linear-gradient(100deg,#5566ff,#44ccff,#9ab8ff);animation-delay:.2s}
#vgx-me .vgw p{position:absolute!important;z-index:3!important;inset:auto 3px 3px 3px!important;width:auto!important;height:56%!important;margin:0!important;padding:0!important;border-radius:24px!important;background:#77777799!important;color:#fff!important;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);box-shadow:inset 0 0 14px #fff5;display:grid!important;place-content:center;text-align:center}.vgw p small{opacity:.8}.vgw p b{font-size:22px}
#vgx-vn .vgq{background:#fff;color:#111;border:0;border-radius:16px;width:46px;height:46px;flex:none;font-size:24px}
@keyframes vgIn{from{opacity:0;transform:translateX(40px)}}@keyframes vgRise{from{opacity:0;transform:translateY(30px)}}@keyframes vgCard{from{opacity:0;translate:0 90px}}
@media(prefers-reduced-motion:reduce){.vgs,.vgs .box,.vgw u{animation:none!important}}</style>`);

/* one page shell: back + search filter */
const page=(title,html,back,cls='vgs')=>{document.querySelectorAll('.vgs').forEach(n=>n.remove());
 const p=document.createElement('div');p.className=cls+(S.theme=='Dark'||S.theme=='System'&&matchMedia('(prefers-color-scheme:dark)').matches?' dk':'');
 p.innerHTML=`<header><button data-b aria-label="Back">‹</button><h1>${title}</h1><button data-s aria-label="Search">⌕</button></header><div>${html}</div>`;document.body.append(p);
 $('[data-b]',p).onclick=()=>back?back():p.remove();
 $('[data-s]',p).onclick=()=>{let i=$('[data-f]',p);if(!i){$('header',p).insertAdjacentHTML('afterend','<input data-f placeholder="Is page mein khojein">');i=$('[data-f]',p);i.oninput=()=>p.querySelectorAll('.row').forEach(r=>r.hidden=!r.textContent.toLowerCase().includes(i.value.toLowerCase()));}i.focus()};
 return p};
const row=(k,icon,label,note='')=>`<button class="row" data-k="${E(k)}"><i>${icon}</i><span>${E(label)}</span><em>${E(note)}</em>›</button>`;
const box=h=>`<div class="box">${h}</div>`;
const on=(p,fn)=>p.addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(b)fn(b.dataset.k,b)});

/* settings */
function settings(){
 const p=page('Settings',`<h2>Account</h2>${box(row('sign','👤',uid?'Signed in':'Sign in',email)+row('accounts','💳','Bank accounts & E-wallets',S.accounts.length)+row('categories','☷','Categories',S.categories.length)+row('currency','💱','Main currency',S.currency))}
 <h2>Preferences</h2>${box(row('theme','◐','Theme',S.theme)+row('date','🗓','Date format',S.date)+row('notify','🔔','Notifications'))}
 <h2>Data management</h2>${box(row('export','⤴','Export data')+row('import','⤵','Import data')+row('backup','↺','Backup & Restore'))}`);
 p.classList.add('set');on(p,k=>SUB[k]())}
const sub=(t,h)=>page(t,h,settings,'vgs set');
const choose=(title,key,list)=>{const p=sub(title,box(list.map(v=>row(v,S[key]==v?'●':'○',v)).join('')));on(p,async v=>{S[key]=v;await save();settings()})};
const editList=(title,key,hint)=>{const p=sub(title,box(S[key].map((v,i)=>row(i,'•',v,'Remove')).join('')||'<p class="row">Abhi kuch nahi hai.</p>')+`<input maxlength="40" placeholder="${hint}"><button class="main">Add</button>`);
 on(p,async i=>{S[key]=S[key].filter((_,j)=>j!=i);await save();editList(title,key,hint)});
 $('.main',p).onclick=async()=>{const v=$('input',p).value.trim();if(!v)return;S[key]=[...S[key],v];await save();editList(title,key,hint)}};
const orders=()=>uid?run(db().from('orders').select('*').eq('user_id',uid).order('created_at',{ascending:false})):[];
const clean=d=>{const o={...DEF};for(const k in DEF){const v=d?.[k];if(v!=null&&typeof v==typeof DEF[k]&&Array.isArray(v)==Array.isArray(DEF[k]))o[k]=v}return o};
const SUB={
 sign:async()=>{if(!uid){document.querySelectorAll('.vgs').forEach(n=>n.remove());return window.VA?.login()}const p=sub('Account',box(row('out','⏻','Log out',email)));on(p,async()=>{await db().auth.signOut();location.reload()})},
 accounts:()=>editList('Bank accounts & E-wallets','accounts','UPI ID ya wallet ka naam (account number nahi)'),
 categories:()=>editList('Categories','categories','Nayi category'),
 currency:()=>choose('Main currency','currency',Object.keys(RATE)),
 theme:()=>choose('Theme','theme',['Light','Dark','System']),
 date:()=>choose('Date format','date',['DD/MM/YYYY','MM/DD/YYYY','YYYY-MM-DD']),
 notify:()=>{const p=sub('Notifications',box(Object.entries(S.notify).map(([k,v])=>row(k,v?'●':'○',k,v?'On':'Off')).join('')));on(p,async k=>{S.notify={...S.notify,[k]:!S.notify[k]};await save();SUB.notify()})},
 export:async()=>{try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({settings:S,orders:await orders()},null,2)],{type:'application/json'}));a.download='vega-data.json';a.click();toast('Export ho gaya')}catch(e){toast('Export nahi hua')}},
 import:()=>{const i=document.createElement('input');i.type='file';i.accept='.json';i.onchange=async()=>{try{const d=JSON.parse(await i.files[0].text());if(!d.settings)throw 0;S=clean(d.settings);await save();settings();toast('Settings import ho gayi')}catch(e){toast('Ye file sahi nahi hai')}};i.click()},
 backup:async()=>{if(!uid)return toast('Pehle login karein');let r;try{r=await run(db().from('user_settings').select('backup,backup_at').eq('user_id',uid).maybeSingle())}catch(e){return toast('user_settings.sql run karein')}
  const p=sub('Backup & Restore',box(row('b','⤴','Backup now',r?.backup_at?day(r.backup_at):'Kabhi nahi')+row('r','↺','Restore backup')));
  on(p,async k=>{try{if(k=='b'){await run(db().from('user_settings').upsert({user_id:uid,data:S,backup:S,backup_at:new Date().toISOString()}));toast('Backup ho gaya');SUB.backup()}else{if(!r?.backup)return toast('Koi backup nahi hai');S=clean(r.backup);await save();settings();toast('Restore ho gaya')}}catch(e){toast('Nahi hua. Dobara try karein.')}})}
};

/* profile: saving goes through the existing edit form */
async function profile(me){
 const f=$('.med',me),v=n=>f.elements[n].value,pic=$('.av2',me).innerHTML;
 const fields=[['name','👤','Name'],['username','@','Username'],['phone','📞','Phone'],['game_id','🎮','BGMI ID'],['discord_id','💬','Discord ID'],['bio','✎','Bio']];
 const p=page('Profile',`<button class="ava" data-k="pic" aria-label="Change photo">${pic}</button><h2 style="text-align:center">${E(v('name'))}</h2>
 ${box(fields.map(([k,i,l])=>row(k,i,v(k)||'Add '+l,l)).join('')+`<div class="row"><i>✉</i><span>${E(email)}</span><em>Email</em></div>`)}
 <h2>My records</h2><div class="tiles">${['orders','tickets','enquiries'].map(t=>`<button class="tile" data-k="old">📄<br><br>${t[0].toUpperCase()+t.slice(1)}<small data-c="${t}">…</small></button>`).join('')}</div>
 <h2>More</h2>${box(row('banner','🖼','Edit banner')+row('set','⚙','Settings')+row('old','🛒','My orders & support'))}`);
 on(p,k=>{
  if(k=='pic'||k=='banner'){p.remove();f.hidden=false;f.querySelector(`[data-f="${k=='pic'?'avatar':'banner'}"]`).click();return}
  if(k=='set')return settings();
  if(k=='old'){p.remove();return $('[data-m=set]:not(.mtwo button)',me)?.click()}
  const l=fields.find(x=>x[0]==k)[2],q=page(l,`<input maxlength="${f.elements[k].maxLength}" value="${E(v(k))}" aria-label="${l}"><button class="main">Save</button>`,()=>profile(me));
  $('.main',q).onclick=()=>{f.elements[k].value=$('input',q).value;q.remove();f.requestSubmit();toast('Saving…')}});
 for(const t of ['orders','tickets','enquiries'])db()?.from(t).select('*',{count:'exact',head:true}).eq('user_id',uid).then(r=>{const n=$(`[data-c=${t}]`,p);if(n)n.textContent=r.error?'—':r.count})}

addEventListener('click',async e=>{const b=e.target.closest('#vgx-me .mtwo [data-m]');if(!b)return;e.stopPropagation();const me=b.closest('#vgx-me');try{await load()}catch(x){}b.dataset.m=='set'?settings():profile(me)},true);

/* wallet stack replaces the heart */
const wallet=async()=>{const c=$('#vgx-me .mcd.mdim:not(.vgw)');if(!c)return;c.classList.add('vgw');let inr=0;try{await load();if(!uid)throw 0;inr=+(await run(db().from('profiles').select('wallet').eq('id',uid).single())).wallet||0}catch(e){await new Promise(r=>setTimeout(r,1600));inr=+($('i',c)?.textContent.replace(/[^\d.]/g,'')||0)}
 const [r,s]=RATE[S.currency]||RATE.INR,[a,d]=(inr/r).toFixed(2).split('.');c.innerHTML=`<u>UPI</u><u>VEGA</u><u>Wallet</u><p><small>Total balance</small><b>${s} ${(+a).toLocaleString('en-IN')}<span style="opacity:.55">.${d}</span></b></p>`};
new MutationObserver(wallet).observe(document.body,{childList:true});

/* search button in the middle of the bottom bar */
const nav=$('#vgx-vn'),sb=document.createElement('button');sb.className='vgq';sb.textContent='⌕';sb.setAttribute('aria-label','Search');nav?.insertBefore(sb,$('[data-t=Updates]',nav));
sb.onclick=async e=>{e.stopPropagation();const cats=['BGMI','Discord','GFX | VFX','Tech','Other'];
 const p=page('Search',`<input data-f placeholder="Product ya category"><div class="box">${cats.map((c,i)=>row('c'+i,'▦',c)).join('')}</div>`),i=$('[data-f]',p),list=$('.box',p);let items=[];
 i.oninput=()=>list.querySelectorAll('.row').forEach(r=>r.hidden=!r.textContent.toLowerCase().includes(i.value.toLowerCase()));$('[data-s]',p).onclick=()=>i.focus();i.focus();
 on(p,k=>{p.remove();if(k[0]=='c')window.VAPP?.go(+k.slice(1));else{const x=items[+k.slice(1)];window.checkout?.(x.name,x.price)}});
 try{items=await run(db().from('price_list').select('name,price'));list.insertAdjacentHTML('beforeend',items.map((x,j)=>row('p'+j,'₹',x.name,'₹'+x.price)).join(''));i.oninput()}catch(x){}};
})();
