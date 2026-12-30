/* web app: admin $ (Modify / Sold) and duplicate on account posts. Saved in site_settings > posts. */
(()=>{
if(!document.documentElement.classList.contains('vapp')||!window.__cat)return;
const A=window.__cat.ACC,N0=A.length,db=()=>window.vsb,E=v=>String(v??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
let data={edits:{},added:[]},admin=false,ver=0;
const apply=v=>{data={edits:v?.edits||{},added:v?.added||[]};A.length=N0;
 data.added.forEach(p=>{A.push({...p});if(typeof EX!=='undefined')EX[A.length-1]={...EX[0]}});
 Object.entries(data.edits).forEach(([i,x])=>A[i]&&Object.assign(A[i],x));ver++;scan()};
const style=document.createElement('style');style.textContent=`
html.vapp *{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}
body:has(#sx.on) #vgx-snow{display:none!important}body:has(#sx.on) #vgx-va{animation-play-state:paused!important}
.q-rail .ddbody,.q-rail .ddbody:hover{opacity:1}.q-rail.closed .ddbody{opacity:0}
.vx .q-z{opacity:1!important;transform:none!important;filter:none!important}.vx .q-rail .q-sub{margin-top:14px}
#vgx-pk .vop b,#vgx-pk .vtot{background:#ffd400!important;color:#111!important;border-radius:99px;padding:4px 10px;font-weight:900;white-space:nowrap;text-shadow:none}
.vg-host{position:relative!important}.vg-tools{position:absolute;right:6px;top:6px;z-index:40;display:flex;gap:6px}
.vg-tools span{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:#fff;color:#111;font:900 15px system-ui;box-shadow:0 2px 8px #0006;cursor:pointer}
#vgpb{position:fixed;right:12px;top:40%;z-index:2147483100;display:grid;gap:8px;justify-items:end}
.vg-so{color:#e11d2e!important;font-weight:900!important;-webkit-text-fill-color:#e11d2e}
#vgpm{position:fixed;inset:0;z-index:2147483150;background:#000a;display:grid;align-items:end}
#vgpm form{background:#fff;color:#111;border-radius:26px 26px 0 0;padding:18px;display:grid;gap:8px;max-height:88dvh;overflow:auto;font:600 13px system-ui}
#vgpm input,#vgpm textarea{width:100%;box-sizing:border-box;font-size:16px;padding:10px;border:1px solid #0003;border-radius:12px;background:#f6f6f8;color:#111}
#vgpm button{height:46px;border:0;border-radius:99px;background:#eee;color:#111;font-weight:900}#vgpm .p{background:#111;color:#fff}`;
document.head.append(style);
function gray(el){for(const c of el.children){if(c.matches('.vg-tools,.vg-so'))continue;if(c.querySelector('.vg-so'))gray(c);else c.style.filter='grayscale(1)'}}
function mark(box,i){const num=String(A[i].was||'').replace(/[^\d,]/g,'');if(!num)return;
 const w=document.createTreeWalker(box,4),hit=[];while(w.nextNode())if(w.currentNode.nodeValue.includes(num))hit.push(w.currentNode);
 hit.forEach(t=>{const s=document.createElement('span');s.className='vg-so';s.textContent='SOLD';t.replaceWith(s)});gray(box)}
const tools=i=>`<span role="button" data-pm="${i}" aria-label="Modify or sold">$</span><span role="button" data-pc="${i}" aria-label="Duplicate">⧉</span>`;
function scan(){
 document.querySelectorAll('[data-buy],[data-open],[data-a]').forEach(b=>{const m=b.dataset.buy??b.dataset.open??/^v(\d+)$/.exec(b.dataset.a||'')?.[1];if(m===undefined||!A[m])return;
  const box=b.closest('.dk_,.idc,.card');if(!box||box.dataset.vg===ver+':'+admin)return;box.dataset.vg=ver+':'+admin;box.classList.add('vg-host');
  if(A[m].sold)mark(box,+m);box.querySelector(':scope>.vg-tools')?.remove();
  if(admin)box.insertAdjacentHTML('beforeend',`<div class="vg-tools">${tools(m)}</div>`)});
 const cv=document.getElementById('cv'),open=cv&&cv.closest('.on')&&typeof post!=='undefined'&&A[post]?post:-1;
 let bar=document.getElementById('vgpb');const key=open+':'+ver+':'+admin;
 if(open<0)return bar?.remove();
 if(A[open].sold&&cv.dataset.vg!==key){cv.dataset.vg=key;mark(cv,open)}
 if(!bar){bar=document.createElement('div');bar.id='vgpb';document.body.append(bar)}
 if(bar.dataset.k!==key){bar.dataset.k=key;bar.innerHTML=(A[open].sold?'<b class="vg-so" style="background:#fff;padding:6px 12px;border-radius:99px">SOLD</b>':'')+(admin?`<div class="vg-tools" style="position:static">${tools(open)}</div>`:'')}}
const restart=()=>{try{localStorage.setItem('vg_posts',JSON.stringify(data));sessionStorage.setItem('vg_quick',1);sessionStorage.setItem('vg_intro_skip',1)}catch(e){}location.reload()};
async function fetchData(){const r=await db().from('site_settings').select('value').eq('key','posts').maybeSingle();if(r.error)throw r.error;return r.data?.value||{edits:{},added:[]}}
async function save(change){const v=await fetchData();v.edits||={};v.added||=[];change(v);
 const r=await db().from('site_settings').upsert({key:'posts',value:v,updated_at:new Date().toISOString()}).select();
 if(r.error||!r.data?.length)throw r.error||new Error('Admin permission needed');data=v;restart()}
const put=(v,i,x)=>{if(i<N0)v.edits[i]={...v.edits[i],...x};else Object.assign(v.added[i-N0],x)};
function sheet(html){document.getElementById('vgpm')?.remove();const w=document.createElement('div');w.id='vgpm';w.innerHTML=`<form>${html}<p class="vg-so"></p><button type="button" data-x>Cancel</button></form>`;document.body.append(w);
 w.onclick=e=>{if(e.target===w||e.target.closest('[data-x]'))w.remove()};return w.firstChild}
const fail=(f,x)=>f.querySelector('p').textContent=x.message;
function menu(i){const f=sheet(`<button class="p" type="button" data-m>Modify</button><button type="button" data-s>${A[i].sold?'Wapas available':'Sold'}</button>`);
 f.querySelector('[data-m]').onclick=()=>edit(i,false);
 f.querySelector('[data-s]').onclick=()=>save(v=>put(v,i,A[i].sold?{sold:false,inr:A[i].was,price:A[i].was}:{sold:true,was:A[i].inr})).catch(x=>fail(f,x))}
function edit(i,copy){const a=A[i],inp=(n,l,x)=>`<label>${l}<input name="${n}" value="${E(x)}"></label>`,ta=(n,l,x)=>`<label>${l}<textarea name="${n}" rows="3">${E((x||[]).join('\n'))}</textarea></label>`;
 const f=sheet(inp('inr','Price',a.was&&a.sold?a.was:a.inr)+inp('tag','Title / tag',a.tag)+inp('line','Short line',a.line)+inp('log','Login',a.log)+ta('short','Highlights (ek line ek)',a.short)+ta('det','All items',a.det)+ta('img','Image links',a.img)+`<label>Nayi images upload (ye purani ko replace karengi)<input type="file" accept="image/*" multiple></label><button class="p">${copy?'Live karo':'Save'}</button>`);
 f.onsubmit=async e=>{e.preventDefault();const b=f.querySelector('button.p');b.disabled=true;
  try{const g=n=>f.elements[n].value.trim(),ls=n=>g(n).split('\n').map(s=>s.trim()).filter(Boolean);let img=ls('img');
   const files=[...f.querySelector('[type=file]').files];
   if(files.length){const c=db(),u=(await c.auth.getUser()).data.user.id;img=[];
    for(const file of files){const blob=window.vgShrink?await window.vgShrink(file):file,path=`${u}/post-${Date.now()}-${img.length}.jpg`;
     const r=await c.storage.from('post-images').upload(path,blob,{contentType:blob.type||'image/jpeg'});if(r.error)throw r.error;
     img.push(c.storage.from('post-images').getPublicUrl(path).data.publicUrl)}}
   const n=+g('inr').replace(/\D/g,'');if(!n||!img.length)throw new Error('Price aur kam se kam ek image chahiye.');
   const inr='₹'+n.toLocaleString('en-IN'),x={inr,price:inr,was:inr,tag:g('tag'),line:g('line'),log:g('log'),short:ls('short'),det:ls('det'),img,names:img.map((s,k)=>'Photo '+(k+1))};
   if(!copy&&a.sold)x.inr=a.inr;
   await save(v=>copy?v.added.push({...a,...x,sold:false}):put(v,i,x))}catch(err){fail(f,err);b.disabled=false}}}
addEventListener('click',e=>{const t=e.target.closest('[data-pm],[data-pc],[data-buy],[data-a]');if(!t)return;const d=t.dataset,stop=()=>{e.preventDefault();e.stopPropagation()};
 if(d.pm){stop();return menu(+d.pm)}if(d.pc){stop();return edit(+d.pc,true)}
 const i=d.buy??/^a(\d+)$/.exec(d.a||'')?.[1]??(['buy','cart'].includes(d.a)&&typeof post!=='undefined'&&post>=0?post:undefined);
 if(i!==undefined&&A[i]?.sold){stop();t.textContent='SOLD'}},true);
let due=0;const later=()=>{if(!due)due=setTimeout(()=>{due=0;scan()},300)};
new MutationObserver(later).observe(document.body,{childList:true,subtree:true});addEventListener('click',()=>setTimeout(later,200),true);
try{apply(JSON.parse(localStorage.getItem('vg_posts')))}catch(e){}
(async function start(n){if(!db())return n<40&&setTimeout(()=>start(n+1),250);
 try{const v=await fetchData();if(JSON.stringify(v)!==JSON.stringify(data)){apply(v);localStorage.setItem('vg_posts',JSON.stringify(v))}
  const u=(await db().auth.getSession()).data.session?.user;
  if(u){admin=(await db().from('profiles').select('role').eq('id',u.id).single()).data?.role==='admin';ver++;scan()}}catch(e){}})(0);
})();
