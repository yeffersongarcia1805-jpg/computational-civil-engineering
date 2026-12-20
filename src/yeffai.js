Object.assign(TH,{acc:'#22d3ee',accHex:0x22d3ee,sub:'#67e8f9',grid1:0x23408f,grid2:0x141f4a,star:0x8fa3ff,ped:0x111b3a,ink:'#f1f4ff',font:'Space Grotesk'});
cap3d('El cerebro de Claude piensa la idea y la parte en tareas. Cada tarjeta viaja por su cable hasta la IA que tiene ese trabajo: Codex escribe el código, OpenCode corre las pruebas, Antigravity analiza el proyecto y Ollama trabaja sin internet. En su pantalla se ve en qué está trabajando. Cuando termina, el resultado vuelve a Claude, que lo revisa, y sube al trabajo central, donde se arma el proyecto: una tienda en línea de ejemplo.');
stats($('stats'),[['211','pruebas automáticas que pasan'],['5','IA trabajando juntas'],['3','formas de pedirle algo'],['1','memoria compartida']]);
summary($('sum'),[['Cada IA trabajaba por su lado','Tenía que repetir el mismo contexto en cada app, y las cuotas de las IA de pago se acababan rápido.'],['Un solo centro que las coordina','Claude divide el trabajo y lo reparte a Codex, OpenCode, Antigravity u Ollama, según lo que mejor hace cada una y la cuota que le queda.'],['Cada IA hace lo que mejor sabe','Todas comparten una memoria, lo ligero va a modelos gratis o locales, y nada se aprueba sin la revisión de Claude.']],['Una memoria compartida por todas las IA','Reparto automático según la cuota','Se usa por Telegram, extensión o MCP','211 pruebas automáticas que pasan'],['Python','Claude','Codex','OpenCode','Antigravity','Ollama','Telegram','MCP']);
cards($('cards'),[
 ['brain','Una sola memoria','Todas las IA leen el mismo contexto, así no repito lo mismo en cada app.'],
 ['gauge','Reparte por cuota','Lo ligero va a modelos gratis o locales y lo pesado a los de pago, según la cuota que le queda a cada uno.'],
 ['msg','Le hablo desde donde esté','Por un bot de Telegram, una extensión del navegador o su servidor MCP.'],
 ['layers','Trabaja sobre copias','Codex y OpenCode editan copias de mis apps, no los originales.'],
 ['list','Registro de actividad','Veo qué IA hizo cada cosa y cuándo.'],
 ['check','Se prueba solo','Tiene 211 pruebas automáticas, y todas pasan.']]);
flow($('flow'),$('fdet'),[["msg", "Llega el pedido", "Le escribo desde Telegram, la extensión del navegador o el servidor MCP. YeffAI lo recibe igual venga de donde venga, y lo guarda en la memoria compartida como una tarea nueva."], ["brain", "Claude lo divide", "Claude decide cómo armarlo y parte el trabajo en tareas pequeñas que otra IA puede hacer sola. Cada tarea lleva lo que necesita saber, así nadie tiene que preguntar de nuevo."], ["gauge", "Se reparte según la cuota", "Cada tarea va a la IA que mejor la hace y que todavía tiene cuota libre. Lo ligero va a modelos gratis o locales, y si una IA está agotada la tarea espera o pasa a otra."], ["cpu", "Cada IA trabaja", "Codex programa, OpenCode corre pruebas y git en Windows, Antigravity analiza proyectos grandes y Ollama hace lo privado y lo ligero en la laptop. Trabajan sobre copias de mis apps, no sobre los originales."], ["check", "Claude revisa", "Nada se aprueba sin la revisión final de Claude. Si algo falla o no cumple lo pedido, vuelve a la IA que lo hizo con lo que hay que corregir."], ["list", "Queda registrado", "Todo pasa al registro de actividad y a la memoria compartida. Así la próxima tarea empieza sabiendo lo que ya se hizo y por qué."]],9000);

/* ---------- simulador de reparto ---------- */
const W=[
 {n:'Codex',r:'implementa',c:'#60a5fa',x:92,q:80,q0:80},
 {n:'OpenCode',r:'pruebas y git',c:'#34d399',x:244,q:90,q0:90},
 {n:'Antigravity',r:'análisis',c:'#fbbf24',x:396,q:70,q0:70},
 {n:'Ollama',r:'local y privado',c:'#c084fc',x:548,q:100,q0:100}];
const CL={n:'Claude',c:'#22d3ee'};
const TASKS=[
 {ic:'lock',t:'Resumir un documento privado',to:3,cost:10,why:'<b>Ollama</b> corre en la laptop, así el documento nunca sale de mi equipo. Además es gratis y sirve para lo ligero.'},
 {ic:'cpu',t:'Programar una función grande',to:0,cost:30,rev:1,why:'<b>Codex</b> hace la implementación pesada y <b>Claude</b> revisa el resultado antes de aprobarlo. Fíjate que el paquete vuelve.'},
 {ic:'check',t:'Correr pruebas, git y scripts',to:1,cost:15,why:'<b>OpenCode</b> ejecuta en Windows las pruebas, los reinicios y git. Es la opción gratuita.'},
 {ic:'git',t:'Analizar un repositorio',to:2,cost:25,why:'<b>Antigravity</b> (Gemini) analiza repositorios y tareas medianas, dentro de su cuota semanal.'},
 {ic:'brain',t:'Decidir cómo armar una app',to:-1,cost:0,why:'Eso lo hace <b>Claude</b> sin mandarlo a nadie: decide la arquitectura, divide el trabajo y da la aprobación final.'}];
const net=$('net');
const defs=svgEl('defs',{},net);
const fl=svgEl('filter',{id:'gl',x:'-50%',y:'-50%',width:'200%',height:'200%'},defs);svgEl('feGaussianBlur',{stdDeviation:4,result:'b'},fl);const fm=svgEl('feMerge',{},fl);svgEl('feMergeNode',{in:'b'},fm);svgEl('feMergeNode',{in:'SourceGraphic'},fm);
W.forEach(w=>{const d=`M320 96 C320 150 ${w.x} 130 ${w.x} 184`;w.base=svgEl('path',{d,fill:'none',stroke:w.c,'stroke-width':2,opacity:.22},net);
  w.path=svgEl('path',{d,fill:'none',stroke:w.c,'stroke-width':3,'stroke-dasharray':'4 10',opacity:.6,class:'flowp'},net)});
const cg=svgEl('g',{},net);
const halo=svgEl('circle',{cx:320,cy:58,r:52,fill:'none',stroke:'#22d3ee','stroke-width':2,opacity:.5},cg);
const halo2=svgEl('circle',{cx:320,cy:58,r:52,fill:'none',stroke:'#7dd3fc','stroke-width':2,opacity:.4},cg);
svgEl('circle',{cx:320,cy:58,r:40,fill:'url(#cgr)',filter:'url(#gl)'},cg);
const gr=svgEl('radialGradient',{id:'cgr'},defs);svgEl('stop',{offset:'0','stop-color':'#67e8f9'},gr);svgEl('stop',{offset:'1','stop-color':'#0369a1'},gr);
svgText(cg,320,56,'Claude',{'text-anchor':'middle',fill:'#fff','font-weight':700,'font-size':17,'font-family':'Space Grotesk'});
svgText(cg,320,74,'dirige y revisa',{'text-anchor':'middle',fill:'#e0f7ff','font-size':11});
W.forEach(w=>{
  const g=svgEl('g',{},net);w.g=g;
  w.glow=svgEl('rect',{x:w.x-64,y:182,width:128,height:76,rx:14,fill:w.c,opacity:0,filter:'url(#gl)'},g);
  w.box=svgEl('rect',{x:w.x-62,y:184,width:124,height:72,rx:12,fill:'#0b1330',stroke:w.c,'stroke-width':1.5},g);
  svgEl('circle',{cx:w.x-46,cy:200,r:4,fill:w.c},g);
  svgText(g,w.x,222,w.n,{'text-anchor':'middle','font-weight':700,'font-size':15,fill:'#eef2ff','font-family':'Space Grotesk'});
  svgText(g,w.x,242,w.r,{'text-anchor':'middle','font-size':11.5,fill:'#93a0c6'});
  svgEl('rect',{x:w.x-52,y:274,width:104,height:8,rx:4,fill:'#1f2c55'},g);
  w.bar=svgEl('rect',{x:w.x-52,y:274,width:w.q*1.04,height:8,rx:4,fill:w.c},g);
  w.qt=svgText(g,w.x,300,'',{'text-anchor':'middle','font-size':11.5,fill:'#93a0c6','font-family':'Geist Mono'});
  w.f=0;
});
const trail=Array.from({length:6},(_,k)=>svgEl('circle',{r:8-k,fill:'#fff',opacity:0},net));
const setQ=()=>W.forEach(w=>{w.bar.setAttribute('width',Math.max(0,w.qv??w.q)*1.04);w.qt.textContent=`cuota ${Math.max(0,Math.round(w.qv??w.q))}%`});
const animQ=w=>{const a=w.qv??w.q,b=Math.max(0,w.q);tween(700,u=>{w.qv=lerp(a,b,u);setQ()})};
setQ();
const bez=(t,p0,p1,p2,p3)=>{const m=1-t;return m*m*m*p0+3*m*m*t*p1+3*m*t*t*p2+t*t*t*p3};
/* anillo de tareas por IA */
const NODES=W.concat([CL]);const cnt=NODES.map(()=>0);let shown=NODES.map(()=>0);
const don=$('don'),C2=2*Math.PI*56;
svgEl('circle',{cx:75,cy:75,r:56,fill:'none',stroke:'#1f2c55','stroke-width':18},don);
const segs=NODES.map(n=>{const s=svgEl('circle',{cx:75,cy:75,r:56,fill:'none',stroke:n.c,'stroke-width':18,transform:'rotate(-90 75 75)','stroke-dasharray':`0 ${C2}`},don);tip(s,()=>`<b>${n.n}</b>: ${cnt[NODES.indexOf(n)]} tareas`);return s});
const dt=svgText(don,75,80,'0',{'text-anchor':'middle','font-size':30,'font-weight':700,fill:'#eef2ff','font-family':'Space Grotesk'});
svgText(don,75,98,'tareas',{'text-anchor':'middle','font-size':11,fill:'#93a0c6'});
$('leg').innerHTML=NODES.map(n=>`<div><i style="background:${n.c}"></i>${n.n}<b>0</b></div>`).join('');
function drawDon(){const tot=cnt.reduce((a,b)=>a+b,0),from=shown.slice();
  tween(800,u=>{shown=from.map((f,i)=>lerp(f,tot?cnt[i]/tot:0,u));let acc=0;
    segs.forEach((s,i)=>{const L=shown[i]*C2;s.setAttribute('stroke-dasharray',`${Math.max(0,L-2)} ${C2}`);s.setAttribute('stroke-dashoffset',-acc);acc+=L});
    dt.textContent=Math.round(lerp(+dt.textContent||0,tot,u))});
  [...$('leg').children].forEach((d,i)=>d.querySelector('b').textContent=cnt[i])}
/* registro */
const LOG=[];const hh=()=>new Date().toTimeString().slice(0,8);
function log(s,c=''){LOG.unshift(`<div><span class="t">${hh()}</span> <span class="${c}">${s}</span></div>`);if(LOG.length>8)LOG.pop();$('log').innerHTML=LOG.join('')}
log('YeffAI listo. Memoria compartida cargada.','ok');
let anim=null,busy=false;
function run(k){
  const T=TASKS[k];
  [...$('tasks').children].forEach((b,i)=>b.setAttribute('aria-pressed',i===k));
  W.forEach((w,i)=>{w.path.setAttribute('opacity',i===T.to?1:.15);w.path.setAttribute('stroke-width',i===T.to?4:2)});
  let why=T.why;const low=T.to>=0&&W[T.to].q<T.cost;
  if(low)why+=' Ahora su cuota está baja, así que la tarea espera a que se recargue o pasa a otra IA libre.';
  $('why').innerHTML=`<div class="fade">${why}</div>`;
  if(T.to<0){cnt[4]++;drawDon();log(`Claude decide: “${T.t}”`,'ok');pulse=1;return}
  const w=W[T.to];
  if(low){log(`${w.n} en espera: cuota baja para “${T.t}”`,'w');return}
  log(`${w.n} ← “${T.t}”`);
  anim={w,T,t0:performance.now(),paid:false};
  if(RM)finish(anim);
}
function finish(a){a.paid=true;a.w.q-=a.T.cost;animQ(a.w);a.w.f=1;cnt[W.indexOf(a.w)]++;drawDon();
  log(`${a.w.n} terminó: “${a.T.t}”`,'ok');if(a.T.rev)setTimeout(()=>log('Claude revisó el resultado y lo aprobó','ok'),RM?0:900)}
let pulse=0;
function frame(now){
  requestAnimationFrame(frame);
  const p=(now/1600)%1;halo.setAttribute('r',44+p*26);halo.setAttribute('opacity',(1-p)*.6);
  const p2=((now/1600)+.5)%1;halo2.setAttribute('r',44+p2*26);halo2.setAttribute('opacity',(1-p2)*.5);
  if(!RM)W.forEach(w=>w.path.setAttribute('stroke-dashoffset',-(now/40)%14));
  W.forEach(w=>{w.f*=.95;w.glow.setAttribute('opacity',w.f*.55)});
  if(!anim){trail.forEach(c=>c.setAttribute('opacity',0));return}
  const {w,T,t0}=anim;const e=(now-t0)/1000,dur=1.1,tot=T.rev?2*dur:dur;
  if(e>tot){trail.forEach(c=>c.setAttribute('opacity',0));anim=null;return}
  trail.forEach((c,k)=>{let u=(e-k*.035)/dur;let back=false;if(T.rev&&u>1){back=true;u=2-u}u=Math.max(0,Math.min(1,u));
    c.setAttribute('cx',bez(u,320,320,w.x,w.x));c.setAttribute('cy',bez(u,96,150,130,184));c.setAttribute('fill',k?w.c:'#fff');c.setAttribute('opacity',k?(.5-k*.08):1);if(!k)c.setAttribute('stroke',back?'#22d3ee':w.c)});
  if(!anim.paid&&e>=dur)finish(anim);
}
$('tasks').innerHTML=TASKS.map(T=>`<button class="task" aria-pressed="false"><span class="ico">${icon(T.ic)}</span>${T.t}</button>`).join('');
[...$('tasks').children].forEach((b,i)=>b.addEventListener('click',()=>run(i)));
$('refill').addEventListener('click',()=>{W.forEach(w=>{w.q=w.q0;animQ(w)});log('Cuotas recargadas','ok')});
$('all').addEventListener('click',()=>{if(busy)return;busy=true;$('all').disabled=true;TASKS.forEach((T,i)=>setTimeout(()=>{run(i);if(i===TASKS.length-1){busy=false;$('all').disabled=false}},RM?0:i*(T.rev?2600:1500)+(i>1?1100:0)))});
$('why').innerHTML='<div style="color:var(--mut)">Toca una tarea de la lista o pulsa <b>Repartir las cinco</b>.</div>';
requestAnimationFrame(frame);

/* ---------- 211 pruebas ---------- */
const tg=$('tg'),NT=211,COLS=23,cells=[];
for(let i=0;i<NT;i++){const c=i%COLS,r=(i/COLS)|0;const e=svgEl('rect',{x:c*20,y:r*21,width:16,height:16,rx:4,fill:'#1f2c55'},tg);tip(e,`Prueba ${i+1}`);cells.push(e)}
let running=false;
function runTests(){if(running)return;running=true;$('rerun').disabled=true;cells.forEach(e=>e.setAttribute('fill','#1f2c55'));$('tn').textContent='0';$('tb').style.width='0';
  const order=cells.map((e,i)=>i).sort((a,b)=>((a%COLS)+((a/COLS)|0))-((b%COLS)+((b/COLS)|0)));
  if(RM){cells.forEach(e=>e.setAttribute('fill','#34d399'));$('tn').textContent=NT;$('tb').style.width='100%';running=false;$('rerun').disabled=false;return}
  let k=0;const step=()=>{for(let j=0;j<4&&k<NT;j++,k++){const e=cells[order[k]];e.setAttribute('fill','#22d3ee');setTimeout(()=>e.setAttribute('fill','#34d399'),220)}
    $('tn').textContent=k;$('tb').style.width=(k/NT*100)+'%';if(k<NT)setTimeout(step,16);else{running=false;$('rerun').disabled=false}};step()}
onView(tg,runTests);$('rerun').addEventListener('click',runTests);
function screenTex(name,sub,col){return canvasTex(512,320,(x,w,h)=>{
  const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#0f1c27');g.addColorStop(1,'#0a1218');x.fillStyle=g;x.fillRect(0,0,w,h);
  x.fillStyle=col;x.fillRect(0,0,w,34);
  x.fillStyle='#0a1218';[0,1,2].forEach(i=>{x.beginPath();x.arc(20+i*22,17,6,0,7);x.fill()});
  x.fillStyle='#ffffff';x.font='700 70px Space Grotesk, Inter, sans-serif';x.textAlign='left';x.fillText(name,26,118);
  x.fillStyle='#67e8f9';x.font='600 34px Inter, sans-serif';x.fillText(sub,28,166);
  for(let i=0;i<5;i++){x.fillStyle=i%2?col+'aa':'#3b5366';const ww=80+((i*97)%260);x.fillRect(28+(i%3)*18,200+i*22,ww,10)}
})}
/* cerebro de partículas con dos hemisferios y sinapsis */
function brain(s,n){
  const g=new THREE.Group(),P=[],pos=[],col=[];
  const c1=C(0x22d3ee),c2=C(0xe0f2fe),tmp=new THREE.Color();
  for(let i=0;i<n;i++){
    const u=Math.random()*2-1,th=Math.random()*Math.PI*2,r=Math.sqrt(1-u*u);
    const x=r*Math.cos(th),y=u,z=r*Math.sin(th),side=x>=0?1:-1;
    const phi=Math.acos(u),fold=1+.08*Math.sin(9*th)*Math.sin(7*phi)+.04*Math.sin(17*phi);
    const d=Math.random()<.8?1:.55+Math.random()*.4;
    let X=(x*.92*fold*d+side*.09)*s,Y=y*.78*fold*d*s,Z=z*1.18*fold*d*s;
    if(Y<-.35*s)Y=-.35*s+(Y+.35*s)*.55;
    P.push(V(X,Y,Z));pos.push(X,Y,Z);
    tmp.copy(c1).lerp(c2,Math.random());col.push(tmp.r,tmp.g,tmp.b);
  }
  const bg=new THREE.BufferGeometry();bg.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));bg.setAttribute('color',new THREE.Float32BufferAttribute(col,3));
  const pts=new THREE.Points(bg,new THREE.PointsMaterial({size:Math.max(.034*s,.024),vertexColors:true,transparent:true,opacity:.95,blending:THREE.AdditiveBlending,depthWrite:false}));
  g.add(pts);
  const seg=[];for(let k=0;k<Math.round(n/9);k++){const a=P[(Math.random()*n)|0];let best=null,bd=1e9;for(let j=0;j<24;j++){const b=P[(Math.random()*n)|0];const dd=a.distanceTo(b);if(dd>.05*s&&dd<bd){bd=dd;best=b}}if(best&&bd<.45*s)seg.push(a.x,a.y,a.z,best.x,best.y,best.z)}
  const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.Float32BufferAttribute(seg,3));
  const syn=new THREE.LineSegments(sg,new THREE.LineBasicMaterial({color:0x7dd3fc,transparent:true,opacity:.35,blending:THREE.AdditiveBlending,depthWrite:false}));
  g.add(syn);
  const core=glowSprite('#38bdf8',3.2*s);g.add(core);
  const stem=new THREE.Mesh(new THREE.CylinderGeometry(.12*s,.05*s,.6*s,12),GLOW(0x38bdf8,.35));stem.position.y=-.62*s;g.add(stem);
  return {g,pts,syn,core};
}

/* cerebro con su forma real: dos hemisferios, la cisura del centro y los pliegues de la corteza */
function brainMesh(sz){const g=new THREE.SphereGeometry(1,160,110),p=g.attributes.position;
  for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const f=.035*(Math.abs(Math.sin(13*x+6*y+3*z+Math.sin(7*z)*2))-.5)+.03*(Math.abs(Math.sin(11*z-5*y+2*x+Math.sin(9*x)*1.6))-.5)+.022*(Math.abs(Math.sin(21*y+7*x-9*z+Math.sin(5*y)*2))-.5);
    let k=(1+f)*(1-.16*Math.exp(-Math.pow(x/.07,2))*(y>-.3?1:.3));let X=x*.92*k,Y=y*.78*k,Z=z*1.18*k;if(Y<-.35)Y=-.35+(Y+.35)*.55;X+=Math.sign(x)*.04;p.setXYZ(i,X*sz,Y*sz,Z*sz)}
  g.computeVertexNormals();const m=new THREE.Mesh(g,PHYS(0xd9a39b,{roughness:.55,clearcoat:.35,clearcoatRoughness:.4,transparent:true,opacity:.92}));m.material.emissive=C(0x3a1512);return m}
const ROLE={Codex:'Escribe el código',OpenCode:'Corre las pruebas',Antigravity:'Analiza el proyecto',Ollama:'Trabaja sin internet'};
const JOBS={Codex:['Pantalla de inicio','Carrito de compras','Botón de pago'],OpenCode:['Probar el inicio','Probar el carrito','Probar el pago'],Antigravity:['Ordenar el proyecto','Revisar la velocidad','Revisar la seguridad'],Ollama:['Leer el catálogo en PDF','Fichas de productos','Manual de uso']};
const YP=7,YOFF=1.75,YT={send:.9,arrive:3.2,done:4.6,back:5.6,rev:6.0,up:6.9};
/* entregas que ya llegaron al trabajo central, en orden */
function yDeliv(t){const ev=[];W.forEach((w,i)=>{for(let k=0;;k++){const at=YT.up-i*YOFF+YP*k;if(at<0)continue;if(at>t)break;ev.push({at,w,job:JOBS[w.n][k%3],k})}});return ev.sort((a,b)=>a.at-b.at)}
function jobCard(txt,col){const W=420,H=96;return new THREE.Sprite(new THREE.SpriteMaterial({map:canvasTex(W,H,(x)=>{rr(x,4,4,W-8,H-8,16);x.fillStyle='rgba(248,250,252,.96)';x.fill();x.fillStyle=col;x.fillRect(4,4,14,H-8);x.fillStyle='#0f172a';x.font='700 30px Geist, Inter, sans-serif';x.fillText(txt,34,46);x.fillStyle='#64748b';x.font='500 20px Geist Mono, monospace';x.fillText('tarea de Claude',34,76)}),transparent:true,depthWrite:false,toneMapped:false}))}
/* computadora: monitor, soporte y teclado */
function computer(name,sub,col){
  const g=new THREE.Group(),dark=STD(0x111318,{metalness:.35,roughness:.25}),mid=STD(0xbfc3c9,{metalness:.85,roughness:.3});
  const frame=new THREE.Mesh(new THREE.BoxGeometry(1.24,.82,.04),dark);frame.position.y=.68;g.add(frame);
  const cv=document.createElement('canvas');cv.width=512;cv.height=320;const cx=cv.getContext('2d');const tx=new THREE.CanvasTexture(cv);tx.encoding=THREE.sRGBEncoding;
  const CODE=['def revisar(tarea):','  plan = claude.planear(tarea)','  for paso in plan:','    hacer(paso)','  pruebas.correr()','  return "listo"','','# memoria compartida','guardar(resultado)','avisar("tarea lista")'];
  const draw=(t,fl)=>{cx.fillStyle='#0b1220';cx.fillRect(0,0,512,320);cx.fillStyle=col;cx.fillRect(0,0,512,40);cx.fillStyle='#04121a';cx.font='700 22px Geist, Inter, sans-serif';cx.fillText(name,14,28);cx.font='500 15px Geist Mono, monospace';cx.fillText(sub,512-cx.measureText(sub).width-14,27);
    const off=Math.floor(t*2.2)%CODE.length;cx.font='500 17px Geist Mono, monospace';for(let i=0;i<9;i++){const l=CODE[(off+i)%CODE.length];cx.fillStyle=l.startsWith('#')?'#7f8ca3':l.includes('def')?col:'#d6e2f0';cx.fillText(l,16,72+i*26)}
    if(g.userData.task){cx.fillStyle='rgba(0,0,0,.6)';cx.fillRect(0,250,512,70);cx.fillStyle=fl>.25?'#ffffff':col;cx.font='700 20px Geist, Inter, sans-serif';cx.fillText((fl>.25?'Nueva tarea: ':'Trabajando en: ')+g.userData.task,16,292)}tx.needsUpdate=true};draw(0,0);
  const scr=new THREE.Mesh(new THREE.PlaneGeometry(1.14,.72),new THREE.MeshBasicMaterial({toneMapped:false,map:tx}));scr.position.set(0,.68,.0215);g.add(scr);
  const halo=new THREE.Mesh(new THREE.PlaneGeometry(1.5,1.05),GLOW(new THREE.Color(col).getHex(),0));halo.position.set(0,.68,.05);g.add(halo);
  const neck=new THREE.Mesh(new THREE.BoxGeometry(.16,.4,.025),mid);neck.position.set(0,.2,-.08);neck.rotation.x=-.12;g.add(neck);
  const base=new THREE.Mesh(new THREE.BoxGeometry(.42,.015,.34),mid);base.position.y=.02;g.add(base);
  const kb=new THREE.Mesh(new THREE.BoxGeometry(.95,.02,.3),mid);kb.position.set(0,.02,.45);kb.rotation.x=.06;g.add(kb);
  const keys=new THREE.Mesh(new THREE.PlaneGeometry(.86,.22),new THREE.MeshStandardMaterial({roughness:.6,map:canvasTex(256,64,(x)=>{x.fillStyle='#c4c8ce';x.fillRect(0,0,256,64);x.fillStyle='#22252b';for(let r=0;r<3;r++)for(let c=0;c<14;c++)x.fillRect(4+c*18,6+r*19,14,14)})}));
  keys.rotation.x=-Math.PI/2+.06;keys.position.set(0,.032,.45);g.add(keys);
  const led=new THREE.Mesh(new THREE.BoxGeometry(.05,.012,.005),BASIC(col));led.position.set(.5,.285,.021);g.add(led);
  return {g,scr,halo,flash:0,draw,lt:-1};
}
/* ---------- 3D: centro de IA sobre una mesa, con cables reales hacia cuatro equipos ---------- */
start3D(()=>heroScene($('heroStage'),(o,u)=>{
  const tbl=new THREE.Mesh(new THREE.CylinderGeometry(3.15,3.2,.1,96),STD(0x10151f,{metalness:.55,roughness:.22,envMapIntensity:.3}));tbl.position.y=-.05;o.add(tbl);
  /* sala completa: pedestal de la mesa, piso pulido, paredes con luz y pantalla de memoria compartida */
  const ped=new THREE.Mesh(new THREE.CylinderGeometry(.5,.9,1.1,48),STD(0x161b26,{metalness:.6,roughness:.3}));ped.position.y=-.65;o.add(ped);
  const flr=new THREE.Mesh(new THREE.PlaneGeometry(40,40),STD(0x0a0d14,{metalness:.1,roughness:.5,envMapIntensity:.15}));flr.rotation.x=-Math.PI/2;flr.position.y=-1.2;flr.receiveShadow=true;o.add(flr);
  const wm=STD(0x141a25,{roughness:.8,envMapIntensity:.25});const bw=new THREE.Mesh(new THREE.PlaneGeometry(40,12),wm);bw.position.set(0,4.8,-6);o.add(bw);
  [-1,1].forEach(s=>{const sw=new THREE.Mesh(new THREE.PlaneGeometry(30,12),wm);sw.rotation.y=-s*Math.PI/2;sw.position.set(s*9,4.8,4);o.add(sw)});
  const strip=new THREE.Mesh(new THREE.BoxGeometry(40,.05,.05),BASIC(0x22d3ee));strip.position.set(0,-1.1,-5.95);o.add(strip);
  const wcv=document.createElement('canvas');wcv.width=1280;wcv.height=524;const wx=wcv.getContext('2d');const wall=new THREE.CanvasTexture(wcv);wall.encoding=THREE.sRGBEncoding;wall.anisotropy=8;
  u.drawWall=(t)=>{const x=wx,w=1280,h=524;const ev=yDeliv(t),N=12,cyc=Math.floor(ev.length/(N+2)),inC=ev.slice(cyc*(N+2)),n=Math.min(N,inC.length),ready=inC.length>=N;
    x.fillStyle='#0b1220';x.fillRect(0,0,w,h);x.fillStyle='#22d3ee';x.font='700 38px Geist, Inter, sans-serif';x.fillText('Trabajo central',40,62);x.fillStyle='#7f8ca3';x.font='400 24px Geist Mono, monospace';x.fillText('proyecto: tienda en línea · todo revisado por Claude',40,98);
    /* vista de la tienda que se arma */
    const X0=40,Y0=128,SW=640,SH=356;x.fillStyle='#f8fafc';rr(x,X0,Y0,SW,SH,14);x.fill();x.fillStyle='#e2e8f0';x.fillRect(X0,Y0+14,SW,34);x.fillStyle='#94a3b8';[0,1,2].forEach(k=>{x.beginPath();x.arc(X0+22+k*20,Y0+31,6,0,7);x.fill()});
    const has=j=>inC.slice(0,n).some(e=>e.job===j);
    if(has('Pantalla de inicio')){x.fillStyle='#0f172a';x.font='800 30px Geist, Inter, sans-serif';x.fillText('Mi Tienda',X0+24,Y0+94);x.fillStyle='#22d3ee';x.fillRect(X0+24,Y0+106,120,6)}
    const cards=has('Fichas de productos')?3:has('Leer el catálogo en PDF')?1:0;for(let k=0;k<3;k++){const cx=X0+24+k*200,cy=Y0+130;x.fillStyle=k<cards?'#e0f2fe':'#f1f5f9';rr(x,cx,cy,180,140,10);x.fill();if(k<cards){x.fillStyle='#38bdf8';rr(x,cx+12,cy+12,156,70,8);x.fill();x.fillStyle='#0f172a';x.font='700 20px Geist, Inter, sans-serif';x.fillText(['Casco','Wincha','Nivel'][k],cx+14,cy+108);x.fillStyle='#64748b';x.font='500 18px Geist Mono, monospace';x.fillText('S/ '+[45,28,60][k],cx+14,cy+130)}}
    if(has('Carrito de compras')){x.fillStyle='#0f172a';rr(x,X0+SW-150,Y0+64,126,40,20);x.fill();x.fillStyle='#fff';x.font='700 18px Geist, Inter, sans-serif';x.fillText('Carrito (2)',X0+SW-136,Y0+90)}
    if(has('Botón de pago')){x.fillStyle='#22c55e';rr(x,X0+24,Y0+292,220,46,23);x.fill();x.fillStyle='#fff';x.font='800 20px Geist, Inter, sans-serif';x.fillText('Pagar ahora',X0+68,Y0+322)}
    const tests=['Probar el inicio','Probar el carrito','Probar el pago'].filter(has).length;if(tests){x.fillStyle='#16a34a';x.font='700 18px Geist Mono, monospace';x.fillText('✓ '+tests*4+' pruebas pasadas',X0+SW-250,Y0+322)}
    if(ready){x.fillStyle='rgba(34,197,94,.92)';rr(x,X0+SW/2-190,Y0+SH/2-40,380,80,16);x.fill();x.fillStyle='#fff';x.font='800 30px Geist, Inter, sans-serif';x.textAlign='center';x.fillText('Lista para entregar',X0+SW/2,Y0+SH/2+10);x.textAlign='left'}
    /* lista de entregas */
    const LX=720;x.fillStyle='#e6edf7';x.font='600 24px Geist, Inter, sans-serif';x.fillText('Partes terminadas',LX,150);x.fillStyle='#1c2638';x.fillRect(LX,166,520,14);x.fillStyle='#22c55e';x.fillRect(LX,166,520*n/N,14);x.fillStyle='#7f8ca3';x.font='500 20px Geist Mono, monospace';x.textAlign='right';x.fillText(n+' / '+N,LX+520,150);x.textAlign='left';
    inC.slice(0,n).slice(-6).reverse().forEach((e,i)=>{const y=214+i*48,fr=i===0?Math.max(0,1-(t-e.at)/1.5):0;x.fillStyle=fr?`rgba(34,211,238,${.12+.25*fr})`:'#111a2b';rr(x,LX,y-30,520,40,8);x.fill();x.fillStyle=e.w.c;x.fillRect(LX,y-30,8,40);
      x.fillStyle='#e6edf7';x.font='600 21px Geist, Inter, sans-serif';x.fillText(e.job,LX+22,y-3);x.fillStyle='#7f8ca3';x.font='500 17px Geist Mono, monospace';x.textAlign='right';x.fillText(e.w.n+'  ✓',LX+508,y-3);x.textAlign='left'});
    wall.needsUpdate=true};u.drawWall(0);u.wl=-1;
  const scrW=new THREE.Mesh(new THREE.PlaneGeometry(6.6,2.7),new THREE.MeshBasicMaterial({map:wall,toneMapped:false}));scrW.position.set(0,2.75,-5.9);o.add(scrW);
  const frm=new THREE.Mesh(new THREE.BoxGeometry(6.8,2.9,.08),STD(0x0a0d13,{metalness:.6,roughness:.3}));frm.position.set(0,2.75,-5.96);o.add(frm);
  [-3,0,3].forEach(x=>{const l=new THREE.Mesh(new THREE.CylinderGeometry(.35,.35,.04,32),BASIC(0xdff6ff));l.position.set(x,7,0);o.add(l)});
  const ringT=new THREE.Mesh(new THREE.TorusGeometry(3.16,.015,8,160),STD(0x5f6b80,{metalness:.9,roughness:.25}));ringT.rotation.x=Math.PI/2;o.add(ringT);
  const hub=new THREE.Mesh(new THREE.CylinderGeometry(.55,.68,.32,64),STD(0x1c2330,{metalness:.8,roughness:.28}));hub.position.y=.16;o.add(hub);
  const band=new THREE.Mesh(new THREE.CylinderGeometry(.56,.56,.04,64),new THREE.MeshBasicMaterial({color:C(0x22d3ee)}));band.position.y=.26;o.add(band);u.band=band;
  const B=brain(.78,2400);B.g.position.y=1.2;o.add(B.g);u.B=B;const BM=brainMesh(.74);BM.position.y=1.2;o.add(BM);u.BM=BM;B.pts.material.size*=.8;
  const dome=new THREE.Mesh(new THREE.SphereGeometry(.98,64,48),PHYS(0xdff4ff,{roughness:.04,metalness:0,transparent:true,opacity:.14,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:2}));dome.position.y=1.2;o.add(dome);
  const collar=new THREE.Mesh(new THREE.CylinderGeometry(.62,.55,.12,64),STD(0x2a3342,{metalness:.85,roughness:.25}));collar.position.y=.36;o.add(collar);
  callout(o,'Claude piensa y reparte el trabajo',V(-.6,1.75,.3),V(-1.1,.35,.3),'#22d3ee');
  u.pcs=[];u.packs=[];const RAD=2.35;
  W.forEach((w,i)=>{
    const a=i/4*Math.PI*2+Math.PI/4;const pc=computer(w.n,w.r,w.c);pc.g.scale.setScalar(.78);pc.g.position.set(Math.cos(a)*RAD,0,Math.sin(a)*RAD);pc.g.rotation.y=-a+Math.PI/2;o.add(pc.g);u.pcs.push(pc);
    {const rl=pill(ROLE[w.n],w.c,.26);rl.position.set(0,1.22,0);pc.g.add(rl);pc.cards=JOBS[w.n].map(j=>{const c=jobCard(j,w.c);c.scale.set(1.15,.263,1);c.visible=false;o.add(c);return c});pc.jobs=JOBS[w.n];pc.ji=-1;pc.i=i;}
    const ex=Math.cos(a)*(RAD-.2),ez=Math.sin(a)*(RAD-.2),mx=Math.cos(a+.25)*1.4,mz=Math.sin(a+.25)*1.4;
    const cv=new THREE.CatmullRomCurve3([V(Math.cos(a)*.62,.06,Math.sin(a)*.62),V(mx,.03,mz),V(ex,.03,ez),V(ex,.12,ez)]);pc.cv=cv;
    o.add(new THREE.Mesh(new THREE.TubeGeometry(cv,60,.025,10,false),STD(0x0b0d12,{roughness:.55})));
    for(let k=0;k<3;k++){const d=new THREE.Mesh(new THREE.SphereGeometry(.035,12,8),BASIC(w.c));d.add(glowSprite(w.c,.3));o.add(d);u.packs.push({d,pc,o:k/3+i*.11,last:0})}
  });
  u.up=new THREE.CatmullRomCurve3([V(0,2.05,-.2),V(0,3.3,-2.6),V(0,3.1,-5.0),V(0,2.75,-5.85)]);
  const upT=new THREE.Mesh(new THREE.TubeGeometry(u.up,80,.012,8,false),GLOW(0x22d3ee,.22));o.add(upT);
  u.pcs.forEach(pc=>{pc.res=new THREE.Mesh(new THREE.SphereGeometry(.06,14,10),BASIC(0x4ade80));pc.res.add(glowSprite('#4ade80',.55));pc.res.visible=false;o.add(pc.res)});
  u.okB=pill('Claude revisa: ✓ aprobado','#4ade80',.24);u.okB.position.set(.95,2.3,.2);u.okB.visible=false;o.add(u.okB);
  callout(o,'Todo llega al trabajo central',V(3.0,1.6,-5.85),V(.5,-.55,.4),'#22d3ee',.5);
  callout(o,'La tarea viaja por el cable',V(Math.cos(Math.PI/4+.25)*1.4,.04,Math.sin(Math.PI/4+.25)*1.4),V(.1,.4,.5),'#9fb3d1');callout(o,'Cada IA con su trabajo',V(Math.cos(Math.PI*3/4)*2.35,.75,Math.sin(Math.PI*3/4)*2.35),V(-.2,.55,.3),'#34d399');
},(u,t,sp)=>{
  const {B}=u;B.g.rotation.y=t*.22*sp;B.syn.material.opacity=.25+.2*Math.abs(Math.sin(t*3.1))*sp;B.pts.scale.setScalar(1+Math.sin(t*2.2)*.03*sp);B.core.material.opacity=.6+.3*Math.sin(t*2.2);
  u.band.material.color.setHSL(.53,.8,.45+.12*Math.sin(t*2.2));
  u.pcs.forEach((pc,i)=>{pc.flash*=.92;pc.halo.material.opacity=pc.flash*.45;if(!RM&&t-pc.lt>.12){pc.lt=t;pc.draw(t+i*1.3,pc.flash)}});
  u.packs.forEach(pk=>{const v=(t*.3*sp+pk.o)%1;pk.pc.cv.getPointAt(v,pk.d.position);pk.last=v});
  let idea=0;u.pcs.forEach(pc=>{const P=YP,ph=RM?3.5:(t+pc.i*YOFF)%P,cyc=Math.floor((t+pc.i*YOFF)/P);const card=pc.cards[cyc%pc.cards.length];pc.cards.forEach(c=>{if(c!==card)c.visible=false});
    if(ph<.9){idea=Math.max(idea,1-ph/.9);card.visible=false}else if(ph<3.2){const v=(ph-.9)/2.3;pc.cv.getPointAt(Math.min(1,v),card.position);card.position.y+=.32;card.visible=true;card.material.opacity=Math.min(1,(ph-.9)*4)}
    else{card.visible=false;if(pc.ji!==cyc){pc.ji=cyc;pc.flash=1;pc.g.userData.task=pc.jobs[cyc%pc.jobs.length]}}});
  let rev=0;u.pcs.forEach(pc=>{const tt=RM?YT.up+.5:t+pc.i*YOFF,ph=tt%YP;pc.res.visible=false;
    if(ph>=YT.done&&ph<YT.back){const v=(ph-YT.done)/(YT.back-YT.done);pc.cv.getPointAt(1-v,pc.res.position);pc.res.position.y+=.08;pc.res.visible=true;pc.res.material.color.set(pc.g.userData.col||0x4ade80)}
    else if(ph>=YT.back&&ph<YT.rev){rev=Math.max(rev,1)}
    else if(ph>=YT.rev&&ph<YT.up){const v=(ph-YT.rev)/(YT.up-YT.rev);u.up.getPointAt(v,pc.res.position);pc.res.visible=true}});
  u.okB.visible=rev>0;if(!RM&&t-u.wl>.15){u.wl=t;u.drawWall(t)}else if(RM&&u.wl<0){u.wl=0;u.drawWall(60)}
  if(u.BM){u.BM.material.emissive.setRGB(.23-.15*rev,.08+.16*rev,.07+.04*rev);u.BM.material.emissiveIntensity=.25+1.6*Math.max(idea,rev*.35);u.B.core.material.opacity=.45+.5*idea;u.BM.rotation.y=t*.15*sp}
},{world:{sky:['#0b1019','#0b1019'],fog:['#0b1019',12,26]},noPed:true,scale:.95,cam:[0,3.0,7.6],look:[0,.9,-.6],fitW:7.4,spin:0,par:.5,shadowBox:5,exposure:1.05,narrowLabel:2.1}));

/* ---------- la idea, con calma ---------- */
{idea($('idea'),[
 ['Cada IA es buena en algo distinto','Una escribe bien código, otra ejecuta comandos en la computadora, otra analiza proyectos grandes y otra corre en la laptop sin internet. Usar una sola para todo desperdicia lo mejor de las demás.'],
 ['El problema era coordinarlas','Usándolas por separado repetía el mismo contexto en cada una y no sabía cuál ya había hecho qué. Además las cuotas de las IA de pago se acababan a media tarea.'],
 ['Un director de orquesta','En YeffAI, <b>Claude</b> recibe el pedido, lo divide en tareas pequeñas y decide a quién darle cada una, según lo que hace mejor y la cuota que le queda. Es como un jefe de obra que reparte los frentes de trabajo.'],
 ['Una memoria para todas','Todas leen y escriben en la misma <b>memoria compartida</b>. La que toma una tarea sabe lo que ya se decidió, sin que yo lo tenga que repetir.'],
 ['Nada pasa sin revisión','Cada resultado vuelve a Claude antes de aprobarse. Si algo falla, regresa a la IA que lo hizo. El trabajo se reparte, pero la calidad la controla uno solo.']],
 [['Dejar de repetir el contexto','Contar una vez lo que quiero y que todas lo sepan.'],['Gastar bien las cuotas','Lo pesado a las IA de pago y lo ligero a las gratis o locales.'],['Lo privado se queda en casa','Los documentos privados se trabajan en la laptop, sin salir a internet.'],['Un solo punto de control','Todo pasa por la revisión de Claude antes de darse por bueno.']],'¿A quién le toca? Decide tú');
const F=$('ideaF');F.classList.add('fx');const Q=[['priv','¿Tiene datos privados?'],['code','¿Hay que escribir mucho código?'],['run','¿Hay que ejecutar pruebas o git en Windows?'],['big','¿Hay que entender un proyecto grande?']];const A={priv:false,code:true,run:false,big:false};
F.innerHTML=`<p class="note" style="margin:0 0 10px">Responde sobre una tarea y mira a qué IA la mandaría Claude y por qué.</p><div class="dtree">${Q.map(([k,t])=>`<div class="q"><span>${t}</span><span class="irow"><button class="btn sm" data-k="${k}" data-v="1">Sí</button><button class="btn sm" data-k="${k}" data-v="0">No</button></span></div>`).join('')}</div><div class="route" id="rt"></div>`;
const R=[['priv','Ollama','corre en la laptop, así el documento nunca sale de mi equipo. Además es gratis.'],['run','OpenCode','ejecuta en Windows las pruebas, los scripts y git. Es la opción gratuita para eso.'],['code','Codex','hace la implementación pesada.'],['big','Antigravity','lee el proyecto completo y explica cómo está armado antes de tocarlo.']];
const draw=()=>{F.querySelectorAll('[data-k]').forEach(b=>b.setAttribute('aria-pressed',String(A[b.dataset.k]===(b.dataset.v==='1'))));const hit=R.find(([k])=>A[k]);
  $('rt').innerHTML=hit?`Va a <b>${hit[1]}</b>: ${hit[2]} Después <b>Claude</b> revisa el resultado antes de aprobarlo${A.priv&&hit[1]!=='Ollama'?'':''}.`:`Es una tarea ligera: va a un modelo gratis o a <b>Ollama</b>, y <b>Claude</b> revisa el resultado.`};
F.querySelectorAll('[data-k]').forEach(b=>b.addEventListener('click',()=>{A[b.dataset.k]=b.dataset.v==='1';draw()}));draw();
}
