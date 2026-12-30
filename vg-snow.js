/* snow (web app, every screen; touch pushes it). Snow rests on card tops, folder back edges, inside folder pockets,
   the bottom bar and the header buttons. Shake the phone and it comes down faster. */
(()=>{
if(!document.documentElement.classList.contains('vapp')||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const va=document.getElementById('vgx-va');if(!va)return;
const cv=document.createElement('canvas');cv.id='vgx-snow';cv.setAttribute('aria-hidden','true');cv.style.zIndex=2147483000;document.body.append(cv);
const g=cv.getContext('2d'),TAU=Math.PI*2,rnd=(a,b)=>a+Math.random()*(b-a);
let W=0,H=0,D=1,MAXF=80;
const fit=()=>{D=Math.min(1.25,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*D;cv.height=H*D;cv.style.width=W+'px';cv.style.height=H+'px'};
fit();addEventListener('resize',fit);

/* flake textures, drawn once: soft flake, fluffy clump, six-arm crystal */
const sprite=draw=>{const c=document.createElement('canvas');c.width=c.height=48;const x=c.getContext('2d');x.translate(24,24);draw(x);return c};
const ball=(x,px,py,r)=>{const q=x.createRadialGradient(px-r*.3,py-r*.3,0,px,py,r);q.addColorStop(0,'#fff');q.addColorStop(.55,'#f6f9ff');q.addColorStop(.82,'#a9b8d4cc');q.addColorStop(1,'#a9b8d400');x.fillStyle=q;x.beginPath();x.arc(px,py,r,0,TAU);x.fill()};
const SPR=[
 sprite(x=>ball(x,0,0,22)),
 sprite(x=>{ball(x,0,0,15);[[-10,-5],[9,-8],[11,7],[-6,11],[0,-12]].forEach(p=>ball(x,p[0],p[1],9))}),
 sprite(x=>{x.lineCap='round';for(const [col,w] of [['#8fa3c8',6],['#fff',2.6]]){x.strokeStyle=col;x.lineWidth=w;for(let i=0;i<6;i++){x.save();x.rotate(i*TAU/6);x.beginPath();x.moveTo(0,0);x.lineTo(0,-20);x.moveTo(0,-11);x.lineTo(-6,-17);x.moveTo(0,-11);x.lineTo(6,-17);x.stroke();x.restore()}}ball(x,0,0,6)})];
/* grainy texture for settled snow */
const tile=document.createElement('canvas');tile.width=tile.height=64;{const x=tile.getContext('2d');x.fillStyle='#f7faff';x.fillRect(0,0,64,64);
 for(let i=0;i<420;i++){x.fillStyle=['#ffffff','#dbe5f6','#c6d3ea','#ffffff'][i&3];x.beginPath();x.arc(rnd(0,64),rnd(0,64),rnd(.5,1.7),0,TAU);x.fill()}}
const grain=g.createPattern(tile,'repeat');

/* ---- surfaces ---- */
const round=(w,rad)=>x=>{const d=Math.min(x,w-x);return d>=rad?0:rad-Math.sqrt(Math.max(0,rad*rad-(rad-d)**2))};
/* outlines copied from the folder clip paths: u = 0..1 across, result = 0..1 down */
const line=pts=>u=>{if(u<pts[0][0]||u>pts[pts.length-1][0])return null;for(let i=1;i<pts.length;i++)if(u<=pts[i][0]){const [a,b]=pts[i-1],[c,d]=pts[i];return b+(d-b)*(u-a)/(c-a||1)}};
const POCKET=line([[.015,.07],[.08,0],[.36,0],[.44,.09],[.52,.17],[.93,.17],[.985,.22]]);
const BACK=line([[.01,.17],[.07,.13],[.52,.13],[.6,.04],[.67,0],[.93,0],[.99,.06]]);
const piles=new WeakMap();let list=[],listAt=-1e9;
const collect=()=>{const out=[];const add=(el,type,max,z)=>{let m=piles.get(el);if(!m)piles.set(el,m={});let p=m[type];
  if(!p){const n=Math.max(8,Math.round(el.offsetWidth/4));if(!el.offsetWidth)return;p=m[type]={h:new Float32Array(n),el,type};for(let i=0;i<n;i++)p.h[i]=max*.2*Math.random()}p.max=max;p.z=z;out.push(p)};
 document.querySelectorAll('#vgx-vl .c').forEach(e=>add(e,'card',15,0));
 document.querySelectorAll('#vgx-fd .fd').forEach(e=>{const b=e.querySelector('.bk'),s=e.querySelector('.sheet'),f=e.querySelector('.fr');
  if(b)add(b,'back',11,100);if(s&&s.offsetWidth)add(s,'sheet',9,101);if(f)add(f,'pocket',24,102)});
 document.querySelectorAll('#vgx-vn').forEach(e=>add(e,'bar',14,1000));
 document.querySelectorAll('#vgx-vh>button,#vgx-vh b img').forEach(e=>add(e,'btn',10,1000));
 list=out};

/* measure every surface and work out which columns are really visible */
const measure=()=>{const fd=document.getElementById('vgx-fd'),sh=document.getElementById('vgx-sh'),peel=window.vgPeel;
 const fdTop=fd?fd.getBoundingClientRect().top:1e9,shr=peel&&sh?sh.getBoundingClientRect():null;
 for(const p of list){const r=p.el.getBoundingClientRect();p.moved=p.r?Math.abs(r.top-p.r.top):0;p.r=r;p.on=r.width>0&&r.bottom>0&&r.top<H+40;
  if(p.type=='btn'&&p.el.closest('#vgx-vh.dk'))p.on=false;
  if(p.type=='card'){p.z=+p.el.style.zIndex||0;if(+p.el.style.opacity<.55)p.on=false}}
 const cards=list.filter(p=>p.type=='card'&&p.on);
 for(const p of list){if(!p.on)continue;const r=p.r,n=p.h.length,w=r.width/n;
  const rr=p.type=='card'?round(r.width,22):p.type=='bar'?round(r.width,r.height/2):p.type=='btn'?round(r.width,r.height/2):p.type=='sheet'?round(r.width,12):null;
  if(!p.y||p.y.length!=n){p.y=new Float32Array(n);p.see=new Uint8Array(n)}
  for(let i=0;i<n;i++){const x=(i+.5)*w;let y;
   if(rr)y=r.top+rr(x);else{const v=(p.type=='pocket'?POCKET:BACK)(x/r.width);if(v==null){p.see[i]=0;continue}y=r.top+v*r.height}
   p.y[i]=y;let see=y>4&&y<H;const X=r.left+x;
   if(see&&p.type=='card'){if(y>fdTop)see=false;else for(const q of cards){const s=q.r;if(q!==p&&q.z>p.z&&X>s.left+6&&X<s.right-6&&y>s.top+3&&y<s.bottom){see=false;break}}}
   if(see&&shr&&p.z>=100&&p.z<1000){if((peel.W-(X-shr.left))/peel.a+(peel.H-(y-shr.top))/peel.b<2)see=false}
   p.see[i]=see?1:0}}};

/* ---- falling flakes ---- */
const air=[];let boost=1;
const spawn=(y,burst)=>{const z=Math.random(),k=Math.random();air.push({x:rnd(-20,W+20),y:y??-12,z,vx:0,vy:34+z*70,r:1.6+z*z*4.2,s:k<.6?0:k<.85?1:2,a:rnd(0,TAU),spin:rnd(-1.4,1.4),ph:rnd(0,TAU),skip:null})};
for(let i=0;i<30;i++)spawn(rnd(0,innerHeight));
const deposit=(p,i,amt)=>{const n=p.h.length;for(let d=-3;d<=3;d++){const m=i+d;if(m<0||m>=n)continue;const edge=Math.min(1,(Math.min(m,n-1-m)+1.5)/6);p.h[m]=Math.min(p.max*edge,p.h[m]+amt*(1-Math.abs(d)/4))}};
const shed=(p,i)=>{const h=p.h[i];if(h<3||!p.see[i]||air.length>MAXF+70)return;const cut=h*.55;p.h[i]-=cut;air.push({x:p.r.left+(i+.5)*p.r.width/p.h.length,y:p.y[i]-h,z:1,vx:rnd(-35,35),vy:rnd(20,70),r:1.5+cut*.3,s:1,a:0,spin:rnd(-3,3),ph:0,fall:1})};

/* ---- shake ---- */
let prev=null,shakeAt=0;
const onMotion=e=>{const a=e.accelerationIncludingGravity;if(!a||a.x==null)return;
 if(prev){const jolt=Math.abs(a.x-prev[0])+Math.abs(a.y-prev[1])+Math.abs(a.z-prev[2]);
  if(jolt>11){boost=Math.min(4,boost+jolt/14);const now=performance.now();if(now-shakeAt>180){shakeAt=now;for(const p of list)if(p.on)for(let k=0;k<5;k++)shed(p,Math.random()*p.h.length|0)}}}
 prev=[a.x,a.y,a.z]};
if(window.DeviceMotionEvent){
 if(typeof DeviceMotionEvent.requestPermission=='function')addEventListener('click',()=>DeviceMotionEvent.requestPermission().then(s=>{if(s=='granted')addEventListener('devicemotion',onMotion)}).catch(()=>{}),{once:true});
 else addEventListener('devicemotion',onMotion)}

/* scrolling drags the flakes along, nearer ones more */
let sc=va.scrollTop;

const covered=()=>va.classList.contains('off')||document.querySelector('#vgp,#ad45,#vgx-pl,#vgx-me,#vgx-pk,#vgx-soon,#vgx-an.on,#vgx-vs.on,.wf,.wdet,.axm:not([hidden])');
/* finger / mouse pushes flakes away and knocks settled snow loose */
const touch=(x,y)=>{for(const f of air){const dx=f.x-x,dy=f.y-y,d=Math.hypot(dx,dy)||1;if(d<90){const k=(90-d)/90;f.x+=dx/d*k*26;f.y+=dy/d*k*26;f.vx+=dx/d*k*220;f.vy+=dy/d*k*160}}
 for(const p of list){if(!p.on||!p.y)continue;const n=p.h.length,w=p.r.width/n;let cut=0;for(let c=0;c<n;c++){if(!p.see[c]||Math.abs(p.r.left+(c+.5)*w-x)>48||y-p.y[c]<-60||y-p.y[c]>40)continue;if(p.h[c]>3&&++cut%3==0)shed(p,c);p.h[c]=0}}};
/* scrolling sweeps the settled snow off; it starts settling again a moment later */
let calmUntil=0;const lastTop=new WeakMap();
addEventListener('scroll',e=>{const el=e.target===document?document.scrollingElement:e.target,was=lastTop.get(el)||0,d=el.scrollTop-was;lastTop.set(el,el.scrollTop);if(!d)return;
 calmUntil=performance.now()+1200;const keep=Math.max(0,1-Math.abs(d)/60);
 for(const p of list){if(p.on&&p.y)for(let c=2;c<p.h.length;c+=9)if(Math.random()<.4)shed(p,c);for(let c=0;c<p.h.length;c++)p.h[c]*=keep}
 for(const f of air){f.vy-=d*2;f.vx+=(Math.random()-.5)*Math.abs(d)*3}},{capture:true,passive:true});
for(const ev of ['pointerdown','pointermove'])addEventListener(ev,e=>touch(e.clientX,e.clientY),{capture:true,passive:true});
addEventListener('touchmove',e=>{const t=e.touches[0];touch(t.clientX,t.clientY)},{capture:true,passive:true});
let last=0,slow=0;
const frame=t=>{requestAnimationFrame(frame);
 const real=(t-last)/1000||.016,dt=Math.min(.05,real);last=t;
 if(document.querySelector('#vin:not(.morph),#vgsub,#sx.on'))return;
 const inner=!!covered(),cap=MAXF*(inner?.4:1);
 slow=real>.024?slow+1:Math.max(0,slow-1);if(slow>40&&MAXF>30){MAXF-=20;slow=0}   /* weak phone: fewer flakes */
 if(t-listAt>600){listAt=t;collect()}
 measure();if(inner){for(const p of list)p.on=false;if(air.length>cap)air.splice(0,2)}
 const ds=va.scrollTop-sc;sc=va.scrollTop;
 boost=1+(boost-1)*Math.exp(-.8*dt);
 for(let c=0;c<3&&air.length<cap*Math.min(1.5,.6+boost*.4);c++)if(Math.random()<.5*boost)spawn();
 const wind=Math.sin(t/4200)*14+4;
 g.setTransform(D,0,0,D,0,0);g.clearRect(0,0,W,H);
 /* settled snow */
 for(const p of list){if(!p.on)continue;if(p.moved>22)for(let k=0;k<3;k++)shed(p,Math.random()*p.h.length|0);
  const n=p.h.length,w=p.r.width/n,L=p.r.left,ok=i=>p.see[i]&&p.h[i]>.5,sink=p.type=='pocket'?7:2.5;
  for(let i=0;i<n;){if(!ok(i)){i++;continue}let k=i;while(k<n&&ok(k))k++;
   const X=m=>L+(m+.5)*w,oy=p.r.top;
   const top=()=>{g.moveTo(X(i)-w,p.y[i]+1);for(let m=i;m<k;m++){const bump=Math.sin(m*1.7)*.8,ny=m+1<k?p.y[m+1]-p.h[m+1]:p.y[k-1]+1;g.quadraticCurveTo(X(m),p.y[m]-p.h[m]-bump,(X(m)+X(m+1))/2,(p.y[m]-p.h[m]+ny)/2)}};
   g.save();
   g.beginPath();top();for(let m=k-1;m>=i;m--)g.lineTo(X(m),p.y[m]+sink);g.closePath();
   grain.setTransform(new DOMMatrix([1,0,0,1,L,oy]));g.fillStyle=grain;g.fill();
   g.beginPath();top();g.strokeStyle='#9fb1d0';g.lineWidth=1;g.stroke();
   /* lower edge: soft shade, and for a pocket the folder lip in front of the snow */
   g.beginPath();g.moveTo(X(i),p.y[i]+sink);for(let m=i+1;m<k;m++)g.lineTo(X(m),p.y[m]+sink);
   g.strokeStyle=p.type=='pocket'?'#6d7fa6aa':'#8b9cc066';g.lineWidth=p.type=='pocket'?2:1.2;g.stroke();g.restore();i=k}}
 /* flakes */
 for(let i=air.length-1;i>=0;i--){const f=air[i],py=f.y;
  if(f.fall)f.vy+=420*dt;else{f.ph+=dt*1.7;f.vx+=(Math.sin(f.ph)*16+wind*(.5+f.z)*boost-f.vx)*dt*2;f.vy+=((34+f.z*70)*boost-f.vy)*dt*3}
  f.x+=f.vx*dt;f.y+=f.vy*dt-ds*f.z*.3;f.a+=f.spin*dt;
  let gone=f.y>H+12||f.x<-40||f.x>W+40||f.y<-60;
  if(!gone&&!f.fall&&t>calmUntil&&f.z>.25&&f.y>py)for(const p of list){if(!p.on||p===f.skip)continue;const c=Math.floor((f.x-p.r.left)/p.r.width*p.h.length);if(c<0||c>=p.h.length||!p.see[c])continue;
   const top=p.y[c]-p.h[c];if(py<top&&f.y>=top){
    /* some drift past a thin edge and settle lower: into the pocket or on the next card */
    const pass=p.type=='back'?.6:p.type=='sheet'?.5:p.type=='card'?.3:0;
    if(Math.random()<pass){f.skip=p;continue}
    deposit(p,c,f.r*.5);gone=true;break}}
  if(gone){air.splice(i,1);continue}
  const d=f.r*(f.s==2?3.6:3);g.globalAlpha=f.fall?1:.65+f.z*.35;
  if(f.s==2){const co=Math.cos(f.a)*D,si=Math.sin(f.a)*D;g.setTransform(co,si,-si,co,f.x*D,f.y*D);g.drawImage(SPR[2],-d/2,-d/2,d,d);g.setTransform(D,0,0,D,0,0)}
  else g.drawImage(SPR[f.s],f.x-d/2,f.y-d/2,d,d);
  g.globalAlpha=1}
};
requestAnimationFrame(frame);
})();
