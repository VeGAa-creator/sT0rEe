/* balance: pay, add, withdraw (Supabase) + round card slider + app screen fixes */
(()=>{
const R=document.documentElement,app=R.classList.contains('vapp'),$=s=>document.querySelector(s),db=()=>window.vsb;
const E=t=>String(t??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),inr=n=>'₹'+Number(n||0).toLocaleString('en-IN'),wait=ms=>new Promise(r=>setTimeout(r,ms));
document.head.insertAdjacentHTML('beforeend',`<style>
#VM{position:fixed;inset:0;z-index:2147483500;display:flex;align-items:flex-end;justify-content:center;background:#0007;font-family:'Red Hat Display',system-ui;animation:vmF .3s}
#VM .s{width:100%;max-width:460px;max-height:90dvh;overflow:auto;box-sizing:border-box;background:#fff;color:#111;border-radius:32px 32px 0 0;padding:12px 22px calc(env(safe-area-inset-bottom) + 24px);text-align:center;animation:vmU .55s cubic-bezier(.34,1.3,.6,1)}
#VM .h{display:block;width:40px;height:5px;border-radius:9px;background:#ddd;margin:0 auto 14px}
#VM .b>*{animation:vmI .5s cubic-bezier(.22,1,.36,1) backwards}#VM .b>:nth-child(2){animation-delay:.06s}#VM .b>:nth-child(3){animation-delay:.12s}#VM .b>:nth-child(n+4){animation-delay:.18s}
#VM h3{margin:4px 0;font-size:21px;color:#111}#VM p{margin:6px 0 12px;font-size:13px;color:#666;overflow-wrap:anywhere}
#VM button,#VM input{font:700 15px system-ui;box-sizing:border-box;width:100%;border-radius:99px;padding:14px;margin-top:8px;border:0;background:#f0f0f3;color:#111}
#VM button{cursor:pointer;transition:transform .35s cubic-bezier(.34,1.56,.64,1)}#VM button:active{transform:scale(.95)}#VM button:disabled{opacity:.45}
#VM .vmd{background:#17181c;color:#fff}#VM .row{display:flex;gap:8px}
#VM .up{display:block;border:2px dashed #ccc;border-radius:22px;padding:18px;margin-top:8px;font-size:13px;cursor:pointer}#VM .up img{max-width:100%;max-height:190px;border-radius:12px;display:block;margin:auto}
#VM .err{color:#d11;min-height:16px;margin:8px 0 0}
#VM .it{background:#f6f6f8;border-radius:18px;padding:10px 14px;margin-top:8px;text-align:left;font-size:13px}
#VM .vmbig{width:92px;height:92px;margin:26px auto 14px;display:block}
#VM .vmpl{animation:vmP 1s ease-in-out infinite alternate}#VM .vmok{animation:vmO .7s cubic-bezier(.34,1.7,.5,1)}
.vmbar{display:flex;gap:8px;align-items:center;margin:12px 0;padding:10px;border-radius:99px;background:#fff;color:#111;box-shadow:0 10px 24px #0003;font:800 15px system-ui}
.vmbar span{flex:1;padding-left:10px;text-align:left}.vmbar button{border:0!important;border-radius:99px!important;background:#17181c!important;color:#fff!important;padding:10px 14px!important;font:700 12px system-ui!important;cursor:pointer}
@keyframes vmF{from{opacity:0}}@keyframes vmU{from{transform:translateY(100%)}}@keyframes vmI{from{opacity:0;transform:translateY(28px)}}
@keyframes vmP{from{transform:translate(-14px,9px) rotate(-5deg)}to{transform:translate(14px,-9px) rotate(5deg)}}@keyframes vmO{from{transform:scale(0) rotate(-90deg)}}
html.vapp,html.vapp body{background:#f4efd8!important;color-scheme:light}
/* category slider pages end at the half circle: no scroll below */
html.vapp body #post#post.on:has(.dsub[data-arc]){padding-bottom:0!important;overscroll-behavior:none}
html.vapp #post:has(.dsub[data-arc]) .db_{min-height:100dvh!important;box-sizing:border-box;display:flex;flex-direction:column;padding-bottom:0!important;margin-bottom:0!important}
html.vapp #post:has(.dsub[data-arc]) .db_>*{flex-shrink:0}
html.vapp #post:has(.dsub[data-arc]) .foot{display:none!important}
html.vapp #post .dsub[data-arc]{height:400px!important;margin:0!important}
html.vapp #post .dsub+div{margin-top:auto;padding:0!important;flex:none}
html.vapp #post .dsub+div .arc{height:230px}
html.vapp #post .dsub+div .arc:after{height:380px}
</style>`.replace(/#VM/g,'#vgmny'));

const ART={wait:'<svg class="vmbig vmpl" viewBox="0 0 100 100"><path fill="#19b84a" d="M92 12 8 44l30 10z"/><path fill="#0d7a30" d="M92 12 38 54l6 26z"/><path fill="#19b84a" d="M92 12 44 62l26 12z"/><path stroke="#19b84a" stroke-width="3" stroke-linecap="round" d="M8 66l16-10M16 80l14-10M34 88l8-7"/></svg>',
ok:'<svg class="vmbig vmok" viewBox="0 0 100 100"><path fill="#19b84a" d="M50 4c9 0 12 9 18 10s15-1 20 7-2 15 0 21 10 9 8 18-12 9-15 15 0 16-8 21-15-2-21 0-10 9-18 7-9-11-15-14-16 1-21-7 2-15 0-21-10-10-7-18 11-9 14-15-1-15 7-20 15 1 20-1 9-13 18-13z"/><path fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" d="m32 52 13 13 24-27"/></svg>'};

let box=null,busy=false;
const close=()=>{if(busy)return;box&&box.remove();box=null};
function sheet(html){if(!box){box=document.createElement('div');box.id='vgmny';box.setAttribute('data-raw','');box.innerHTML='<div class="s" role="dialog" aria-modal="true"><i class="h"></i><div class="b"></div></div>';box.onclick=e=>{if(e.target==box)close()};document.body.append(box)}
 const b=box.querySelector('.b');b.innerHTML=html;return b}
const state=(art,t,sub,btn)=>{const b=sheet(ART[art]+`<h3>${t}</h3><p>${sub}</p>`+(btn?'<button class="vmd" data-x>Nice one!</button>':''));const x=b.querySelector('[data-x]');if(x)x.onclick=close;return b};
async function me(){const c=db();if(!c)return null;const u=(await c.auth.getSession()).data.session?.user;if(!u)return null;return(await c.from('profiles').select('id,wallet,role').eq('id',u.id).single()).data}
const refresh=()=>{window.vgRefresh&&window.vgRefresh();document.dispatchEvent(new Event('visibilitychange'));bars(true)};
const login=()=>window.VA&&window.VA.login();

/* pay: balance or UPI */
let upi=null;
async function pay(item,amount){
 amount=Math.round(+amount||0);
 if(item==='Wallet top-up'||!amount)return upi(item,amount);
 const u=await me();if(!u)return login();
 const low=u.wallet<amount;
 const b=sheet(`<h3>${inr(amount)}</h3><p>${E(String(item).slice(0,160))}</p><button class="vmd" data-w ${low?'disabled':''}>Pay with balance (${inr(u.wallet)})</button>${low?'<button data-add>Balance kam hai, add karein</button>':''}<button data-u>Pay with UPI</button><p class="err"></p>`);
 b.querySelector('[data-u]').onclick=()=>{close();upi(item,amount)};
 const ad=b.querySelector('[data-add]');if(ad)ad.onclick=add;
 b.querySelector('[data-w]').onclick=async()=>{if(busy)return;busy=true;state('wait','Processing...','Payment ho raha hai');
  const [r]=await Promise.all([db().rpc('pay_with_wallet',{p_item:String(item),p_amount:amount}),wait(1500)]).catch(e=>[{error:e}]);busy=false;
  if(r.error){const x=sheet(`<h3>Payment nahi hua</h3><p>${E(r.error.message)}</p><button class="vmd" data-x>Theek hai</button>`);x.querySelector('[data-x]').onclick=close;return}
  state('ok','Payment successful',`${inr(amount)} aapke balance se cut ho gaya. Order #${E(r.data)}`,1);refresh()};
}
function add(){const b=sheet(`<h3>Add money</h3><div class="row">${[100,500,1000].map(n=>`<button data-a="${n}">₹${n}</button>`).join('')}</div><input type="number" inputmode="numeric" placeholder="Amount (₹10 – ₹50,000)"><button class="vmd" data-go>Continue with UPI</button><p class="err"></p>`),i=b.querySelector('input');
 b.querySelectorAll('[data-a]').forEach(x=>x.onclick=()=>i.value=x.dataset.a);
 b.querySelector('[data-go]').onclick=()=>{const n=Math.floor(+i.value);if(!(n>=10&&n<=50000))return b.querySelector('.err').textContent='₹10 se ₹50,000 ke beech daalein';close();upi('Wallet top-up',n)}}

/* withdraw: amount, UPI QR, admin pays */
async function withdraw(){
 const u=await me();if(!u)return login();
 const past=(await db().from('withdrawals').select('amount,status,created_at').eq('user_id',u.id).order('id',{ascending:false}).limit(3)).data||[];
 const b=sheet(`<h3>Withdraw</h3><p>Balance ${inr(u.wallet)}</p><input type="number" inputmode="numeric" placeholder="Amount (kam se kam ₹10)"><button class="vmd" data-n>Next</button><p class="err"></p>${past.map(w=>`<div class="it"><b>${inr(w.amount)}</b> · ${E(w.status)} · ${new Date(w.created_at).toLocaleDateString('en-IN')}</div>`).join('')}${u.role==='admin'?'<button data-ad>Withdraw requests (admin)</button>':''}`);
 const ad=b.querySelector('[data-ad]');if(ad)ad.onclick=admin;
 b.querySelector('[data-n]').onclick=()=>{const n=Math.floor(+b.querySelector('input').value);
  if(!(n>=10))return b.querySelector('.err').textContent='Kam se kam ₹10';
  if(n>u.wallet)return b.querySelector('.err').textContent='Itna balance nahi hai';
  const m=sheet(`<h3>Paise kaise chahiye?</h3><p>${inr(n)}</p><button class="vmd" data-q>UPI QR</button>`);
  m.querySelector('[data-q]').onclick=()=>qr(u,n)};
}
function qr(u,n){let file=null;
 const b=sheet(`<h3>Apna UPI QR daalein</h3><p>${inr(n)} isi QR par bheja jayega</p><label class="up"><span>Tap karke QR image choose karein</span><input type="file" accept="image/png,image/jpeg,image/webp" hidden></label><button class="vmd" data-s disabled>Submit</button><p class="err"></p>`),go=b.querySelector('[data-s]');
 b.querySelector('input').onchange=e=>{file=e.target.files[0];if(!file)return;if(file.size>2097152){file=null;go.disabled=true;return b.querySelector('.err').textContent='Image 2 MB se chhoti honi chahiye'}
  const im=new Image();im.src=URL.createObjectURL(file);b.querySelector('.up span').replaceChildren(im);go.disabled=false;b.querySelector('.err').textContent=''};
 go.onclick=async()=>{if(busy||!file)return;busy=true;state('wait','Processing...','Aapki request bheji ja rahi hai');const t=wait(1600);
  try{const path=`${u.id}/${Date.now()}.${file.type.split('/')[1]}`;
   let r=await db().storage.from('withdraw-qr').upload(path,file,{contentType:file.type});if(r.error)throw r.error;
   r=await db().rpc('request_withdraw',{p_amount:n,p_qr:path});if(r.error)throw r.error;
   await t;busy=false;state('ok','Success!',`Request submit ho gayi. ${inr(n)} balance se cut ho gaya. QR par payment hote hi notification aayega.`,1);refresh()
  }catch(e){busy=false;const x=sheet(`<h3>Request nahi gayi</h3><p>${E(e.message)}</p><button class="vmd" data-x>Theek hai</button>`);x.querySelector('[data-x]').onclick=close}};
}
async function admin(){
 const {data=[],error}=await db().from('withdrawals').select('*').eq('status','pending').order('id');
 const rows=await Promise.all((data||[]).map(async w=>({...w,url:(await db().storage.from('withdraw-qr').createSignedUrl(w.qr_path,600)).data?.signedUrl,name:(await db().from('profiles').select('username').eq('id',w.user_id).single()).data?.username})));
 const b=sheet(`<h3>Withdraw requests</h3><p>Pehle apne UPI app se pay karein, phir Paid dabayein.</p>${rows.map(w=>`<div class="it" data-id="${w.id}"><b>${inr(w.amount)}</b> · ${E(w.name)}<label class="up"><img src="${E(w.url)}" alt="UPI QR"></label><div class="row"><button class="vmd" data-p="1">Paid</button><button data-p="">Reject</button></div></div>`).join('')||`<p>${error?E(error.message):'Koi pending request nahi'}</p>`}`);
 b.querySelectorAll('[data-p]').forEach(x=>x.onclick=async()=>{if(!x.dataset.sure){x.dataset.sure=1;x.textContent='Pakka? Dobara tap';return}
  x.disabled=true;const r=await db().rpc('admin_review_withdraw',{p_id:+x.closest('[data-id]').dataset.id,p_paid:!!x.dataset.p});if(r.error){x.textContent=r.error.message;return}admin()});
}
window.vgWithdraw=withdraw;

/* Add / Withdraw bar in every profile + vault sheet */
let cur=null,at=0;
async function bars(force){
 const spots=[['#vgx-me .mtop','after'],['#vp .ig-view .ig-btns','after'],['#pfc','append'],['#vgx-vs>div','append']].map(([s,how])=>[$(s),how]).filter(([n])=>n);
 if(!spots.length)return;
 const missing=spots.filter(([n,how])=>!(how=='after'?n.parentElement:n).querySelector(':scope>.vmbar'));
 if(!missing.length&&!force)return;
 if(force||Date.now()-at>5000){at=Date.now();cur=me()}
 const u=await cur.catch(()=>null);if(!u)return;
 for(const [n,how] of spots){const host=how=='after'?n.parentElement:n;let el=host.querySelector(':scope>.vmbar');
  if(!el){el=document.createElement('div');el.className='vmbar';el.setAttribute('data-raw','');el.innerHTML='<span></span><button type="button" data-vm="add">Add money</button><button type="button" data-vm="out">Withdraw</button>';how=='after'?n.after(el):n.append(el)}
  const t=inr(u.wallet),s=el.firstChild;if(s.textContent!==t)s.textContent=t}
}
addEventListener('click',e=>{const b=e.target.closest('[data-vm]');if(!b)return;e.preventDefault();e.stopPropagation();const v=$('#vgx-vs');if(v)v.className='';b.dataset.vm=='add'?add():withdraw()},true);
let q=0;new MutationObserver(()=>{if(!q)q=setTimeout(()=>{q=0;bars().catch(()=>{})},150)}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class','hidden']});

/* wrap checkout once it exists: every Buy button passes through here */
(function hook(){if(!window.vegaBuy||!db())return setTimeout(hook,200);upi=window.vegaBuy;window.vegaBuy=window.checkout=(i,a)=>pay(i,a).catch(e=>alert(e.message))})();
})();
