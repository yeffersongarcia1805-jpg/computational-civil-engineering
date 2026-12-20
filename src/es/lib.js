const $=i=>document.getElementById(i);
let RM=false;/* las animaciones siempre corren; cada escena tiene su botón de pausa */
const NS='http://www.w3.org/2000/svg';
const ICONS={
 msg:'<path d="M4 5h16v11H9l-5 4z"/>',
 split:'<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="5" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.5 12H12l3.5-6M12 12l3.5 6"/>',
 gauge:'<path d="M4 17a8 8 0 1 1 16 0"/><path d="M12 17l4-6"/>',
 cpu:'<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
 check:'<path d="M4 12l5 5L20 6"/>',
 list:'<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/>',
 phone:'<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
 cloud:'<path d="M7 18a4 4 0 0 1 0-8 6 6 0 0 1 11.5 1.5A3.5 3.5 0 0 1 18 18z"/>',
 chart:'<path d="M4 20V4M4 20h16"/><path d="M8 15l3-4 3 2 5-6"/>',
 users:'<circle cx="9" cy="8" r="3.2"/><path d="M3 20a6 6 0 0 1 12 0"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14a5 5 0 0 1 5 5"/>',
 offline:'<path d="M2 8.5a15 15 0 0 1 20 0M5.5 12a10 10 0 0 1 13 0M9 15.5a5 5 0 0 1 6 0"/><circle cx="12" cy="19" r="1"/><path d="M3 3l18 18"/>',
 book:'<path d="M4 4h6a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4zM20 4h-6a3 3 0 0 0-3 3"/><path d="M20 4v14h-7"/>',
 mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
 ear:'<path d="M7 9a5 5 0 0 1 10 0c0 3-3 4-3 7a3 3 0 0 1-6 0"/><path d="M10 9a2 2 0 0 1 4 0"/>',
 pencil:'<path d="M4 20l4-1 11-11-3-3L5 16z"/>',
 cards:'<rect x="3" y="7" width="13" height="13" rx="2"/><path d="M8 4h11a2 2 0 0 1 2 2v11"/>',
 file:'<path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6"/>',
 scan:'<path d="M3 8V4h4M17 4h4v4M21 16v4h-4M7 20H3v-4"/><path d="M7 12h10"/>',
 md:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 15V9l3 3 3-3v6M16 9v6M14 13l2 2 2-2"/>',
 post:'<path d="M4 4l16 16M20 4L4 20"/>',
 git:'<circle cx="6" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="9" r="2.5"/><path d="M6 8.5v7M18 11.5c0 4-6 3-10 5"/>',
 star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
 eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
 brain:'<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 1V5a2 2 0 0 0-3-1zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 1"/>',
 layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
 bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
 lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
 cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
 target:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1"/>',
 plug:'<path d="M9 2v5M15 2v5M6 7h12v4a6 6 0 0 1-12 0zM12 17v5"/>',
 globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>'
};
const icon=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]||''}</svg>`;
/* tema para 3D: cada página lo cambia con Object.assign(TH,{...}) */
const TH={acc:'#e4572e',accHex:0xe4572e,sub:'#ff9b78',grid1:0x4a3a33,grid2:0x2a2e33,star:0x9aa0a8,ped:0x2b3036,ink:'#f4f3ef',font:'Inter'};
/* utilidades de animación */
const ease=t=>1-Math.pow(1-t,3);
function tween(ms,fn){return new Promise(res=>{if(RM||ms<=0){fn(1);res();return}const t0=performance.now();const st=now=>{const u=Math.max(0,Math.min(1,(now-t0)/ms));fn(ease(u));if(u<1)requestAnimationFrame(st);else res()};requestAnimationFrame(st)})}
const lerp=(a,b,u)=>a+(b-a)*u;
function onView(el,fn,once=true){if(!('IntersectionObserver' in window)){fn();return}const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){fn();if(once)io.disconnect()}}),{threshold:0,rootMargin:'0px 0px -12% 0px'});io.observe(el)}
function reveal(root=document){root.querySelectorAll('.rv').forEach(el=>{if(RM){el.classList.add('in');return}onView(el,()=>el.classList.add('in'))})}
function countUp(el,to,ms=1400,fmt=v=>Math.round(v)){tween(ms,u=>el.textContent=fmt(to*u))}
function drawLine(p,ms=1200){if(RM)return;const L=p.getTotalLength?p.getTotalLength():0;if(!L)return;p.style.strokeDasharray=L;p.style.strokeDashoffset=L;tween(ms,u=>p.style.strokeDashoffset=L*(1-u)).then(()=>{p.style.strokeDasharray='';p.style.strokeDashoffset=''})}
/* globo de ayuda para los gráficos */
const TIP=document.createElement('div');TIP.className='tip';document.body.appendChild(TIP);
function tip(el,html){const mv=e=>{TIP.innerHTML=typeof html==='function'?html(e):html;TIP.classList.add('on');const x=Math.min(innerWidth-TIP.offsetWidth-8,e.clientX+14);TIP.style.left=x+'px';TIP.style.top=(e.clientY-TIP.offsetHeight-12)+'px'};el.addEventListener('pointerenter',mv);el.addEventListener('pointermove',mv);el.addEventListener('pointerleave',()=>TIP.classList.remove('on'))}
function idea(el,blocks,goals,figTitle){el.innerHTML=`<div class="idea"><div class="tx">${blocks.map(([t,d],i)=>`<article><span class="no">${String(i+1).padStart(2,'0')}</span><div><h3>${t}</h3><p>${d}</p></div></article>`).join('')}</div><div class="fig panel"><div class="ph"><h3>${figTitle||'Míralo en acción'}</h3></div><div id="${el.id}F"></div></div></div>`+(goals?`<h3 class="gh">Qué quiero lograr</h3><div class="goals">${goals.map(([t,d])=>`<div><b>${t}</b><span>${d}</span></div>`).join('')}</div>`:'')}
function steps(el,rows){el.innerHTML=rows.map(([k,lab,expr,val,tone])=>`<div class="srow${tone?' '+tone:''}"><span class="k">${k}</span><span class="l">${lab}</span><span class="e">${expr}</span><b class="v">${val}</b></div>`).join('')}
function cards(el,list){el.innerHTML=list.map(([ic,t,d],i)=>`<article class="card"><span class="no">${String(i+1).padStart(2,'0')}</span><h3>${t}</h3><p>${d}</p></article>`).join('')}
const CHK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12l5 5L19 7"/></svg>';
function summary(el,[p,s,r],keys,stack){el.innerHTML=[['El problema',p],['La solución',s],['El resultado',r]].map(([lb,[t,d]],i)=>`<article class="${i===2?'res':''}"><span class="lbl">${lb}</span><h3>${t}</h3><p>${d}</p></article>`).join('');
  const k=$('keys'),st=$('stack');if(st)st.remove();
  if(k)k.outerHTML=`<div class="ficha"><div><h4>Lo principal</h4><div class="keys">${(keys||[]).map(x=>`<div>${x}</div>`).join('')}</div></div><div><h4>Hecho con</h4><div class="stack">${(stack||[]).map(x=>`<span>${x}</span>`).join('')}</div></div></div>`}
function stats(el,list){el.innerHTML=list.map(([b,s])=>`<div class="stat"><b>${b}</b><span>${s}</span></div>`).join('');
  [...el.children].forEach((d,i)=>{const b=d.querySelector('b'),m=/^(\D*)(\d+)(\D*)$/.exec(list[i][0]);if(m&&!RM)onView(d,()=>{const [,a,n,z]=m;countUp(b,+n,1200,v=>a+Math.round(v)+z)})})}
/* barra superior: secciones y progreso de lectura */
function topbar(){const tl=$('tl');document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>{const s=$(b.dataset.go);if(s)s.scrollIntoView({behavior:RM?'auto':'smooth'})}));
  const pr=$('prog');const upd=()=>{const h=document.documentElement,m=h.scrollHeight-innerHeight;if(pr)pr.style.transform=`scaleX(${m>0?h.scrollTop/m:0})`;
    if(tl){let on=null;tl.querySelectorAll('button').forEach(b=>{const s=$(b.dataset.go);if(s&&s.getBoundingClientRect().top<innerHeight*.4)on=b});tl.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b===on))}};
  addEventListener('scroll',upd,{passive:true});upd()}
/* flujo paso a paso: avanza solo mientras se ve, con controles */
function flow(el,det,steps,dur=5200){
  el.innerHTML=steps.map(([ic,lb],i)=>`<button class="st" data-i="${i}"><span class="dot">${icon(ic)}</span><span><span class="n">PASO ${String(i+1).padStart(2,'0')}</span><span class="lb">${lb}</span></span></button>`).join('');
  det.innerHTML=`<div class="fbody"></div><div class="fbar"><i></i></div><div class="fctl"><button class="btn sm" data-a="-1" aria-label="Paso anterior">←</button><button class="btn sm" data-a="p">Pausar</button><button class="btn sm" data-a="1" aria-label="Paso siguiente">→</button></div>`;
  const body=det.querySelector('.fbody'),bar=det.querySelector('.fbar i'),pb=det.querySelector('[data-a=p]');
  let cur=0,play=!RM,vis=false,timer=null;
  bar.parentElement.style.setProperty('--dur',dur+'ms');
  const sched=()=>{clearTimeout(timer);bar.classList.remove('run');void bar.offsetWidth;if(play&&vis){bar.classList.add('run');timer=setTimeout(()=>show((cur+1)%steps.length),dur)}};
  const show=i=>{cur=i;[...el.children].forEach((b,k)=>{b.classList.toggle('on',k===i);b.classList.toggle('done',k<i)});
    body.innerHTML=`<div class="fade"><div class="fbig"><span class="bi">${icon(steps[i][0])}</span><div><span class="fstep">Paso ${i+1} de ${steps.length}</span><h3>${steps[i][1]}</h3></div></div><p style="margin-top:14px">${steps[i][2]}</p></div>`;sched()};
  [...el.children].forEach((b,k)=>b.addEventListener('click',()=>show(k)));
  det.querySelectorAll('[data-a]').forEach(b=>b.addEventListener('click',()=>{const a=b.dataset.a;if(a==='p'){play=!play;pb.textContent=play?'Pausar':'Seguir';sched()}else show((cur+(+a)+steps.length)%steps.length)}));
  if(RM){play=false;pb.textContent='Seguir'}
  if('IntersectionObserver' in window)new IntersectionObserver(es=>{vis=es[0].isIntersecting;sched()},{threshold:.3}).observe(el);
  show(0);
}
function svgEl(tag,attrs,parent){const e=document.createElementNS(NS,tag);for(const k in attrs)e.setAttribute(k,attrs[k]);if(parent)parent.appendChild(e);return e}
function svgText(p,x,y,txt,a={}){const t=svgEl('text',Object.assign({x,y},a),p);t.textContent=txt;return t}

/* ---------- 3D ---------- */
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
const C=c=>new THREE.Color(c).convertSRGBToLinear();
const STD=(c,o={})=>{const m=new THREE.MeshStandardMaterial(Object.assign({roughness:.45,metalness:.15},o));m.color=C(c);if(o.emissive!==undefined)m.emissive=C(o.emissive);return m};
const PHYS=(c,o={})=>{const m=new THREE.MeshPhysicalMaterial(Object.assign({roughness:.4,metalness:0},o));m.color=C(c);return m};
const BASIC=(c,o={})=>{const m=new THREE.MeshBasicMaterial(Object.assign({toneMapped:false},o));m.color=C(c);return m};
const GLOW=(c,op)=>new THREE.MeshBasicMaterial({color:C(c),transparent:true,opacity:op,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide});
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.anisotropy=8;t.encoding=THREE.sRGBEncoding;return t}
function word(txt,bg,fg,size){return canvasTex(512,320,(x,w,h)=>{x.fillStyle=bg;x.fillRect(0,0,w,h);x.fillStyle=fg;x.font=`700 ${size}px ${TH.font}, Inter, sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText(txt,w/2,h/2+4)})}
function radial(c){return canvasTex(128,128,(x)=>{const g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,c+'cc');g.addColorStop(.35,c+'44');g.addColorStop(1,c+'00');x.fillStyle=g;x.fillRect(0,0,128,128)})}
function glowSprite(c,s){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:radial(c),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false}));sp.scale.set(s,s,1);return sp}
function label(txt,sub,col,w=2.2){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:canvasTex(512,140,(x)=>{x.textAlign='center';x.fillStyle=TH.ink;x.font=`700 60px ${TH.font}, Inter, sans-serif`;x.fillText(txt,256,62);if(sub){x.fillStyle=col||TH.sub;x.font='600 34px Inter, sans-serif';x.fillText(sub,256,114)}}),transparent:true,depthWrite:false,toneMapped:false}));sp.scale.set(w,w*140/512,1);return sp}
function pill(txt,col,h=.2){const f=`600 46px ${TH.font}, Inter, sans-serif`;const c0=document.createElement('canvas').getContext('2d');c0.font=f;const tw=Math.ceil(c0.measureText(txt).width);const W=tw+110,H=92;
  const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:canvasTex(W,H,(x)=>{x.fillStyle='rgba(8,10,14,.82)';const r=22;x.beginPath();x.moveTo(r,4);x.arcTo(W-4,4,W-4,H-4,r);x.arcTo(W-4,H-4,4,H-4,r);x.arcTo(4,H-4,4,4,r);x.arcTo(4,4,W-4,4,r);x.closePath();x.fill();x.lineWidth=3;x.strokeStyle=col;x.stroke();
    x.fillStyle=col;x.beginPath();x.arc(40,H/2,11,0,7);x.fill();x.fillStyle='#fff';x.font=f;x.textBaseline='middle';x.fillText(txt,66,H/2+2)}),transparent:true,depthWrite:false,depthTest:false,toneMapped:false}));
  sp.scale.set(h*W/H,h,1);sp.renderOrder=10;return sp}
const LBL=[];function callout(parent,txt,at,off,col='#ffffff',h=.2){const lb=pill(txt,col,h);LBL.push({lb,s:lb.scale.clone()});const p=at.clone().add(off);lb.position.copy(p);parent.add(lb);
  const ln=new THREE.Line(new THREE.BufferGeometry().setFromPoints([at,p]),new THREE.LineBasicMaterial({color:new THREE.Color(col),transparent:true,opacity:.75,depthTest:false}));ln.renderOrder=9;parent.add(ln);
  const d=new THREE.Mesh(new THREE.SphereGeometry(.15*h,10,8),new THREE.MeshBasicMaterial({color:new THREE.Color(col),depthTest:false}));d.position.copy(at);d.renderOrder=9;parent.add(d);return{lb,ln,d}}
function cap3d(txt){const st=$('heroStage');if(!st)return;const p=document.createElement('p');p.className='cap3d';p.textContent=txt;st.after(p)}
function skyTex(top,mid,bot){return canvasTex(8,512,(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,top);g.addColorStop(.62,mid);g.addColorStop(1,bot||mid);x.fillStyle=g;x.fillRect(0,0,w,h)})}
/* luz de estudio para reflejos realistas, hecha en el navegador (sin archivos externos) */
function envScene(){const s=new THREE.Scene();const room=new THREE.Mesh(new THREE.BoxGeometry(12,7,12),new THREE.MeshStandardMaterial({color:0x6e737c,side:THREE.BackSide,roughness:1}));room.position.y=3;s.add(room);
  const L=(w,h,x,y,z,rx,ry,i)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(i,i,i*1.02),side:THREE.DoubleSide}));m.position.set(x,y,z);m.rotation.set(rx,ry,0);s.add(m)};
  L(7,1.2,0,6.4,0,Math.PI/2,0,7);L(3.5,2.4,-5.9,3,0,0,Math.PI/2,4);L(3,2,5.9,3.2,1.5,0,-Math.PI/2,2.6);L(5,2,0,2.8,-5.9,0,0,2.2);L(2,1,2,1,5.9,0,Math.PI,1.4);
  s.add(new THREE.AmbientLight(0xffffff,.7));return s}
function makeStage(el,camPos,look,opt={}){
  const R=new THREE.WebGLRenderer({antialias:true,alpha:true});
  R.setPixelRatio(Math.min(2,devicePixelRatio));el.prepend(R.domElement);
  R.outputEncoding=THREE.sRGBEncoding;R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=opt.exposure||1;
  if(R.shadowMap){R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap}
  const S=new THREE.Scene(),Cm=new THREE.PerspectiveCamera(opt.fov||38,1,.1,opt.far||100);
  Cm.position.set(...camPos);Cm.lookAt(...look);
  try{const pm=new THREE.PMREMGenerator(R);S.environment=pm.fromScene(envScene(),.035).texture;pm.dispose()}catch(e){}
  S.add(new THREE.HemisphereLight(0xdfe8ff,0x2a2520,.35));
  const dl=new THREE.DirectionalLight(0xfff4e6,opt.sun||2.2);dl.position.set(...(opt.sunPos||[3.5,6.5,4.5]));if(opt.sunTarget){dl.target.position.set(...opt.sunTarget);dl.position.add(dl.target.position);S.add(dl.target)}dl.castShadow=true;dl.shadow.mapSize.set(opt.shadowMap||2048,opt.shadowMap||2048);
  const sb=opt.shadowBox||4,sc=dl.shadow.camera;sc.left=-sb;sc.right=sb;sc.top=sb;sc.bottom=-sb;sc.near=.5;sc.far=opt.shadowFar||20;dl.shadow.bias=-.0004;dl.shadow.normalBias=.02;S.add(dl);
  const rim=new THREE.DirectionalLight(0xbfd8ff,.6);rim.position.set(-5,3,-4);S.add(rim);
  const fit=()=>{const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;R.setSize(w,h,false);Cm.aspect=w/h;Cm.updateProjectionMatrix()};
  new ResizeObserver(fit).observe(el);fit();
  const st={R,S,C:Cm,vis:true};
  new IntersectionObserver(es=>{st.vis=es[0].isIntersecting}).observe(el);
  return st;
}
function shadows(root){root.traverse(m=>{if(m.isMesh&&m.material&&(m.material.isMeshStandardMaterial)&&!m.material.transparent){m.castShadow=!m.material.userData.noCast;m.receiveShadow=true}})}

/* cuarto realista alrededor del objeto: piso, paredes, ventana y mesa */
function floorTex(kind){return canvasTex(512,512,(x,w,h)=>{if(kind==='wood'){for(let r=0;r<8;r++)for(let k=-1;k<4;k++){const o2=(r%2)*85;x.fillStyle=['#9a7652','#8b6a48','#a47f5a','#93704d'][((r*3+k)%4+4)%4];x.fillRect(k*170+o2,r*64,170,64);x.strokeStyle='rgba(0,0,0,.25)';x.strokeRect(k*170+o2,r*64,170,64)}}
  else if(kind==='tile'){for(let r=0;r<4;r++)for(let k=0;k<4;k++){x.fillStyle=(r+k)%2?'#b9b2a6':'#aaa397';x.fillRect(k*128,r*128,128,128);x.strokeStyle='rgba(0,0,0,.18)';x.lineWidth=3;x.strokeRect(k*128,r*128,128,128)}}
  else{x.fillStyle=kind==='dark'?'#22262d':'#8f8c86';x.fillRect(0,0,w,h);for(let i=0;i<5000;i++){const a=Math.random()<.5?0:255;x.fillStyle=`rgba(${a},${a},${a},${Math.random()*.08})`;x.fillRect(Math.random()*w,Math.random()*h,2,2)}}})}
function studio(p,o={}){const fy=o.floorY??-1.5,wz=o.wallZ??-2.4,g=new THREE.Group();p.add(g);
  const ft=floorTex(o.floor||'wood');ft.wrapS=ft.wrapT=THREE.RepeatWrapping;ft.repeat.set(5,5);
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(18,14),new THREE.MeshStandardMaterial({map:ft,roughness:o.floorRough??.6,envMapIntensity:o.env??1}));fl.rotation.x=-Math.PI/2;fl.position.y=fy;fl.receiveShadow=true;g.add(fl);
  const wm=STD(o.wall??0xe6e1d7,{roughness:.95,envMapIntensity:o.env??1});const bw=new THREE.Mesh(new THREE.PlaneGeometry(18,8),wm);bw.position.set(0,fy+4,wz);bw.receiveShadow=true;g.add(bw);
  const sw=new THREE.Mesh(new THREE.PlaneGeometry(14,8),wm);sw.rotation.y=Math.PI/2;sw.position.set(o.sideX??-5,fy+4,wz+7);g.add(sw);
  const sk=new THREE.Mesh(new THREE.BoxGeometry(18,.12,.03),STD(o.skirt??0xf2f2ef,{roughness:.6}));sk.position.set(0,fy+.06,wz+.02);g.add(sk);
  if(o.win!==false){const view=canvasTex(512,320,(x,w,h)=>{const gr=x.createLinearGradient(0,0,0,h);gr.addColorStop(0,o.night?'#0f1a2e':'#8db8de');gr.addColorStop(1,o.night?'#2a3550':'#e8eef2');x.fillStyle=gr;x.fillRect(0,0,w,h);
      for(let k=0;k<14;k++){const bw2=20+Math.random()*30,bh=30+Math.random()*90,bx=k*38;x.fillStyle=o.night?'#1b2233':['#9aa4ad','#aab2b9','#8e989f'][k%3];x.fillRect(bx,h-bh,bw2,bh);if(o.night){x.fillStyle='#f5d58a';for(let j=0;j<6;j++)if(Math.random()<.5)x.fillRect(bx+4+Math.random()*(bw2-8),h-bh+6+Math.random()*(bh-12),3,4)}}});
    const wg=new THREE.Group();wg.position.set(o.winX??-2.2,fy+2.75,wz+.02);g.add(wg);wg.add(new THREE.Mesh(new THREE.PlaneGeometry(2,1.35),new THREE.MeshBasicMaterial({map:view,toneMapped:false})));
    const fr=STD(o.frame??0xf4f4f2,{roughness:.5});[[0,.7,2.12,.08],[0,-.7,2.12,.08],[-1.04,0,.08,1.48],[1.04,0,.08,1.48],[0,0,.05,1.4]].forEach(([x,y,w,h])=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,.06),fr);m.position.set(x,y,.03);wg.add(m)})}
  if(o.table!==false&&o.floorY===undefined){const tw=o.tw??4,td=o.td??2.4;const top=new THREE.Mesh(new THREE.BoxGeometry(tw,.08,td),o.tableMat||new THREE.MeshStandardMaterial({map:floorTex('wood'),roughness:.55}));top.position.y=-.04;g.add(top);
    const lg=STD(0x2b2e33,{metalness:.7,roughness:.35});[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>{const l=new THREE.Mesh(new THREE.BoxGeometry(.07,-fy-.08,.07),lg);l.position.set(a*(tw/2-.12),(fy-.08)/2,b*(td/2-.12));g.add(l)})}
  if(o.plant){const pg=new THREE.Group();pg.position.set(...o.plant);g.add(pg);const pot=new THREE.Mesh(new THREE.CylinderGeometry(.16,.12,.26,20),STD(0xb5673f,{roughness:.8}));pot.position.y=.13;pg.add(pot);
    for(let k=0;k<9;k++){const lf=new THREE.Mesh(new THREE.SphereGeometry(.09,10,8),STD(0x3f7a3a,{roughness:.8}));const a=k*2.4;lf.position.set(Math.cos(a)*.1,.32+k*.035,Math.sin(a)*.1);lf.scale.set(1,1.6,.5);lf.rotation.set(Math.cos(a)*.6,a,Math.sin(a)*.6);pg.add(lf)}}
  shadows(g);return g}

/* pantalla que se dibuja en vivo: monitor, laptop o celular con una textura que se actualiza */
function liveDevice(p,o){const kind=o.kind||'monitor',W=o.px||[640,400],cv=document.createElement('canvas');cv.width=W[0];cv.height=W[1];const ctx=cv.getContext('2d');const tx=new THREE.CanvasTexture(cv);tx.encoding=THREE.sRGBEncoding;tx.anisotropy=8;
  const g=new THREE.Group();g.position.set(...o.pos);g.rotation.y=o.ry||0;p.add(g);const dark=STD(0x15171b,{roughness:.4,metalness:.3}),alu=STD(0xbfc4cb,{metalness:.85,roughness:.3});const sw=o.w||1.1,sh=sw*W[1]/W[0];
  const scrM=new THREE.MeshBasicMaterial({map:tx,toneMapped:false});
  const NK=o.neck||.32;if(kind==='monitor'){const fr=new THREE.Mesh(new THREE.BoxGeometry(sw+.06,sh+.06,.04),dark);fr.position.y=NK+sh/2;g.add(fr);const sc=new THREE.Mesh(new THREE.PlaneGeometry(sw,sh),scrM);sc.position.set(0,NK+sh/2,.021);g.add(sc);
    const nk=new THREE.Mesh(new THREE.BoxGeometry(.06,NK,.04),alu);nk.position.set(0,NK/2,-.04);g.add(nk);const bs=new THREE.Mesh(new THREE.BoxGeometry(.36,.02,.24),alu);bs.position.set(0,.01,-.02);g.add(bs)}
  else if(kind==='laptop'){const bw=sw+.1,bd=sw*.68;const b=new THREE.Mesh(new THREE.BoxGeometry(bw,.03,bd),alu);b.position.y=.015;g.add(b);const kb=new THREE.Mesh(new THREE.PlaneGeometry(bw*.88,bd*.5),STD(0x24272c,{roughness:.6}));kb.rotation.x=-Math.PI/2;kb.position.set(0,.031,-.04);g.add(kb);
    const lid=new THREE.Group();lid.position.set(0,.03,-bd/2);lid.rotation.x=-.28;g.add(lid);const lb=new THREE.Mesh(new THREE.BoxGeometry(bw,sh+.08,.02),alu);lb.position.y=(sh+.08)/2;lid.add(lb);const bz=new THREE.Mesh(new THREE.PlaneGeometry(bw-.03,sh+.05),dark);bz.position.set(0,(sh+.08)/2,.011);lid.add(bz);
    const sc=new THREE.Mesh(new THREE.PlaneGeometry(sw,sh),scrM);sc.position.set(0,(sh+.08)/2,.012);lid.add(sc)}
  else{const ph=new THREE.Group();ph.position.y=.02;ph.rotation.x=-.32;g.add(ph);const body=new THREE.Mesh(new THREE.BoxGeometry(sw+.04,sh+.06,.025),dark);body.position.y=(sh+.06)/2;ph.add(body);const sc=new THREE.Mesh(new THREE.PlaneGeometry(sw,sh),scrM);sc.position.set(0,(sh+.06)/2,.0131);ph.add(sc);
    const st=new THREE.Mesh(new THREE.BoxGeometry(sw*.7,.02,.12),dark);st.position.set(0,.01,.02);g.add(st)}
  let HN=null;if(o.hands){const fy=o.floorY??-1.5,ps=((o.pos[1]||0)-fy)/1.5;let kz,kx,ky=.08;
    if(kind==='monitor'){const kb=new THREE.Mesh(new THREE.BoxGeometry(sw*.85,.025,sw*.28),alu);kb.position.set(0,.0125,.42*sw);g.add(kb);const ks=new THREE.Mesh(new THREE.PlaneGeometry(sw*.8,sw*.24),STD(0x24272c,{roughness:.6}));ks.rotation.x=-Math.PI/2;ks.position.set(0,.026,.42*sw);g.add(ks);kz=.42*sw;kx=.22*sw;ky=.05}
    else if(kind==='laptop'){kz=-.04;kx=.2*(sw+.1);ky=.06}else{kz=.12;kx=.06;ky=.12}
    g.updateMatrixWorld(true);p.updateMatrixWorld(true);const T=[V(-kx,ky,kz),V(kx,ky,kz)].map(v=>p.worldToLocal(g.localToWorld(v)));
    const fw=V(Math.sin(g.rotation.y),0,Math.cos(g.rotation.y)),bp=g.position.clone().add(fw.multiplyScalar(kz+.95*ps));
    HN=person(p,{pos:[bp.x,0,bp.z],ry:g.rotation.y,s:ps,floor:fy,targets:T,shirt:o.shirt||0x3f6f8f,lean:.26,glasses:o.glasses})}
  if(o.table){const th=o.table,tw=o.tw||1.3,td=o.td||.7;const top=new THREE.Mesh(new THREE.BoxGeometry(tw,.05,td),new THREE.MeshStandardMaterial({map:floorTex('wood'),roughness:.55}));top.position.y=-.025;g.add(top);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>{const l=new THREE.Mesh(new THREE.BoxGeometry(.05,th,.05),STD(0x2b2e33,{metalness:.7,roughness:.35}));l.position.set(a*(tw/2-.06),-th/2-.05,b*(td/2-.06));g.add(l)})}
  shadows(g);let last=-1;return{g,tick:(t)=>{if(HN)HN.tick(t);if(t-last<.08)return;last=t;o.draw(ctx,W[0],W[1],t);tx.needsUpdate=true}}}
function rr(x,X,Y,w,h,r){x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+w,Y,X+w,Y+h,r);x.arcTo(X+w,Y+h,X,Y+h,r);x.arcTo(X,Y+h,X,Y,r);x.arcTo(X,Y,X+w,Y,r);x.closePath()}

/* manos de una persona trabajando: antebrazos, palmas y dedos que teclean */
function hands(p,o={}){const s=o.s||1,g=new THREE.Group();g.position.set(...(o.pos||[0,0,0]));g.rotation.y=o.ry||0;p.add(g);const skin=PHYS(o.skin||0xb9825f,{roughness:.6,clearcoat:.1}),sl=STD(o.sleeve||0x3f4652,{roughness:.9});
  const H=[];(o.one?[1]:[-1,1]).forEach(sd=>{const hg=new THREE.Group();hg.position.set(sd*(o.spread||.27)*s,0,0);hg.rotation.y=-sd*.12;g.add(hg);
    const arm=new THREE.Mesh(new THREE.CylinderGeometry(.075*s,.095*s,1.1*s,18),skin);arm.rotation.x=Math.PI/2-.16;arm.position.set(0,.09*s,.62*s);hg.add(arm);
    const sv=new THREE.Mesh(new THREE.CylinderGeometry(.115*s,.14*s,1.8*s,18),sl);sv.rotation.x=Math.PI/2-.16;sv.position.set(0,.25*s,1.62*s);hg.add(sv);
    const palm=new THREE.Mesh(new THREE.SphereGeometry(.17*s,20,14),skin);palm.scale.set(1,.36,1.15);palm.position.set(0,.06*s,.05*s);hg.add(palm);
    const fs=[];for(let k=0;k<4;k++){const f=new THREE.Group();f.position.set((-.105+k*.07)*sd*s,.045*s,-.12*s);hg.add(f);const L=[.17,.19,.18,.14][k]*s;const seg=new THREE.Mesh(new THREE.CylinderGeometry(.026*s,.03*s,L,10),skin);seg.rotation.x=Math.PI/2+.5;seg.position.set(0,-.02*s,-L/2*.85);f.add(seg);
      const tip=new THREE.Mesh(new THREE.SphereGeometry(.027*s,10,8),skin);tip.position.set(0,-.05*s,-L*.88);f.add(tip);fs.push(f)}
    if(o.one){fs.forEach((f,k)=>{if(k!==1)f.rotation.x=-.9})}
    const th=new THREE.Mesh(new THREE.CylinderGeometry(.03*s,.034*s,.15*s,10),skin);th.rotation.set(Math.PI/2+.3,0,sd*.9);th.position.set(-sd*.14*s,.03*s,-.02*s);hg.add(th);H.push({hg,fs,sd})});
  shadows(g);return{g,tick:t=>{H.forEach(({hg,fs,sd},j)=>{hg.position.z=Math.sin(t*1.3+j)*.015*s;hg.position.x=sd*(o.spread||.27)*s+Math.sin(t*.9+j*2)*.02*s;
    fs.forEach((f,k)=>{if(o.one&&k!==1)return;const ph=(t*(o.one?2.2:7.5)+k*1.7+j*3.1)%(o.one?2:3.2);f.rotation.x=ph<.25?Math.sin(ph/.25*Math.PI)*.35:0})})}}}

/* persona sentada que trabaja: silla, piernas, torso, cabeza con cabello y brazos que llegan al teclado */
function seg3(mesh,a,b){const d=b.clone().sub(a),L=d.length();mesh.position.copy(a).add(b).multiplyScalar(.5);mesh.scale.set(1,L,1);mesh.quaternion.setFromUnitVectors(V(0,1,0),d.normalize())}
function person(p,o={}){const s=o.s||1,g=new THREE.Group();g.position.set(...o.pos);g.rotation.y=o.ry||0;p.add(g);
  const skin=PHYS(o.skin||0xb9825f,{roughness:.6,clearcoat:.1}),shirt=STD(o.shirt||0x3f6f8f,{roughness:.85}),pants=STD(o.pants||0x2b3340,{roughness:.9}),hair=STD(o.hair||0x1b1512,{roughness:.8}),shoe=STD(0x1d1f22,{roughness:.6}),chairM=STD(0x22252a,{roughness:.6,metalness:.3}),metal=STD(0x9aa0a6,{metalness:.8,roughness:.3});
  const F=o.floor??-1.5,SH=F+.95*s;/* altura del asiento */
  const seat=new THREE.Mesh(new THREE.BoxGeometry(.9*s,.1*s,.85*s),chairM);seat.position.set(0,SH-.06*s,.12*s);g.add(seat);const back=new THREE.Mesh(new THREE.BoxGeometry(.85*s,.95*s,.09*s),chairM);back.position.set(0,SH+.45*s,.58*s);back.rotation.x=-.12;g.add(back);
  const post=new THREE.Mesh(new THREE.CylinderGeometry(.05*s,.05*s,SH-F-.3*s,10),metal);post.position.set(0,(SH+F)/2,.12*s);g.add(post);for(let k=0;k<5;k++){const a=k/5*Math.PI*2;const leg=new THREE.Mesh(new THREE.BoxGeometry(.06*s,.05*s,.5*s),metal);leg.position.set(Math.sin(a)*.25*s,F+.1*s,.12*s+Math.cos(a)*.25*s);leg.rotation.y=a;g.add(leg);const w=new THREE.Mesh(new THREE.SphereGeometry(.05*s,10,8),chairM);w.position.set(Math.sin(a)*.48*s,F+.05*s,.12*s+Math.cos(a)*.48*s);g.add(w)}
  const cyl=(r1,r2,m)=>new THREE.Mesh(new THREE.CylinderGeometry(r1*s,r2*s,1,14),m);
  [-1,1].forEach(sd=>{const hip=V(sd*.2*s,SH+.08*s,.15*s),knee=V(sd*.22*s,SH+.1*s,-.65*s),ank=V(sd*.24*s,F+.1*s,-.72*s);const th=cyl(.13,.15,pants);seg3(th,hip,knee);g.add(th);const sh=cyl(.09,.11,pants);seg3(sh,knee,ank);g.add(sh);
    const ft=new THREE.Mesh(new THREE.BoxGeometry(.17*s,.11*s,.36*s),shoe);ft.position.set(ank.x,F+.055*s,ank.z-.1*s);g.add(ft)});
  const tor=new THREE.Group();tor.position.set(0,SH+.08*s,.18*s);g.add(tor);const lean=o.lean??.22;tor.rotation.x=-lean;
  const hipsM=new THREE.Mesh(new THREE.SphereGeometry(.27*s,18,14),pants);hipsM.scale.set(1.15,.55,.85);tor.add(hipsM);
  const body=new THREE.Mesh(new THREE.CylinderGeometry(.3*s,.26*s,.85*s,20),shirt);body.position.y=.45*s;tor.add(body);const chest=new THREE.Mesh(new THREE.SphereGeometry(.31*s,20,14),shirt);chest.scale.set(1.15,.55,.85);chest.position.y=.86*s;tor.add(chest);
  const neck=new THREE.Mesh(new THREE.CylinderGeometry(.08*s,.09*s,.16*s,12),skin);neck.position.y=1.02*s;tor.add(neck);
  const head=new THREE.Group();head.position.y=1.26*s;tor.add(head);const hd=new THREE.Mesh(new THREE.SphereGeometry(.2*s,24,18),skin);hd.scale.set(.92,1.08,1);head.add(hd);
  const hr=new THREE.Mesh(new THREE.SphereGeometry(.215*s,24,18,0,Math.PI*2,0,Math.PI*.55),hair);hr.rotation.x=.45;hr.position.set(0,.03*s,.03*s);head.add(hr);
  [-1,1].forEach(sd=>{const e=new THREE.Mesh(new THREE.SphereGeometry(.045*s,10,8),skin);e.scale.set(.5,1,.8);e.position.set(sd*.185*s,0,0);head.add(e)});
  const nose=new THREE.Mesh(new THREE.SphereGeometry(.035*s,10,8),skin);nose.position.set(0,-.01*s,-.2*s);head.add(nose);
  if(o.glasses){const gm=STD(0x111111,{roughness:.4});[-1,1].forEach(sd=>{const l=new THREE.Mesh(new THREE.TorusGeometry(.055*s,.009*s,8,20),gm);l.position.set(sd*.075*s,.03*s,-.19*s);head.add(l)})}
  /* brazos con IK de dos huesos hacia las manos sobre el teclado */
  const arms=[-1,1].map(sd=>{const up=cyl(.085,.075,shirt),fo=cyl(.07,.055,skin),hand=new THREE.Mesh(new THREE.SphereGeometry(.075*s,14,10),skin);hand.scale.set(1,.55,1.4);g.add(up);g.add(fo);g.add(hand);return{sd,up,fo,hand}});
  const tgt=(o.targets||[]).map(t=>t.clone());const a=.5*s,b=.48*s;shadows(g);
  const tick=t=>{tor.rotation.x=-lean+Math.sin(t*1.1)*.012;head.rotation.y=Math.sin(t*.5)*.08;head.rotation.x=.1+Math.sin(t*.8)*.03;tor.updateMatrixWorld(true);g.updateMatrixWorld(true);
    arms.forEach(({sd,up,fo,hand},j)=>{const S=g.worldToLocal(tor.localToWorld(V(sd*.36*s,.86*s,0)));const Tw=tgt[j]?tgt[j].clone():V(sd*.25*s,SH+.5*s,-.7*s);const T=g.worldToLocal(p.localToWorld(Tw));
      const ph=(t*7.5+j*2.3)%3.2;T.y+=ph<.3?Math.sin(ph/.3*Math.PI)*.03*s:0;T.x+=Math.sin(t*.9+j*2)*.02*s;
      const d=T.clone().sub(S),L=Math.min(d.length(),a+b-1e-3),dir=d.normalize(),x=(a*a-b*b+L*L)/(2*L),hh=Math.sqrt(Math.max(0,a*a-x*x));const pole=V(sd*.6,-1,.3).normalize();const pr=pole.sub(dir.clone().multiplyScalar(pole.dot(dir))).normalize();
      const E=S.clone().add(dir.clone().multiplyScalar(x)).add(pr.multiplyScalar(hh)),T2=S.clone().add(dir.clone().multiplyScalar(L));seg3(up,S,E);seg3(fo,E,T2);hand.position.copy(T2);hand.lookAt(g.localToWorld(T2.clone().add(dir)))})};
  tick(0);return{g,tick}}
/* escena del encabezado: el objeto de la app sobre un suelo que recibe sombras; se gira arrastrando */
function heroScene(el,build,anim,opt={}){
  const H=makeStage(el,opt.cam||[0,2.3,6.2],opt.look||[0,.75,0],opt);const {S,C:Cm,R}=H;
  if(opt.clip)R.localClippingEnabled=true;
  if(opt.world){const w=opt.world;S.background=skyTex(...w.sky);if(w.fog)S.fog=new THREE.Fog(C(w.fog[0]),w.fog[1],w.fog[2])}
  else{const fl=new THREE.Mesh(new THREE.CircleGeometry(6,64),new THREE.ShadowMaterial({opacity:.38}));fl.rotation.x=-Math.PI/2;fl.position.y=opt.floorY??-.2;fl.receiveShadow=true;S.add(fl)}
  const turn=new THREE.Group();S.add(turn);
  if(!opt.noPed&&!opt.world){const ped=new THREE.Mesh(new THREE.CylinderGeometry(1.25,1.32,.2,64),STD(TH.ped,{roughness:.35,metalness:.6}));ped.position.y=-.1;turn.add(ped)}
  if(opt.room)studio(turn,opt.room);const DEV=(opt.screens||[]).map(d=>liveDevice(turn,d));const o=new THREE.Group();o.scale.setScalar(opt.scale||1.25);turn.add(o);const u={S,C:Cm,R};build(o,u);shadows(turn);
  const pb=document.createElement('button');pb.className='pause3d';pb.type='button';pb.textContent='Pausar';pb.setAttribute('aria-pressed','false');el.appendChild(pb);
  pb.addEventListener('pointerdown',e=>e.stopPropagation());pb.addEventListener('click',e=>{e.stopPropagation();RM=!RM;pb.textContent=RM?'Reanudar':'Pausar';pb.setAttribute('aria-pressed',RM)});
  let drag=null,ry=opt.ry||0,vy=0,tx=0,ty=0,cx=0,cy=0;
  el.addEventListener('pointerdown',e=>{drag=e.clientX;el.style.cursor='grabbing'});
  el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();tx=((e.clientX-r.left)/r.width-.5)*2;ty=((e.clientY-r.top)/r.height-.5)*2;if(drag!==null){vy=(e.clientX-drag)*.008;ry+=vy;drag=e.clientX}});
  const up=()=>{drag=null;el.style.cursor=''};el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);el.addEventListener('pointerleave',()=>{up();tx=ty=0});
  const clock=new THREE.Clock(),camB=V(...(opt.cam||[0,2.3,6.2])),lookB=V(...(opt.look||[0,.75,0]));
  (function loop(){
    requestAnimationFrame(loop);if(!H.vis)return;
    const t=clock.getElapsedTime(),spd=RM?0:1;
    if(drag===null){vy*=.94;ry+=vy+(opt.spin===0?0:.0018*spd)}
    turn.rotation.y=ry;
    cx+=(tx-cx)*.05;cy+=(ty-cy)*.05;const nar=opt.narrow&&Cm.aspect<1?opt.narrow:null;const k=Cm.aspect<1?(opt.narrowLabel||1.7):Math.min(1.6,Math.max(1,1050/Math.max(300,el.clientWidth)));if(k!==H.lk){H.lk=k;LBL.forEach(l=>l.lb.scale.copy(l.s).multiplyScalar(k))}
    const cam0=nar&&nar.cam?V(...nar.cam):camB,look=nar&&nar.look?V(...nar.look):lookB,fitW=nar&&nar.fitW||opt.fitW;
    const pr=opt.par??1;let cp=cam0;if(fitW){const dir=cam0.clone().sub(look),d0=dir.length(),need=fitW/2/(Math.tan(Cm.fov*Math.PI/360)*Cm.aspect)+(opt.fitPad||0);cp=look.clone().add(dir.multiplyScalar(Math.max(d0,need)/d0))}Cm.position.set(cp.x+cx*.6*pr,cp.y-cy*.4*pr,cp.z);Cm.lookAt(look);
    u.look0=look;if(!RM)DEV.forEach(d=>d.tick(t));anim(u,t,spd);R.render(S,Cm);
  })();
  H.reset=()=>clock.start();H.u=u;
  return H;
}
function start3D(fn){if(!window.THREE){const n=$('no3d');if(n)n.style.display='block';return}(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(fn)}
topbar();
