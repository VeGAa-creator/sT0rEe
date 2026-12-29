/* chat-bubble admin panel (installed app). Every read and write is checked by RLS on the server. */
(()=>{
const db=()=>window.vsb;
const $=(s,r=document)=>r.querySelector(s);
const E=v=>String(v??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const make=h=>{document.body.insertAdjacentHTML('beforeend',h);return document.body.lastElementChild};
const run=async q=>{const r=await q;if(r.error)throw r.error;return r.data};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* ---------- admin ---------- */
let role='',me='';
const SLOTS=['accounts','uc','popularity','wildcards','rooms','discord','gfx-vfx','tech','other','giveaway'];
const when=d=>d?new Date(d).toLocaleString('en-IN',{dateStyle:'medium',timeStyle:'short'}):'';
const list=(t,col='created_at',n=100,sel='*')=>run(db().from(t).select(sel).order(col,{ascending:false}).limit(n));
const names=async ids=>{if(role!='admin')return{};ids=[...new Set(ids.filter(Boolean))];if(!ids.length)return{};const d=await run(db().from('profiles').select('id,name,username').in('id',ids));return Object.fromEntries(d.map(p=>[p.id,p.name||p.username]))};
const btn=(a,l,id='',g='')=>`<button class="${g}" data-a="${a}" data-id="${E(id)}">${l}</button>`;
const inp=(k,ph,v='',type='text')=>`<input name="${k}" type="${type}" placeholder="${ph}" aria-label="${ph}" value="${E(v)}">`;
const area=(k,ph,v='',rows=2)=>`<textarea name="${k}" rows="${rows}" placeholder="${ph}" aria-label="${ph}">${E(v)}</textarea>`;
const item=h=>`<div class="ait">${h}</div>`,none=t=>item(t);
const vals=b=>{const o={};b.closest('.ait').querySelectorAll('[name]').forEach(n=>o[n.name]=n.type=='file'?n.files[0]:n.value.trim());return o};
const need=(...v)=>{if(v.some(x=>!x))throw new Error('Please fill all required fields')};
const num=v=>{const n=Number(v);if(v===''||!Number.isFinite(n)||n<0)throw new Error('Enter a valid amount');return Math.round(n)};
const urls=s=>s.split(',').map(x=>x.trim()).filter(Boolean);
const upload=async f=>{if(!f)return null;const file=await window.vgShrink(f),path=me+'/'+Date.now()+'.jpg';await run(db().storage.from('post-images').upload(path,file,{contentType:'image/jpeg'}));return path};
const pub=p=>/^https?:/.test(p)?p:db().storage.from('post-images').getPublicUrl(p).data.publicUrl;
const setting=async k=>(await run(db().from('site_settings').select('value').eq('key',k).maybeSingle()))?.value||{};
const saveSetting=(key,value)=>run(db().from('site_settings').upsert({key,value,updated_at:new Date().toISOString()}));

const detText=d=>(d||[]).map(p=>p[0]+': '+p[1]).join('\n');
const parseDetails=s=>(s||'').split('\n').map(l=>{const i=l.indexOf(':');return i<0?null:[l.slice(0,i).trim(),l.slice(i+1).trim()]}).filter(p=>p&&p[0]&&p[1]);
const COLS=['blue','black','mist'];
const itemSel=(opts,sel)=>`<select name="item" aria-label="Link to item">${'<option value="">No link (opens menu)</option>'}${opts.map(x=>`<option value="${x.id}"${String(x.id)==String(sel??'')?' selected':''}>${E(x.name)}</option>`).join('')}</select>`;
const colSel=(sel,name='colour')=>`<select name="${name}" aria-label="Colour">${COLS.map(c=>`<option value="${c}"${c==sel?' selected':''}>${c}</option>`).join('')}</select>`;
const selOpt=(name,opts,sel,label)=>`<select name="${name}" aria-label="${label}">${opts.map(([v,t])=>`<option value="${v}"${v==sel?' selected':''}>${t}</option>`).join('')}</select>`;
const ic=d=>`<svg viewBox="0 0 24 24"><path d="${d}"/></svg>`;
const ICON={utr:'M6 4h12M6 9h12M9 4c7 0 7 10 0 10H6l8 7',msg:'M4 5h16v12H9l-5 4zM8 9h8M8 13h5',dm:'M3 6h12v9H8l-5 4zM15 9h6v11l-4-3h-6v-2',staff:'M10 11a4 4 0 100-8 4 4 0 000 8zM3 21c0-7 11-8 13-4M15 17l2 2 4-5',ann:'M4 10v4h3l9 5V5l-9 5zM19 9a4 4 0 010 6',slide:'M5 5h14v14H5zM2 8v8M22 8v8M8 15l3-3 2 2 3-3',prod:'M12 3l8 4v10l-8 4-8-4V7zM4 7l8 4 8-4M12 11v10',acc:'M15 4a5 5 0 11-4 8l-7 7v2h4v-3h3v-3l2-2M16 8h.01',posts:'M4 20l1-4L16 5l3 3L8 19zM13 20h7',code:'M4 10h16v11H4zM3 6h18v4H3zM12 6v15M12 6C7 6 6 2 9 2s3 4 3 4 0-4 3-4 2 4-3 4',site:'M4 7h10M18 7h2M14 4v6M4 17h2M10 17h10M10 14v6',users:'M9 11a4 4 0 100-8 4 4 0 000 8zM2 21c0-9 14-9 14 0M16 4a4 4 0 010 7M18 15c3 1 4 3 4 6',log:'M6 17V10a6 6 0 0112 0v7l2 2H4zM10 22h4',wd:'M12 4v11M7 10l5 5 5-5M5 20h14',mstore:'M4 7l1.5-3h13L20 7M4 7v12h16V7M4 7h16M9 11a3 3 0 006 0',sbanner:'M4 6h16v10H4zM8 20h8',spost:'M5 4h14v16H5zM8 9h8M8 13h8M8 17h5',sui:'M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M18 18h2'};
/* little doodles that bob on some bubbles */
const DOODLE={staff:'<g stroke="#8a3b12" stroke-width="6" stroke-linecap="round"><path d="M8 40L44 12M14 48L50 22"/></g><g fill="#e0342b"><circle cx="8" cy="40" r="5"/><circle cx="44" cy="12" r="5"/><circle cx="50" cy="22" r="5"/><circle cx="14" cy="48" r="5"/></g>',
slide:'<path d="M6 42q8-18 16-6t15-4q3-10 11-14" fill="none" stroke="#ff9db4" stroke-width="10" stroke-linecap="round"/><circle cx="49" cy="17" r="2" fill="#141210"/>',
prod:'<ellipse cx="27" cy="34" rx="19" ry="13" fill="#8fbf3f"/><circle cx="17" cy="20" r="8" fill="#8fbf3f"/><circle cx="36" cy="20" r="8" fill="#8fbf3f"/><circle cx="17" cy="19" r="3.5"/><circle cx="36" cy="19" r="3.5"/><path d="M19 36q8 6 16 0" fill="none" stroke="#2c4a10" stroke-width="2"/><path d="M10 44l-6 7M44 44l6 7" stroke="#8fbf3f" stroke-width="6" stroke-linecap="round"/>'};

/* [key, admin only, icon (unused), colour (unused), title, use, badge, body] */
const CARDS=[
['utr',1,'₹','#ff6058','UTR & Orders','Check the payment, then approve or reject the order',
 ()=>db().from('orders').select('id',{count:'exact',head:true}).in('status',['pending','expired']).not('ref','is',null),
 async()=>{const o=await list('orders');const n=await names(o.map(x=>x.user_id));const open=x=>['pending','expired'].includes(x.status);
  o.sort((a,b)=>(open(b)&&!!b.ref)-(open(a)&&!!a.ref));
  return o.map(x=>item(`<b>${E(x.item)}</b><p>${E(n[x.user_id]||'User')} · should arrive in the bank <b>₹${E(x.pay_amount||x.amount)}</b></p><p>UTR: <b>${E(x.ref||'not added yet')}</b></p><p>#${x.id} · ${E(x.status)} · ${when(x.created_at)}</p>${open(x)?btn('ok','Approve',x.id)+btn('no','Reject',x.id,'agh'):''}`)).join('')||none('No orders.')}],
['wd',1,'','','Withdraw Requests','Pay via UPI first, then tap Mark paid',
 ()=>db().from('withdrawals').select('id',{count:'exact',head:true}).eq('status','pending'),
 async()=>{const w=await list('withdrawals','created_at',100);const n=await names(w.map(x=>x.user_id));
  const rows=await Promise.all(w.map(async x=>({...x,url:(await db().storage.from('withdraw-qr').createSignedUrl(x.qr_path,600)).data?.signedUrl||''})));
  return rows.sort((a,b)=>(b.status=='pending')-(a.status=='pending')).map(x=>item(`<b>₹${E(x.amount)}</b> · ${E(n[x.user_id]||'User')}<p>${E(x.status)} · ${when(x.created_at)}</p>${x.url?`<img src="${E(x.url)}" alt="UPI QR" style="max-width:100%;max-height:220px;border-radius:12px;display:block;margin:8px auto">`:''}${x.status=='pending'?btn('wpaid','Mark paid',x.id)+btn('wrej','Reject',x.id,'agh'):''}`)).join('')||none('No withdraw requests.')}],
['msg',0,'','#ffd400','Messages','Reply to customer tickets and enquiries',
 ()=>db().from('enquiries').select('id',{count:'exact',head:true}).eq('status','new'),
 async()=>{const [t,q]=await Promise.all([list('tickets'),list('enquiries')]);const m=t.length?await run(db().from('ticket_messages').select('*').in('ticket_id',t.map(x=>x.id)).order('created_at')):[];const n=await names([...t,...q].map(x=>x.user_id));
  return (t.map(x=>item(`<b>Ticket #${x.id} · ${E(x.subject)}</b><p>${E(n[x.user_id]||'User')} · ${E(x.status)}</p>${m.filter(y=>y.ticket_id==x.id).map(y=>`<p><b>${y.is_staff?'Staff':'User'}:</b> ${E(y.body)}</p>`).join('')}${area('r','Reply')}${btn('treply','Send',x.id)}${btn('tclose','Close',x.id,'agh')}`)).join('')+q.map(x=>item(`<b>${E(x.item)}</b><p>${E(n[x.user_id]||'User')} · ${E(x.status)} · ${when(x.created_at)}</p><p>${E(x.message)}</p>${x.reply?`<p><b>Reply:</b> ${E(x.reply)}</p>`:''}${area('r','Reply')}${btn('ereply','Send',x.id)}`)).join(''))||none('No messages.')}],
['dm',1,'','','Direct Messages','Moderate chats between users',0,
 async()=>(await run(db().rpc('admin_list_messages'))).map(m=>item(`<b>${E(m.sender_name||'User')} → ${E(m.receiver_name||'User')}</b><p>${E(m.body)}</p><p>${when(m.created_at)}</p>`)).join('')||none('No messages.')],
['staff',1,'','#ffa200','Staff Requests','Approve or reject staff applications',
 ()=>db().from('staff_applications').select('id',{count:'exact',head:true}).eq('status','pending'),
 async()=>(await list('staff_applications')).map(a=>item(`<b>${E(a.full_name)}</b> · ${E(a.status)}<p>${E(a.phone)} · ${E(a.discord_id)}</p><p>Experience: ${E(a.experience)}</p><p>Why: ${E(a.why)}</p>${a.status=='pending'?btn('sok','Approve',a.id)+btn('sno','Reject',a.id,'agh'):''}`)).join('')||none('No applications.')],
['ann',0,'','#2f86f6','Announcements','Send an update with an image to all users',0,
 async()=>item(area('body','Announcement likhein','',3)+inp('file','Image','','file').replace('value=""','accept="image/*"')+btn('aadd','Publish'))+(await list('announcements','created_at',30)).map(a=>item(`<p>${E(a.body)}</p>${a.image_path?`<img src="${E(pub(a.image_path))}" alt="">`:''}<p>${when(a.created_at)}</p>${btn('adel','Delete',a.id,'agh')}`)).join('')],
['slide',0,'▤','#cdb4e6','Slide Posts','Add or remove a post in the category slider',0,
 async()=>item(`<select name="slot" aria-label="Category">${SLOTS.map(s=>`<option>${s}</option>`).join('')}</select>${inp('title','Title')}${inp('price','Price ₹','','number')}${area('details','Details')}${inp('login','Login info (visible to staff only)')}<input name="file" type="file" accept="image/*" aria-label="Image">${btn('padd','Publish')}`)+(await list('slide_posts','created_at',60,'id,slot,title,price,active')).filter(p=>p.active).map(p=>item(`<b>${E(p.title)}</b><p>${E(p.slot)} · ₹${E(p.price)}</p>${btn('pdel','Delete',p.id,'agh')}`)).join('')],
['mstore',1,'','','Manage Store','Store items add, edit, hide ya delete karein. Har item ka post yahin se banega',
 ()=>db().from('store_items').select('id',{count:'exact',head:true}).eq('active',true),
 async()=>{const it=await run(db().from('store_items').select('*').order('sort').order('id',{ascending:false}).limit(200));
  const add=item(`<b>New item</b>`+inp('name','Item name')+inp('category','Category (e.g. Breakfast)')+inp('price','Price ₹','','number')+inp('sort','Sort order (0 = first)','0','number')+area('description','Description')+area('details','Details, one per line: Calories: 240 kcal','',4)+area('post','Post text (shown on the item post)')+'<input name="file" type="file" accept="image/*" aria-label="Image">'+btn('sadd','Add item'));
  return add+it.map(x=>item((x.images[0]?`<img src="${E(pub(x.images[0]))}" alt="" style="width:100%;max-height:160px;object-fit:cover;border-radius:12px">`:'')+`<p>${x.active?'Live':'Hidden'} · ₹${E(x.price)} · ${E(x.category)}</p>`+inp('name','Item name',x.name)+inp('category','Category',x.category)+inp('price','Price ₹',x.price,'number')+inp('sort','Sort order',x.sort,'number')+area('description','Description',x.description||'')+area('details','Details, one per line',detText(x.details),4)+area('post','Post text',x.post_text||'')+'<input name="file" type="file" accept="image/*" aria-label="Replace image">'+btn('ssave','Save changes',x.id)+btn(x.active?'shide':'sshow',x.active?'Hide':'Show',x.id)+btn('sdel','Delete',x.id,'agh'))).join('')}],
['sbanner',1,'','','Store Banners','Banner ads: search ki jagah dikhte hain. Image, title, colour aur link item',
 ()=>db().from('store_banners').select('id',{count:'exact',head:true}).eq('active',true),
 async()=>{const [bn,it]=await Promise.all([run(db().from('store_banners').select('*').order('sort').order('id',{ascending:false}).limit(100)),run(db().from('store_items').select('id,name').order('id',{ascending:false}).limit(300))]);
  const add=item(`<b>New banner</b>`+inp('title','Banner title')+inp('subtitle','Subtitle')+colSel('blue')+itemSel(it,'')+'<input name="file" type="file" accept="image/*" aria-label="Banner image">'+btn('badd','Add banner'));
  return add+bn.map(x=>item((x.image?`<img src="${E(pub(x.image))}" alt="" style="width:100%;max-height:140px;object-fit:cover;border-radius:12px">`:'')+`<p>${x.active?'Live':'Hidden'}</p>`+inp('title','Banner title',x.title)+inp('subtitle','Subtitle',x.subtitle||'')+colSel(x.colour)+itemSel(it,x.item_id)+inp('sort','Sort order',x.sort||0,'number')+'<input name="file" type="file" accept="image/*" aria-label="Replace image">'+btn('bsave','Save changes',x.id)+btn(x.active?'bhide':'bshow',x.active?'Hide':'Show',x.id)+btn('bdel','Delete',x.id,'agh'))).join('')}],
 ['spost',1,'','','Store Posts (Post cards)','Posts store ke home par dikhte hain. Placement UI settings mein badlein',
 ()=>db().from('store_posts').select('id',{count:'exact',head:true}).eq('active',true),
 async()=>{const [ps,it]=await Promise.all([run(db().from('store_posts').select('*').order('sort').order('id',{ascending:false}).limit(100)),run(db().from('store_items').select('id,name').order('id',{ascending:false}).limit(300))]);
  const add=item(`<b>New post</b>`+inp('title','Post title')+area('body','Post text',"",3)+colSel('mist')+itemSel(it,'')+'<input name="file" type="file" accept="image/*" aria-label="Post image">'+btn('qadd','Add post'));
  return add+ps.map(x=>item((x.image?`<img src="${E(pub(x.image))}" alt="" style="width:100%;max-height:140px;object-fit:cover;border-radius:12px">`:'')+`<p>${x.active?'Live':'Hidden'}</p>`+inp('title','Post title',x.title)+area('body','Post text',x.body||'',3)+colSel(x.colour)+itemSel(it,x.item_id)+inp('sort','Sort order',x.sort||0,'number')+'<input name="file" type="file" accept="image/*" aria-label="Replace image">'+btn('qsave','Save changes',x.id)+btn(x.active?'qhide':'qshow',x.active?'Hide':'Show',x.id)+btn('qdel','Delete',x.id,'agh'))).join('')}],
 ['sui',1,'','','Store Look and Layout','Button size, button colour, post placement, banner on/off, grid columns',
 0,
 async()=>{const r=await run(db().from('store_settings').select('value').eq('key','ui').maybeSingle());const v={btn:'m',btnColour:'blue',postPos:'after_banner',bannerOn:'yes',cols:'2',...(r?.value||{})};
  return item(`<b>Button size</b>`+selOpt('btn',[['s','Small'],['m','Medium'],['l','Large']],v.btn,'Button size')+`<b>Button colour</b>`+selOpt('btnColour',[['blue','Accent blue'],['black','Ink black']],v.btnColour,'Button colour')+`<b>Post placement</b>`+selOpt('postPos',[['top','Above banner ads'],['after_banner','Below banner ads'],['bottom','At the bottom of home']],v.postPos,'Post placement')+`<b>Banner ads</b>`+selOpt('bannerOn',[['yes','Show (in place of search)'],['no','Hide']],v.bannerOn,'Banner ads')+`<b>Items per row</b>`+selOpt('cols',[['2','2 per row'],['3','3 per row']],v.cols,'Items per row')+btn('uisave','Save look'))}],
['prod',1,'◈','#ff6058','Products','Add a product, hide or show it',0,
 async()=>{const c=await run(db().from('categories').select('id,name').order('sort'));return item(`<select name="category" aria-label="Category">${c.map(x=>`<option value="${E(x.id)}">${E(x.name)}</option>`).join('')}</select>${inp('name','Name')}${inp('price','Price ₹','','number')}${inp('duration','Duration')}${area('description','Description')}${inp('images','Image URLs (comma separated)')}${btn('radd','Save product')}`)+(await list('products')).map(p=>item(`<b>${E(p.name)}</b><p>₹${E(p.price)} · ${p.active?'active':'hidden'}</p>${btn(p.active?'rhide':'rshow',p.active?'Hide':'Show',p.id,'agh')}`)).join('')}],
['acc',1,'','#ffd400','Accounts','Add account listings and mark them sold',0,
 async()=>item(inp('category','Category (e.g. bgmi)')+inp('title','Title')+inp('price','Price ₹','','number')+inp('login','Login / ID info')+area('details','Details')+inp('images','Image URLs (comma separated)')+btn('ladd','Add account'))+(await list('listings','created_at',100,'id,title,price,sold')).map(l=>item(`<b>${E(l.title)}</b><p>₹${E(l.price)} · ${l.sold?'sold':'available'}</p>${l.sold?'':btn('lsold','Mark sold',l.id)}`)).join('')],
['posts',1,'✎','#ffa200','Store Posts','Write, edit and delete store posts',0,
 async()=>item(inp('title','Title')+area('body','Text')+inp('image','Image URL (optional)')+btn('nadd','Add post'))+(await list('store_posts')).map(p=>item(inp('title','Title',p.title)+area('body','Text',p.body)+btn('nsave','Save',p.id)+btn('ndel','Delete',p.id,'agh'))).join('')],
['code',1,'','#2f86f6','Giveaway Codes','Create giveaway codes and view participants',0,
 async()=>{const p=await run(db().rpc('giveaway_participants'));return item(btn('codes','Create 5 new codes')+'<p class="aout"></p>')+item(`<b>Participants (${p.length})</b>${p.map(x=>`<p>${E(x.participant_username)}</p>`).join('')}`)}],
['site',1,'⚙','#cdb4e6','Site Controls','Change UPI, rules, giveaway and prices',0,
 async()=>{const [pay,ru,rg,gw,pr]=await Promise.all([setting('payment'),setting('rules'),setting('regulations'),setting('giveaway'),run(db().from('price_list').select('name,price').order('name'))]);
  return item(`<b>UPI payment</b>${inp('upi_id','UPI ID',pay.upi_id)}${inp('payee_name','Payee name',pay.payee_name)}${btn('spay','Save')}`)+item(`<b>Rules (one rule per line)</b>${area('items','Rules',(ru.items||[]).join('\n'),5)}${btn('srules','Save','rules')}`)+item(`<b>Regulations</b>${area('items','Regulations',(rg.items||[]).join('\n'),5)}${btn('srules','Save','regulations')}`)+item(`<b>Giveaway</b>${inp('goal','Goal',gw.goal,'number')}${inp('due','Due date',gw.due)}${btn('sgive','Save')}`)+pr.map(p=>item(`<b>${E(p.name)}</b>${inp('price','Price ₹',p.price,'number')}${btn('sprice','Save price',p.name)}`)).join('')}],
['users',1,'','#ff6058','Users','View all accounts, roles and wallet balances',0,
 async()=>(await run(db().from('profiles').select('name,username,role,wallet,phone,discord_id').limit(500))).map(u=>item(`<b>${E(u.name||u.username)}</b> · ${E(u.role)}<p>@${E(u.username)} · Wallet ₹${E(u.wallet)}</p><p>${E([u.phone,u.discord_id].filter(Boolean).join(' · '))}</p>`)).join('')],
['log',1,'','#ffd400','Activity','What happened in the store, all events in one place',0,
 async()=>(await list('admin_events','created_at',50)).map(e=>item(`<b>${E(e.title)}</b><p>${E(e.body)}</p><p>${when(e.created_at)}</p>`)).join('')||none('No events.')]
];
const up=(t,v,id,col='id')=>run(db().from(t).update(v).eq(col,id));
const del=(t,id)=>run(db().from(t).delete().eq('id',id));
const sure=b=>{if(b.dataset.sure)return true;b.dataset.sure=1;b.textContent='Are you sure? Tap again';return false};
const ACT={
 badd:async v=>{need(v.title);const img=await upload(v.file);await run(db().from('store_banners').insert({title:v.title,subtitle:v.subtitle||null,colour:v.colour||'blue',item_id:v.item?+v.item:null,image:img,sort:0,active:true}))},
 bsave:async(v,id)=>{need(v.title);const p={title:v.title,subtitle:v.subtitle||null,colour:v.colour||'blue',item_id:v.item?+v.item:null,sort:num(v.sort||0)};const img=await upload(v.file);if(img)p.image=img;await run(db().from('store_banners').update(p).eq('id',+id))},
 bdel:async(v,id,b)=>{if(!sure(b))return false;await del('store_banners',+id)},
 bhide:(v,id)=>up('store_banners',{active:false},id),
 bshow:(v,id)=>up('store_banners',{active:true},id),
 qadd:async v=>{need(v.title);const img=await upload(v.file);await run(db().from('store_posts').insert({title:v.title,body:v.body||null,colour:v.colour||'violet',item_id:v.item?+v.item:null,image:img,sort:0,active:true}))},
 qsave:async(v,id)=>{need(v.title);const p={title:v.title,body:v.body||null,colour:v.colour||'violet',item_id:v.item?+v.item:null,sort:num(v.sort||0)};const img=await upload(v.file);if(img)p.image=img;await run(db().from('store_posts').update(p).eq('id',+id))},
 qdel:async(v,id,b)=>{if(!sure(b))return false;await del('store_posts',+id)},
 qhide:(v,id)=>up('store_posts',{active:false},id),
 qshow:(v,id)=>up('store_posts',{active:true},id),
 uisave:async v=>{await run(db().from('store_settings').upsert({key:'ui',value:{btn:v.btn,btnColour:v.btnColour,postPos:v.postPos,bannerOn:v.bannerOn,cols:v.cols},updated_at:new Date().toISOString()}))},
 sadd:async v=>{need(v.name,v.price);const img=await upload(v.file);await run(db().from('store_items').insert({name:v.name,category:v.category||'Other',price:num(v.price),description:v.description||null,details:parseDetails(v.details),post_text:v.post||null,images:img?[img]:[],sort:num(v.sort||0),active:true}))},
 ssave:async(v,id)=>{need(v.name,v.price);const p={name:v.name,category:v.category||'Other',price:num(v.price),description:v.description||null,details:parseDetails(v.details),post_text:v.post||null,sort:num(v.sort||0),updated_at:new Date().toISOString()};const img=await upload(v.file);if(img)p.images=[img];await run(db().from('store_items').update(p).eq('id',+id))},
 sdel:async(v,id,b)=>{if(!sure(b))return false;await del('store_items',+id)},
 shide:(v,id)=>up('store_items',{active:false},id),
 sshow:(v,id)=>up('store_items',{active:true},id),
 wpaid:async(v,id,b)=>{if(!sure(b))return false;await run(db().rpc('admin_review_withdraw',{p_id:+id,p_paid:true}))},
 wrej:async(v,id,b)=>{if(!sure(b))return false;await run(db().rpc('admin_review_withdraw',{p_id:+id,p_paid:false}))},
 ok:async(v,id,b)=>{if(!sure(b))return false;const r=await run(db().rpc('admin_review_order',{p_id:+id,p_approve:true}));if(r!='ok')throw new Error('This order is no longer pending')},
 no:async(v,id,b)=>{if(!sure(b))return false;const r=await run(db().rpc('admin_review_order',{p_id:+id,p_approve:false}));if(r!='ok')throw new Error('This order is no longer pending')},
 treply:async(v,id)=>{need(v.r);await run(db().from('ticket_messages').insert({ticket_id:+id,user_id:me,body:v.r,is_staff:true}))},
 tclose:(v,id)=>up('tickets',{status:'closed'},+id),
 ereply:async(v,id)=>{need(v.r);await up('enquiries',{reply:v.r,status:'replied'},+id)},
 sok:(v,id)=>run(db().rpc('review_staff_app',{p_id:+id,p_approve:true})),
 sno:(v,id)=>run(db().rpc('review_staff_app',{p_id:+id,p_approve:false})),
 aadd:async v=>{need(v.body||v.file);await run(db().from('announcements').insert({body:v.body,image_path:await upload(v.file)}))},
 adel:async(v,id,b)=>{if(!sure(b))return false;await del('announcements',+id)},
 padd:async v=>{need(v.title);await run(db().rpc('slide_post_save',{p_id:null,p_slot:v.slot,p_title:v.title,p_price:v.price?num(v.price):null,p_details:v.details||null,p_login:v.login||null,p_image:await upload(v.file)}))},
 pdel:async(v,id,b)=>{if(!sure(b))return false;await run(db().rpc('slide_post_hide',{p_id:+id}))},
 radd:async v=>{need(v.name);await run(db().from('products').insert({category:v.category,name:v.name,price:num(v.price),duration:v.duration,description:v.description,images:urls(v.images),active:true}))},
 rhide:(v,id)=>up('products',{active:false},id),rshow:(v,id)=>up('products',{active:true},id),
 ladd:async v=>{need(v.title,v.category);await run(db().from('listings').insert({category:v.category,title:v.title,price:num(v.price),login:v.login,details:v.details,images:urls(v.images),sold:false}))},
 lsold:(v,id)=>up('listings',{sold:true},id),
 nadd:async v=>{need(v.title);await run(db().from('store_posts').insert({title:v.title,body:v.body,image:v.image||null}))},
 nsave:async(v,id)=>{need(v.title);await up('store_posts',{title:v.title,body:v.body},+id)},
 ndel:async(v,id,b)=>{if(!sure(b))return false;await del('store_posts',+id)},
 codes:async(v,id,b)=>{const c=await run(db().rpc('admin_make_codes',{p_count:5}));$('.aout',b.closest('.ait')).textContent=c.join('  ');return false},
 spay:v=>{need(v.upi_id);return saveSetting('payment',{method:'upi',upi_id:v.upi_id,payee_name:v.payee_name})},
 srules:(v,key)=>saveSetting(key,{items:v.items.split('\n').map(x=>x.trim()).filter(Boolean)}),
 sgive:async v=>saveSetting('giveaway',{...await setting('giveaway'),goal:num(v.goal),due:v.due}),
 sprice:(v,name)=>up('price_list',{price:num(v.price)},name,'name')
};
const fill=async k=>{const card=CARDS.find(c=>c[0]==k.dataset.k),box=$('.ain',k);if(!box.innerHTML)box.innerHTML=item('Loading…');
 try{box.innerHTML=await card[7]()}catch(e){box.innerHTML=item('Could not load: '+E(e.message)+btn('retry','Retry'))}};
const badges=x=>x.querySelectorAll('.ak').forEach(async k=>{const c=CARDS.find(c=>c[0]==k.dataset.k);if(!c[6])return;const r=await c[6]();$('u',k).textContent=r.count||'';$('em',k).textContent=r.count?r.count+' pending':'all clear'});
const close=()=>{$('#ad45')?.remove();document.body.classList.remove('ad')};
const open=()=>{if($('#ad45'))return;const mine=CARDS.filter(c=>role=='admin'||!c[1]);
 if(!$('#ad-font'))document.head.insertAdjacentHTML('beforeend','<link id="ad-font" rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;700&display=swap">');
 const x=make(`<div id="ad45"><header><h1>${role=='admin'?'Admin':'Staff'}</h1><span>${mine.length} panels</span><button data-a="refresh" aria-label="Refresh">${ic('M4 7h16M7 12h10M10 17h4')}</button></header>${mine.map((c,i)=>`<section class="ak adc${i%5}" data-k="${c[0]}" style="--n:${i};--z:${mine.length-i}"><button class="ahd" aria-expanded="false"><i>${ic(ICON[c[0]])}</i><span><b>${c[4]}</b><em>tap to open</em><small>${c[5]}</small></span><u></u></button>${DOODLE[c[0]]?`<svg class="stk" viewBox="0 0 54 54">${DOODLE[c[0]]}</svg>`:''}<div class="awr"><div><div class="ain"></div></div></div></section>`).join('')}<span class="amsg" role="status"></span></div>`);
 document.body.classList.add('ad');badges(x);let tm;const say=m=>{$('.amsg',x).textContent=m;clearTimeout(tm);tm=setTimeout(()=>$('.amsg',x).textContent='',3500)};
 x.onclick=async e=>{const h=e.target.closest('.ahd');
  if(h){const k=h.parentNode,on=!k.classList.contains('on');x.querySelectorAll('.ak').forEach(n=>{n.classList.remove('on');$('.ahd',n).setAttribute('aria-expanded','false')});if(on){k.classList.add('on');h.setAttribute('aria-expanded','true');await fill(k);setTimeout(()=>k.scrollIntoView({behavior:calm?'auto':'smooth',block:'start'}),200)}return}
  const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a,k=b.closest('.ak');
  if(a=='refresh'){badges(x);const o=$('.ak.on',x);return o&&fill(o)}
  if(a=='retry')return fill(k);
  b.disabled=true;try{if(await ACT[a](vals(b),b.dataset.id,b)!==false){say('Done');await fill(k);badges(x)}}catch(err){say(err.message)}b.disabled=false};
};
const start=async()=>{if($('#ad45'))return;const u=(await db().auth.getSession()).data.session?.user;me=u?.id||'';
 role=u?(await db().from('profiles').select('role').eq('id',u.id).single()).data?.role||'':'';
 if(role=='admin'||role=='management')open()};
$('#vgx-vn').addEventListener('click',e=>{const b=e.target.closest('button');if(b&&b.dataset.t!='Admin')close()});
window.vgCards={open:start};
})();
