const LG=document.documentElement.lang==='es'?'es':'en',T=(e,s)=>LG==='es'?s:e,LOC=LG==='es'?'es-PE':'en-US';
Object.assign(TH,{acc:'#ff8f3d',accHex:0xff7a1a,sub:'#4ea8ff',grid1:0x2a3644,grid2:0x141b24,star:0xb9c2cd,ped:0x141b24,ink:'#f6f1ea',font:'Space Grotesk'});
summary($('sum'),[[T('Truss forces are hard to picture','Las fuerzas en una armadura cuestan imaginarlas'),T('In class we solve a truss joint by joint for one fixed load. It\'s hard to picture what happens while a truck moves across, or why one bar fails before the others.','En clase resolvemos una armadura nudo por nudo y con una sola carga fija. Cuesta imaginar qué pasa mientras un camión la cruza, o por qué una barra falla antes que las demás.')],[T('Solve it live while the truck moves','Resolverla en vivo mientras avanza el camión'),T('TrussLab solves the whole truss with the stiffness method at every truck position, shows the force running through each bar and checks it for yielding and buckling.','TrussLab resuelve toda la armadura con el método de rigidez en cada posición del camión, muestra la fuerza que recorre cada barra y la revisa por fluencia y por pandeo.')],[T('Break it, then understand why','Romperla y entender por qué'),T('I can try a design, see exactly which bar fails and open its calculation, with the formula and the source behind every number.','Puedo probar un diseño, ver justo qué barra falla y abrir su cálculo, con la fórmula y la fuente de cada número.')]],[T('Five bridges: canyon, wide river, Arequipa, a US Parker truss and a deck arch','Cinco puentes: cañón, río ancho, Arequipa, una Parker de EE. UU. y un arco bajo el tablero'),T('HL-93, Peru\'s 48 t truck, a car and a traffic jam','HL-93, el camión de 48 t del Perú, un auto y un atasco'),T('Tension yield and buckling checks','Revisión por fluencia y por pandeo'),T('Every number traced to a formula and a source','Cada número con su fórmula y su fuente')],['JavaScript','SVG','three.js']);
flow($('flow'),$('fdet'),[
 ['layers',T('The geometry','La geometría'),T('Five bridges from 24 to 80 m, with joints every 4 to 6 m and bars between them. Each group of bars gets a square steel tube, from S (100 mm) to XXL (300 mm). Four are trusses, one on each side of the deck. The fifth is a deck arch: two arch ribs under the road, pinned to the rock at both ends, with columns that hold up the deck.','Cinco puentes de 24 a 80 m, con nudos cada 4 a 6 m y barras entre ellos. Cada grupo de barras lleva un tubo cuadrado de acero, de S (100 mm) a XXL (300 mm). Cuatro son armaduras, una a cada lado del tablero. El quinto es un arco bajo el tablero: dos arcos debajo de la pista, articulados a la roca en ambos extremos, con columnas que sostienen el tablero.')],
 ['bolt',T('The loads','Las cargas'),T('The deck weighs about 15 kN/m on each truss (25 kN/m on the US bridge). Then comes the traffic: the HL-93 design truck (35, 145 and 145 kN axles, 4.3 m apart, plus a 9.3 kN/m lane load), Peru\'s 48 t legal maximum, a car or a traffic jam. It is split between the two trusses, and each axle goes to the two joints on either side of it.','El tablero pesa unos 15 kN/m en cada armadura (25 kN/m en el puente de EE. UU.). Luego viene el tránsito: el camión de diseño HL-93 (ejes de 35, 145 y 145 kN, separados 4.3 m, más una carga de carril de 9.3 kN/m), el máximo legal de 48 t del Perú, un auto o un atasco. Se reparte entre las dos armaduras, y cada eje va a los dos nudos que tiene a los lados.')],
 ['cpu',T('The stiffness method','El método de rigidez'),T('Each bar works like a spring with stiffness EA/L. Putting all the springs together gives K·u = F, which is solved for how much each joint moves (u).','Cada barra funciona como un resorte de rigidez EA/L. Al juntar todos los resortes sale K·u = F, que se resuelve para saber cuánto se mueve cada nudo (u).')],
 ['split',T('The bar forces','Las fuerzas en las barras'),T('From those movements, the force in each bar is N = (EA/L)·ΔL. A positive N means the bar is pulled (tension); a negative N means it\'s pushed (compression).','Con esos movimientos, la fuerza en cada barra es N = (EA/L)·ΔL. Si N es positiva, la barra está jalada (tracción); si es negativa, está empujada (compresión).')],
 ['check',T('The checks','La revisión'),T('A pulled bar yields at Pn = Fy·A. A pushed bar buckles at Pn = Fcr·A, where Fcr comes from the column curve in AISC 360-22, Section E3. These are nominal strengths, with no safety factors.','Una barra jalada fluye cuando llega a Pn = Fy·A. Una barra empujada se pandea en Pn = Fcr·A, donde Fcr sale de la curva de columnas de AISC 360-22, sección E3. Son resistencias nominales, sin factores de seguridad.')],
 ['target',T('The worst case','El caso más desfavorable'),T('The traffic moves in 0.25 m steps, and for each bar the page keeps its worst force, because a bridge has to survive every position of the traffic.','El tránsito avanza de 0.25 m en 0.25 m, y para cada barra se guarda su peor fuerza, porque el puente tiene que resistir al tránsito en cualquier posición.')]],9000);
/* ---------- truss model, general: scenarios, vehicles and the stiffness solver ---------- */
const E=200000,FY=250,RHO=7850;
const SEC={S:{n:'S',b:100,t:6},M:{n:'M',b:150,t:8},L:{n:'L',b:200,t:10},XL:{n:'XL',b:250,t:12},XXL:{n:'XXL',b:300,t:16},X3:{n:'X3',b:400,t:20}};
Object.values(SEC).forEach(s=>{const i=s.b-2*s.t;s.A=s.b*s.b-i*i;s.I=(s.b**4-i**4)/12;s.r=Math.sqrt(s.I/s.A);s.lab=`${s.b}×${s.b}×${s.t} mm`});
const GN={top:T('top chord','cordón superior'),bot:T('bottom chord','cordón inferior'),end:T('end post','poste extremo'),web:T('web','alma')};
/* geometry: span, panels, top-joint height for each panel point */
function geom(type,cfg){const span=cfg.span,np=cfg.np,pw=span/np,hAt=cfg.hAt||(()=>cfg.h),N=[],M=[];for(let i=0;i<=np;i++)N.push({x:i*pw,y:0,nm:'L'+i});
  const add=(a,b,g)=>M.push({a,b,g});
  for(let i=0;i<np;i++)add(i,i+1,'bot');
  if(type==='warren'){const U=[];for(let i=0;i<np;i++){U.push(N.length);N.push({x:(i+.5)*pw,y:hAt(i+.5),nm:'U'+(i+1)})}
    for(let i=0;i<np-1;i++)add(U[i],U[i+1],'top');
    for(let i=0;i<np;i++){add(i,U[i],'web');add(U[i],i+1,'web')}
    M.forEach(m=>{if(m.g==='web'&&(m.a===0||m.b===np))m.g='end'})}
  else{const U={};for(let i=1;i<np;i++){U[i]=N.length;N.push({x:i*pw,y:hAt(i),nm:'U'+i})}
    for(let i=1;i<np-1;i++)add(U[i],U[i+1],'top');add(0,U[1],'end');add(np,U[np-1],'end');
    for(let i=1;i<np;i++)add(i,U[i],'web');
    const h=np/2,pr=type!=='howe';for(let i=1;i<h;i++){if(pr)add(U[i],i+1,'web');else add(i,U[i+1],'web')}
    for(let i=Math.ceil(h)+1;i<np;i++){if(pr)add(U[i],i-1,'web');else add(i,U[i-1],'web')}}
  M.forEach(m=>{const A=N[m.a],B=N[m.b];m.L=Math.hypot(B.x-A.x,B.y-A.y);m.c=(B.x-A.x)/m.L;m.s=(B.y-A.y)/m.L;
    m.kind=m.g==='web'?(Math.abs(m.c)<1e-6?T('vertical','montante'):'diagonal'):m.g==='end'?(type==='warren'?T('end diagonal','diagonal extrema'):GN.end):GN[m.g];
    m.nm=N[m.a].nm+'–'+N[m.b].nm});
  return {N,M,span,np,pw,type,dead:cfg.dead}}
/* deck arch: deck nodes D0..Dn first (deck at y = 0), then a braced rib below, pinned at both springings */
function archGeom(cfg){const span=cfg.span,np=cfg.np,pw=span/np,Yd=cfg.yd,f=cfg.rise,d=cfg.depth,N=[],M=[];
  for(let i=0;i<=np;i++)N.push({x:i*pw,y:0,nm:'D'+i});
  const L=[],U=[];for(let i=0;i<=np;i++){const x=i*pw,yl=-Yd+4*f*x*(span-x)/(span*span);L.push(N.length);N.push({x,y:yl,nm:'L'+i});U.push(N.length);N.push({x,y:Math.min(-1,yl+d),nm:'U'+i})}
  const add=(a,b,g,k)=>M.push({a,b,g,k});
  for(let i=0;i<np;i++){add(i,i+1,'deck');add(L[i],L[i+1],'rib','lo');add(U[i],U[i+1],'rib','up')}
  for(let i=0;i<=np;i++)add(L[i],U[i],'web','v');
  for(let i=0;i<np;i++){if(i<np/2)add(L[i],U[i+1],'web','d');else add(U[i],L[i+1],'web','d')}
  for(let i=1;i<np;i++)add(U[i],i,'col');
  M.forEach(m=>{const A=N[m.a],B=N[m.b];m.L=Math.hypot(B.x-A.x,B.y-A.y);m.c=(B.x-A.x)/m.L;m.s=(B.y-A.y)/m.L;
    m.kind=m.g==='deck'?T('deck chord','cordón del tablero'):m.g==='col'?T('column','columna'):m.g==='rib'?(m.k==='lo'?T('lower arch rib','arco inferior'):T('upper arch rib','arco superior')):(m.k==='v'?T('rib vertical','montante del arco'):T('rib diagonal','diagonal del arco'));
    m.nm=N[m.a].nm+'–'+N[m.b].nm});
  const fix=[0,1,2*np+1,2*L[0],2*L[0]+1,2*L[np],2*L[np]+1];
  return {N,M,span,np,pw,type:'arch',dead:cfg.dead,fix,L,U}}
const grpOf=g=>g==='end'||g==='rib'?'top':g==='col'?'web':g==='deck'?'bot':g;
function capac(sec,L){const KLr=L*1000/sec.r,Fe=Math.PI**2*E/KLr**2,lam=FY/Fe,Fcr=lam<=2.25?Math.pow(.658,lam)*FY:.877*Fe;
  return {T:FY*sec.A/1000,C:Fcr*sec.A/1000,Fe,Fcr,lam,KLr}}
function solve(G,sizes,loads){const n=G.N.length,dof=2*n,K=new Float64Array(dof*dof),F=new Float64Array(dof);
  G.M.forEach(m=>{const s=SEC[sizes[grpOf(m.g)]];m.sec=s;m.k=E*s.A/(m.L*1000);
    const c=m.c,sn=m.s,kk=[[c*c,c*sn],[c*sn,sn*sn]],ids=[2*m.a,2*m.a+1,2*m.b,2*m.b+1];
    for(let i=0;i<4;i++)for(let j=0;j<4;j++){const sg=((i<2)===(j<2))?1:-1;K[ids[i]*dof+ids[j]]+=sg*m.k*kk[i%2][j%2]}});
  loads.forEach(([node,fy])=>{F[2*node+1]+=fy});
  const fixed=G.fix||[0,1,2*G.np+1],free=[];for(let i=0;i<dof;i++)if(!fixed.includes(i))free.push(i);
  const nf=free.length,A=new Float64Array(nf*nf),b=new Float64Array(nf);
  for(let i=0;i<nf;i++){b[i]=F[free[i]];for(let j=0;j<nf;j++)A[i*nf+j]=K[free[i]*dof+free[j]]}
  for(let i=0;i<nf;i++){let p=i;for(let r=i+1;r<nf;r++)if(Math.abs(A[r*nf+i])>Math.abs(A[p*nf+i]))p=r;
    if(p!==i){for(let j=0;j<nf;j++){const t=A[i*nf+j];A[i*nf+j]=A[p*nf+j];A[p*nf+j]=t}const t=b[i];b[i]=b[p];b[p]=t}
    for(let r=i+1;r<nf;r++){const f=A[r*nf+i]/A[i*nf+i];if(!f)continue;for(let j=i;j<nf;j++)A[r*nf+j]-=f*A[i*nf+j];b[r]-=f*b[i]}}
  const x=new Float64Array(nf);for(let i=nf-1;i>=0;i--){let s=b[i];for(let j=i+1;j<nf;j++)s-=A[i*nf+j]*x[j];x[i]=s/A[i*nf+i]}
  const u=new Float64Array(dof);free.forEach((d,i)=>u[d]=x[i]);
  const N=G.M.map(m=>m.k*((u[2*m.b]-u[2*m.a])*m.c+(u[2*m.b+1]-u[2*m.a+1])*m.s));
  return {u,N}}
/* vehicles: axles as [distance behind the front axle (m), load (kN)]; lane is a uniform load (kN/m) while it is on the bridge */
const VEH={
 hl93:{nm:'HL-93',lab:T('HL-93 design truck (AASHTO)','Camión de diseño HL-93 (AASHTO)'),ax:[[0,35],[4.3,145],[8.6,145]],lane:9.3,len:8.6,t:33.1},
 pe48:{nm:'48 t',lab:T('Heaviest legal truck in Peru (48 t)','Camión más pesado permitido en Perú (48 t)'),ax:[[0,78.5],[4.2,78.5],[5.5,78.5],[11.5,78.5],[12.8,78.5],[14.1,78.5]],lane:0,len:14.1,t:48},
 car:{nm:T('Car','Auto'),lab:T('One car (2.0 t)','Un auto (2.0 t)'),ax:[[0,9.8],[2.7,9.8]],lane:0,len:2.7,t:2},
 jam:{nm:T('Traffic jam','Atasco'),lab:T('A jam of cars, 2.0 t every 6 m','Un atasco de autos, 2.0 t cada 6 m'),jam:true,lane:0,len:0,t:2}};
function loadsAt(G,front,mult,vk){const L=[],np=G.np,pw=G.pw,span=G.span,v=VEH[vk||'hl93'];for(let i=0;i<=np;i++)L.push([i,-(i===0||i===np?pw/2:pw)*G.dead]);
  const put=(x,P)=>{if(x<0||x>span)return;const k=Math.min(np-1,Math.floor(x/pw)),f=(x-k*pw)/pw;L.push([k,-P*(1-f)]);L.push([k+1,-P*f])};
  let ax=v.ax;if(v.jam){ax=[];for(let d=0;d<span+60;d+=6){ax.push([d,9.8],[d+2.7,9.8])}}
  ax.forEach(([d,P])=>put(front-d,P*mult/2));
  if(v.lane&&front>0){/* the lane load is the traffic behind the truck: it covers the deck from the entrance up to the truck's front */
    const e=Math.min(span,front),w=v.lane*mult/2;for(let i=0;i<=np;i++){const a=Math.max(0,i*pw-pw/2),b=Math.min(e,i*pw+pw/2,span);if(b>a)L.push([i,-(b-a)*w])}}
  return L}
const util=(m,n)=>{const c=capac(m.sec,m.L);return n>=0?n/c.T:-n/c.C};
const fendOf=(G,vk)=>{const v=VEH[vk||'hl93'];return G.span+(v.jam?G.span:v.len)};
function envelope(G,sz,mult,vk,step=.25){const ev=G.M.map(()=>({u:0,N:0,f:0,mx:0,mn:0})),IL=[];let dmax=0;const fe=fendOf(G,vk);
  for(let f=0;f<=fe+1e-9;f+=step){const r=solve(G,sz,loadsAt(G,f,mult,vk));IL.push(r.N);
    r.N.forEach((n,i)=>{const e=ev[i],ut=util(G.M[i],n);e.mx=Math.max(e.mx,n);e.mn=Math.min(e.mn,n);if(ut>e.u){e.u=ut;e.N=n;e.f=f}});
    for(let k=0;k<=G.np;k++)dmax=Math.max(dmax,-r.u[2*k+1])}
  return {ev,dmax,IL,fe,step}}
const steelKg=(G,sz)=>2*G.M.reduce((s,m)=>s+SEC[sz[grpOf(m.g)]].A*1e-6*m.L*RHO,0);
const f0=(v,d=0)=>v.toLocaleString(LOC,{minimumFractionDigits:d,maximumFractionDigits:d});
/* scenarios */
const SCN={
 canyon:{nm:T('Canyon','Cañón'),sub:T('Pratt, Howe or Warren · 24 m','Pratt, Howe o Warren · 24 m'),span:24,np:6,h:4,dead:15,types:['pratt','howe','warren'],sizes:['S','M','L']},
 river:{nm:T('Wide river','Río ancho'),sub:T('Warren over the water · 36 m','Warren sobre el agua · 36 m'),span:36,np:9,h:4.5,dead:15,types:['warren','pratt','howe'],sizes:['M','L','XL']},
 peru:{nm:T('Peru · Arequipa','Perú · Arequipa'),sub:T('Over the Chili river · 30 m','Sobre el río Chili · 30 m'),span:30,np:6,h:5,dead:15,types:['howe','pratt','warren'],sizes:['M','L','XL']},
 arch:{nm:T('Arch over a gorge','Arco sobre un cañón'),sub:T('Steel deck arch · 80 m','Arco de acero bajo el tablero · 80 m'),span:80,np:16,yd:23,rise:18,depth:4,dead:15,types:['arch'],sizes:['M','L','XL','XXL']},
 usa:{nm:T('USA · Parker truss','EE. UU. · armadura Parker'),sub:T('Highway through truss · 48 m','Armadura de paso, carretera · 48 m'),span:48,np:8,hAt:i=>6+2.2*Math.sin(Math.PI*i/8),dead:25,types:['parker'],sizes:['M','L','XL','XXL']}};
const scnGeom=(k,type)=>type==='arch'?archGeom(SCN[k]):geom(type==='parker'?'pratt':type,SCN[k]);
/* ---------- the lab: five bridges, four kinds of traffic ---------- */
const MEDAL={canyon:[5500,8500],river:[15400,18000],peru:[10600,10600],usa:[24600,27600],arch:[96000,91000]};
const DEF={canyon:{type:'pratt',sz:{top:'M',bot:'M',web:'S'}},river:{type:'warren',sz:{top:'L',bot:'L',web:'M'}},peru:{type:'howe',sz:{top:'M',bot:'M',web:'M'}},usa:{type:'parker',sz:{top:'XL',bot:'L',web:'M'}},arch:{type:'arch',sz:{top:'L',bot:'M',web:'L'}}};
const ST={scn:'canyon',type:'pratt',sz:{top:'M',bot:'M',web:'S'},veh:'hl93',mult:1,sel:-1,guess:-1,driving:false,fail:null,front:-3,won:{canyon:[0,0,0],river:[0,0,0],peru:[0,0,0],usa:[0,0,0],arch:[0,0,0]},lastFail:null};
let G=scnGeom(ST.scn,ST.type),ENV=null,FEND=fendOf(G,ST.veh);
const TNM={pratt:'Pratt',howe:'Howe',warren:'Warren',parker:'Parker',arch:T('Deck arch','Arco bajo el tablero')};
const VNM={hl93:['HL-93',T('33 t + lane','33 t + carril')],pe48:[T('Peru truck','Camión Perú'),'48 t'],car:[T('Car','Auto'),'2 t'],jam:[T('Jam','Atasco'),T('cars','autos')]};
const HINT=(t)=>`<small class="chint">${t}</small>`;
function ctlHTML(){const sc=SCN[ST.scn],AR=ST.scn==='arch';return `<div class="stp"><div><h4 class="st">${T('1 · Bridge','1 · Puente')}</h4>${HINT(T('Each one is a different place and length.','Cada uno es un lugar y un largo distinto.'))}<div class="seg sc" style="--n:2" data-k="scn">${Object.keys(SCN).map(k=>`<button data-v="${k}">${SCN[k].nm}<small>${SCN[k].sub}</small></button>`).join('')}</div></div>
${sc.types.length>1?`<div><h4>${T('Truss type','Tipo de armadura')}</h4>${HINT(T('The zigzag pattern of the bars. The same tubes can hold in one and fail in another.','El dibujo en zigzag de las barras. Los mismos tubos pueden aguantar en uno y fallar en otro.'))}<div class="seg" style="--n:${sc.types.length}" data-k="type">${sc.types.map(t=>`<button data-v="${t}">${TNM[t]}</button>`).join('')}</div></div>`:''}
</div><div class="stp"><div class="gh"><h4 class="st">${T('2 · Steel tubes','2 · Tubos de acero')}</h4>${HINT(T('Thin tubes weigh less; thick ones hold more. The trick is to hold the load with as little steel as you can.','Los tubos delgados pesan menos y los gruesos aguantan más. El truco es aguantar la carga con el menor acero posible.'))}</div>
${(AR?[['top',T('Arch ribs','Arcos'),T('the two big curved arches','los dos grandes arcos curvos')],['bot',T('Deck chord','Cordón del tablero'),T('the beams right under the road','las vigas justo bajo la pista')],['web',T('Rib bars and columns','Barras del arco y columnas'),T('the short bars inside the arch and the posts that hold up the road','las barras cortas dentro del arco y los postes que sostienen la pista')]]:[['top',T('Top chord and end posts','Cordón superior y postes extremos'),T('the bars along the top and the two slanted end bars','las barras de arriba y las dos barras inclinadas de los extremos')],['bot',T('Bottom chord','Cordón inferior'),T('the bars along the bottom, under the road','las barras de abajo, bajo la pista')],['web',T('Diagonals and verticals','Diagonales y montantes'),T('the bars that zigzag between top and bottom','las barras en zigzag entre arriba y abajo')]]).map(([k,t,hh])=>`<div><h4>${t}</h4>${HINT(hh)}<div class="seg" style="--n:${sc.sizes.length}" data-k="${k}">${sc.sizes.map(s=>`<button data-v="${s}">${s}<small>${SEC[s].b} mm</small></button>`).join('')}</div></div>`).join('')}
</div><div class="stp"><div><h4 class="st">${T('3 · What crosses','3 · Qué cruza')}</h4>${HINT(T('HL-93 is the truck engineers design bridges for.','El HL-93 es el camión con el que los ingenieros diseñan los puentes.'))}<div class="seg" style="--n:4" data-k="veh">${Object.keys(VEH).map(v=>`<button data-v="${v}">${VNM[v][0]}<small>${VNM[v][1]}</small></button>`).join('')}</div></div>
<label class="sl">${T('Weight','Peso')} <b id="mv"></b>${HINT(T('×1 is normal; ×2 is twice as heavy.','×1 es lo normal; ×2 es el doble de pesado.'))}<input type="range" id="mult" min="0.5" max="4" step="0.25" value="${ST.mult}" aria-label="${T('Weight as a multiple of the chosen vehicle','Peso como múltiplo del vehículo elegido')}"></label>
<p class="note" style="margin:0" id="vnote"></p></div><div class="stp"><h4 class="st">${T('4 · Guess, then drive','4 · Adivina y pasa')}</h4>${HINT(T('To guess, tap on the drawing below the bar you think breaks first. Then press the button: the page takes you to the bridge and the traffic starts.','Para adivinar, toca en el dibujo de abajo la barra que crees que se rompe primero. Luego aprieta el botón: la página te lleva al puente y empieza el tránsito.'))}
<div class="btns"><button class="btn pri" id="drive">${T('Drive across','Pasar por el puente')}</button><button class="btn" id="reset">${T('Reset','Reiniciar')}</button></div></div>`}
function wireCtl(){$('ctl').innerHTML=ctlHTML();{const tc=$('toctl');if(tc&&!tc.dataset.w){tc.dataset.w=1;tc.addEventListener('click',()=>{const nh=(document.querySelector('.top')||{offsetHeight:56}).offsetHeight;window.scrollTo({top:scrollY+$('ctl').getBoundingClientRect().top-nh-12,behavior:RM?'auto':'smooth'})})}}
 $('ctl').querySelectorAll('.seg').forEach(g=>g.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{if(ST.driving)return;const k=g.dataset.k,v=b.dataset.v;
  if(k==='scn'){if(v===ST.scn)return;ST.scn=v;ST.type=DEF[v].type;ST.sz={...DEF[v].sz};G=scnGeom(ST.scn,ST.type);ST.sel=-1;ST.guess=-1;wireCtl();scene();rebuild();return}
  if(k==='type'){ST.type=v;G=scnGeom(ST.scn,ST.type);ST.sel=-1;ST.guess=-1}else if(k==='veh'){ST.veh=v;truckFor()}else ST.sz[k]=v;segs();rebuild(k!=='type')})));
 $('mult').addEventListener('input',()=>{ST.mult=+$('mult').value;if(!ST.driving)rebuild(true)});
 $('drive').addEventListener('click',()=>{const bw=$('bw'),r=bw.getBoundingClientRect(),nh=(document.querySelector('.top')||{offsetHeight:56}).offsetHeight,far=r.top<nh||r.top>innerHeight*.35;if(ST.driving||$('drive').dataset.wait)return;if(far){$('drive').dataset.wait=1;window.scrollTo({top:scrollY+r.top-nh-12,behavior:RM?'auto':'smooth'});setTimeout(()=>{delete $('drive').dataset.wait;drive()},RM?0:650)}else drive()});
 $('reset').addEventListener('click',()=>{DR=null;ST.driving=false;$('drive').disabled=false;rebuild(true)});segs()}
const segs=()=>$('ctl').querySelectorAll('.seg').forEach(g=>g.querySelectorAll('button').forEach(b=>{const k=g.dataset.k,v=b.dataset.v;b.setAttribute('aria-pressed',String(k==='scn'?ST.scn===v:k==='type'?ST.type===v:k==='veh'?ST.veh===v:ST.sz[k]===v))}));
const vT=()=>VEH[ST.veh].t*ST.mult;
const mlab=()=>{const v=VEH[ST.veh],m=f0(ST.mult,2).replace(/[.,]?0+$/,'');$('mv').textContent=v.jam?T(`${f0(2*ST.mult,1)} t per car (×${m})`,`${f0(2*ST.mult,1)} t por auto (×${m})`):`${f0(vT())} t (×${m} ${v.nm})`;
 $('vnote').textContent=ST.veh==='hl93'?T('HL-93: the 33 t design truck plus a 9.3 kN/m lane load, from AASHTO LRFD. Medals use this one.','HL-93: el camión de diseño de 33 t más una carga de carril de 9.3 kN/m, según AASHTO LRFD. Las medallas usan este.'):ST.veh==='pe48'?T('48 t is the heaviest gross weight Peru\'s vehicle rules allow. Here it is spread evenly over 6 axles.','48 t es el peso bruto máximo que permite el reglamento de vehículos del Perú. Aquí se reparte igual entre 6 ejes.'):ST.veh==='car'?T('2.0 t is about the average new US vehicle in 2024 (EPA).','2.0 t es más o menos el promedio de un vehículo nuevo en EE. UU. en 2024 (EPA).'):T('Cars of 2.0 t bumper to bumper, one every 6 m.','Autos de 2.0 t pegados, uno cada 6 m.')};

/* scene: the drawing scales with the span */
const br=$('br'),DS=30;let KX=25,X0=120,WY=398,DECK=255;const PX=x=>X0+x*KX,PY=y=>DECK-y*KX;
br.innerHTML=`<defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1420"/><stop offset=".55" stop-color="#2a2230"/><stop offset="1" stop-color="#5a3526"/></linearGradient>
<linearGradient id="skyd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1730"/><stop offset=".6" stop-color="#28406a"/><stop offset="1" stop-color="#c77a4a"/></linearGradient>
<linearGradient id="rk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b4a3d"/><stop offset="1" stop-color="#2a211b"/></linearGradient>
<linearGradient id="gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f5a33"/><stop offset="1" stop-color="#1f2b1a"/></linearGradient>
<linearGradient id="wt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f6f86"/><stop offset="1" stop-color="#0f2a36"/></linearGradient>
<linearGradient id="tr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f6f8"/><stop offset="1" stop-color="#b9c2cd"/></linearGradient>
<linearGradient id="cb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff8f3d"/><stop offset="1" stop-color="#c2410c"/></linearGradient>
<linearGradient id="hb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffe9a8" stop-opacity=".55"/><stop offset="1" stop-color="#ffe9a8" stop-opacity="0"/></linearGradient>
<filter id="gl" filterUnits="userSpaceOnUse" x="0" y="0" width="840" height="430"><feGaussianBlur stdDeviation="3.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="gl2" filterUnits="userSpaceOnUse" x="0" y="0" width="840" height="430"><feGaussianBlur stdDeviation="6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
</defs>`;
const bg=svgEl('g',{},br),wv1=svgEl('path',{fill:'none',stroke:'#7cc4d8',opacity:.35,'stroke-width':1.5},br),wv2=svgEl('path',{fill:'none',stroke:'#7cc4d8',opacity:.2,'stroke-width':1.2},br);
const truckG=svgEl('g',{},br),deck=svgEl('path',{fill:'#2b323b',stroke:'#59626e','stroke-width':1.5},br),road=svgEl('path',{fill:'none',stroke:'#6b7380','stroke-width':2,'stroke-dasharray':'10 8'},br);
const barsG=svgEl('g',{},br),nodesG=svgEl('g',{},br),lblG=svgEl('g',{},br),fxG=svgEl('g',{},br),hud=svgEl('g',{},br);
const mono='JetBrains Mono, monospace';
function scene(){const sp=G.span;KX=Math.min(25,660/sp);X0=(840-KX*sp)/2;const k=ST.scn;
 const hmax=Math.max(...G.N.map(n=>n.y));DECK=k==='arch'?150:Math.min(262,Math.max(205,60+hmax*KX+70));
 WY=k==='arch'?408:k==='canyon'?398:k==='river'?DECK+52:k==='peru'?DECK+92:DECK+70;bg.innerHTML='';
 svgEl('rect',{width:840,height:430,fill:k==='usa'?'url(#skyd)':'url(#sky)'},bg);
 for(let i=0;i<40;i++){const x=(i*137.5)%840,y=(i*61.3)%150;svgEl('circle',{cx:x,cy:y,r:i%5?0.8:1.3,fill:'#fff',opacity:.12+((i*7)%10)/34},bg)}
 const xl=PX(0),xr=PX(sp);
 if(k==='peru'){svgEl('path',{d:'M380 70 L300 150 L250 188 L210 210 L560 210 L520 190 L470 150Z',fill:'#3a3240'},bg);svgEl('path',{d:'M380 70 L355 95 L368 92 L380 100 L392 92 L405 96Z',fill:'#e9eef4',opacity:.9},bg);
  svgEl('path',{d:'M0 205 L120 168 L210 196 L300 175 L380 205 L520 172 L640 200 L760 176 L840 196 L840 260 L0 260Z',fill:'#262230'},bg);
  svgText(bg,380,62,T('a volcano like El Misti','un volcán como el Misti'),{'text-anchor':'middle','font-size':10.5,fill:'#93a1b2','font-family':mono})}
 else if(k==='usa'){for(let i=0;i<26;i++){const w=18+((i*37)%28),h=30+((i*53)%90),x=i*34-10;svgEl('rect',{x,y:DECK-10-h,width:w,height:h,fill:'#141d2e',opacity:.95},bg);for(let j=0;j<h/14-1;j++)if((i+j)%3)svgEl('rect',{x:x+4,y:DECK-h+j*14,width:w-8,height:3,fill:'#ffcf4d',opacity:.25},bg)}}
 else svgEl('path',{d:'M0 230 L70 170 L130 205 L210 150 L300 200 L380 160 L470 205 L560 145 L650 195 L740 160 L840 200 L840 300 L0 300Z',fill:'#1d1a22',opacity:.85},bg);
 svgEl('rect',{x:0,y:WY,width:840,height:440-WY,fill:'url(#wt)'},bg);
 if(k==='arch'){const ys=PY(-SCN.arch.yd);[-1,1].forEach(sd=>{const x0=sd<0?xl:xr,m=v=>x0+sd*v;svgEl('path',{d:`M${sd<0?0:840} ${DECK+7} L${m(-2)} ${DECK+7} L${m(-10)} ${DECK+50} L${m(4)} ${DECK+95} L${m(-6)} ${DECK+140} L${m(-2)} ${ys+4} L${m(34)} ${ys+16} L${m(24)} ${ys+40} L${m(44)} ${WY} L${m(60)} 430 L${sd<0?0:840} 430Z`,fill:'url(#rk)',stroke:'#7a6555','stroke-width':1},bg);svgEl('rect',{x:x0-12,y:ys-2,width:24,height:12,rx:2,fill:'#8b8f96',stroke:'#5d636b'},bg)})}
 else if(k==='canyon'){[-1,1].forEach(sd=>{const x0=sd<0?xl:xr,d=sd<0?`M0 ${DECK+7} L${x0-4} ${DECK+7} L${x0+6} ${DECK+35} L${x0-8} ${DECK+63} L${x0+10} ${DECK+97} L${x0-6} ${DECK+125} L${x0+4} ${WY} L${x0+22} 430 L0 430Z`:`M840 ${DECK+7} L${x0+4} ${DECK+7} L${x0-6} ${DECK+35} L${x0+8} ${DECK+63} L${x0-10} ${DECK+97} L${x0+6} ${DECK+125} L${x0-4} ${WY} L${x0-22} 430 L840 430Z`;svgEl('path',{d,fill:'url(#rk)',stroke:'#7a6555','stroke-width':1},bg)})}
 else{const fill=k==='peru'?'url(#gr)':'url(#rk)';[-1,1].forEach(sd=>{const x0=sd<0?xl:xr,dx=sd*-1;svgEl('path',{d:sd<0?`M0 ${DECK+7} L${x0+2} ${DECK+7} L${x0+40} ${WY+4} L0 ${WY+4}Z`:`M840 ${DECK+7} L${x0-2} ${DECK+7} L${x0-40} ${WY+4} L840 ${WY+4}Z`,fill,stroke:'#ffffff14'},bg)});
  if(k==='river')[[.25,'#d8dee6'],[.7,'#ff8f3d']].forEach(([fx,c])=>{const x=xl+(xr-xl)*fx;svgEl('path',{d:`M${x-26} ${WY+2} L${x+26} ${WY+2} L${x+18} ${WY+12} L${x-18} ${WY+12}Z`,fill:c},bg);svgEl('rect',{x:x-8,y:WY-10,width:16,height:12,fill:'#e9eef4'},bg)});
  if(k==='peru')for(let i=0;i<9;i++){const x=xl+(xr-xl)*(.08+i*.11),y=WY+3+(i%3)*4;svgEl('ellipse',{cx:x,cy:y,rx:8+(i%3)*3,ry:4,fill:'#6b6258'},bg)}}
 [-1,1].forEach(sd=>{const x0=sd<0?xl:xr;svgEl('rect',{x:sd<0?0:x0,y:DECK+1,width:sd<0?x0:840-x0,height:7,fill:'#3a3f47'},bg);svgEl('rect',{x:sd<0?x0-26:x0-2,y:DECK+3,width:28,height:40,fill:'#8b8f96',stroke:'#5d636b'},bg)});
 if(k==='arch'){const ys=PY(-SCN.arch.yd);svgText(bg,xl+18,ys+26,T('pin','apoyo fijo'),{'font-size':11,fill:'#b9c2cd'});svgText(bg,xr-18,ys+26,T('pin','apoyo fijo'),{'text-anchor':'end','font-size':11,fill:'#b9c2cd'})}else{svgText(bg,xl-6,DECK+59,T('pin','apoyo fijo'),{'text-anchor':'end','font-size':11,fill:'#b9c2cd'});svgText(bg,xr+6,DECK+59,T('roller','apoyo móvil'),{'font-size':11,fill:'#b9c2cd'});}
 svgText(bg,826,22,T('bending drawn 30× larger','deformación dibujada 30× más grande'),{'text-anchor':'end','font-size':11,fill:'#93a1b2','font-family':mono});
 svgText(bg,826,38,`${SCN[k].nm} · ${f0(sp)} m`,{'text-anchor':'end','font-size':11,fill:'#ff8f3d','font-family':mono})}
/* vehicles, drawn at 25 px per metre and scaled with the bridge */
let WH=[],CARS=[];
const carSVG=c=>`<ellipse cx="-31" cy="3" rx="60" ry="3.5" fill="#000" opacity=".35"/><path d="M26 -9 L27 -15 Q26.5 -20.5 20 -21.5 L5 -23 L-11 -32.5 Q-15 -35.5 -22 -35.5 L-50 -35.5 Q-56 -35.5 -60 -32 L-73 -24.5 L-85 -23.5 Q-89.5 -23 -89.5 -18 L-89.5 -9 Q-89.5 -5 -86 -5 L22 -5 Q26 -5 26 -9Z" fill="${c}"/><path d="M26 -9 L-89.5 -9 L-89.5 -6 Q-88 -5 -86 -5 L22 -5 Q26 -5 26 -9Z" fill="#000" opacity=".28"/><path d="M1 -23.6 L-12 -31.6 Q-14.5 -33.6 -19 -33.6 L-35 -33.6 L-35 -23.6Z M-38 -33.6 L-50 -33.6 Q-54.5 -33.6 -57.5 -31 L-68 -24.6 L-38 -23.6Z" fill="#bfe3f5" opacity=".9"/><path d="M-36.5 -33 L-36.5 -8 M2 -22 L2 -9" stroke="#000" stroke-opacity=".3" stroke-width="1.2"/><rect x="-4" y="-21" width="5" height="1.6" rx=".8" fill="#000" opacity=".35"/><rect x="-51" y="-21" width="5" height="1.6" rx=".8" fill="#000" opacity=".35"/><path d="M27 -18 L21 -19 L21 -15.5 L27 -15Z" fill="#ffe9a8"/><rect x="-89.5" y="-21" width="3" height="5" rx="1" fill="#ff3b3b"/><circle cx="4" cy="-6" r="10.5" fill="#0b1016"/><circle cx="-63.5" cy="-6" r="10.5" fill="#0b1016"/>`;
const whl=(x,r=9)=>`<g data-x="${x}"><circle r="${r}" fill="#151a20"/><circle r="${r*.5}" fill="#9aa5b1"/><circle r="${r*.2}" fill="#5d636b"/><path d="M${-r*.45} 0H${r*.45}M0 ${-r*.45}V${r*.45}" stroke="#5d636b" stroke-width="1.4"/></g>`;
function truckFor(){const v=ST.veh;let h='';CARS=[];
 if(v==='hl93')h=`<path d="M10 -64 L150 -96 L150 -32 L10 -40Z" fill="url(#hb)"/><rect x="-236" y="-96" width="200" height="80" rx="7" fill="url(#tr)" stroke="#5d636b" stroke-width="2"/><rect x="-236" y="-40" width="200" height="6" fill="#ff7a1a"/><text x="-136" y="-60" text-anchor="middle" font-size="16" font-weight="700" fill="#5d636b" font-family="${mono}">HL-93</text><rect x="-32" y="-78" width="62" height="62" rx="9" fill="url(#cb)" stroke="#7c2d12" stroke-width="2"/><rect x="-6" y="-70" width="28" height="20" rx="3" fill="#bfe3f5"/><rect x="26" y="-36" width="6" height="8" rx="2" fill="#ffe9a8"/>`+[0,-4.3,-8.6].map(d=>whl(d*25)).join('');
 else if(v==='pe48')h=`<path d="M10 -64 L150 -96 L150 -32 L10 -40Z" fill="url(#hb)"/><rect x="-380" y="-100" width="300" height="84" rx="5" fill="#d8dee6" stroke="#5d636b" stroke-width="2"/><rect x="-380" y="-42" width="300" height="6" fill="#d91f2a"/><text x="-230" y="-62" text-anchor="middle" font-size="16" font-weight="700" fill="#5d636b" font-family="${mono}">48 t</text><rect x="-70" y="-30" width="40" height="8" fill="#2b3036"/><rect x="-34" y="-84" width="66" height="68" rx="9" fill="#2563eb" stroke="#1e3a8a" stroke-width="2"/><rect x="-8" y="-76" width="30" height="20" rx="3" fill="#bfe3f5"/>`+VEH.pe48.ax.map(([d])=>whl(-d*25)).join('');
 else if(v==='car')h=`<path d="M10 -26 L90 -40 L90 -14 L10 -20Z" fill="url(#hb)"/>`+carSVG('#ff7a1a')+[0,-2.7].map(d=>whl(d*25+4,8.2)).join('');
 truckG.innerHTML=h;
 if(v==='jam'){truckG.innerHTML='';const cols=['#ff7a1a','#e9eef4','#4ea8ff','#ffcf4d','#9aa5b1','#d91f2a'];for(let j=0;j<Math.ceil((G.span*2+12)/6)+1;j++){const g=svgEl('g',{},truckG);g.innerHTML=carSVG(cols[j%6])+[0,-2.7].map(d=>whl(d*25+4,8.2)).join('');CARS.push(g)}}
 WH=[...truckG.querySelectorAll('g[data-x]')]}
let BAR=[],LP=null,LAST=null;
function drawStatic(){barsG.innerHTML='';nodesG.innerHTML='';lblG.innerHTML='';BAR=[];const sm=KX<20;
 G.M.forEach((m,i)=>{const o=svgEl('path',{fill:'none',stroke:'#05080c','stroke-linecap':'round'},barsG),b=svgEl('path',{fill:'none','stroke-linecap':'round'},barsG),
  fa=svgEl('path',{fill:'none',stroke:'#fff','stroke-linecap':'round','stroke-dasharray':'2 12','stroke-width':2.4},barsG),fb=svgEl('path',{fill:'none',stroke:'#fff','stroke-linecap':'round','stroke-dasharray':'2 12','stroke-width':2.4},barsG),
  h=svgEl('path',{fill:'none',stroke:'transparent','stroke-width':22,class:'bar'},barsG);BAR.push({o,b,fa,fb,h,ph:0});
  const pick=()=>{if(ST.driving)return;ST.sel=i;if(!ST.fail)ST.guess=i;paint(LAST);whyCard();stepsCard();drawIL()};
  h.addEventListener('click',pick);tip(h,()=>`<b>${m.nm}</b> · ${m.kind}`)});
 const ar=G.type==='arch',lb=n=>!ar||(+n.nm.slice(1))%4===0&&n.nm[0]!=='U'?n.nm:'';
 G.N.forEach(n=>{svgEl('rect',{width:ar?7:sm?10:12,height:ar?7:sm?10:12,rx:ar?2:3,fill:'#2b3542',stroke:'#8a96a6','stroke-width':ar?1:1.5},nodesG);svgText(lblG,0,0,lb(n),{'font-size':sm?9.5:10.5,'text-anchor':'middle',fill:'#93a1b2','font-family':mono})})}
function sagAt(x,sag){if(!sag)return 0;const xf=ST.fail?ST.fail.x:G.span/2;return sag*(.55*Math.sin(Math.PI*Math.max(0,Math.min(G.span,x))/G.span)+.45*Math.exp(-Math.pow((x-xf)/(G.span/5),2)))}
function paint(r,sag=0){LAST=r;const u=r&&r.u,ns=G.type==='arch'?7:KX<20?10:12;
 const P=G.N.map((n,k)=>[PX(n.x)+(u?u[2*k]*DS*KX:0),PY(n.y)-(u?u[2*k+1]*DS*KX:0)+sagAt(n.x,sag)]);LP=P;
 const bot=P.slice(0,G.np+1);deck.setAttribute('d','M'+bot.map(p=>`${p[0]} ${p[1]+1}`).join(' L')+' L'+bot.slice().reverse().map(p=>`${p[0]} ${p[1]+11}`).join(' L')+'Z');
 road.setAttribute('d','M'+bot.map(p=>`${p[0]} ${p[1]+4}`).join(' L'));
 G.M.forEach((m,i)=>{const a=P[m.a],b=P[m.b],B=BAR[i],mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2;let d=`M${a[0]} ${a[1]} L${b[0]} ${b[1]}`;
  const n=r?r.N[i]:0,ut=r?Math.min(1.2,util(m,n)):0,F=ST.fail&&ST.fail.i===i;
  let col=Math.abs(n)<2?'#6b7380':n>0?'#4ea8ff':'#ff8a3d';
  if(F){const k=ST.fail.k;col=ST.fail.flash?'#ffffff':'#ff3b3b';
   if(ST.fail.mode==='buckle'){const nx=-(b[1]-a[1]),ny=b[0]-a[0],nl=Math.hypot(nx,ny);d=`M${a[0]} ${a[1]} Q${mx+nx/nl*34*k} ${my+ny/nl*34*k} ${b[0]} ${b[1]}`}
   else{const g=.06+.14*k;d=`M${a[0]} ${a[1]} L${a[0]+(b[0]-a[0])*(.5-g)} ${a[1]+(b[1]-a[1])*(.5-g)} M${a[0]+(b[0]-a[0])*(.5+g)} ${a[1]+(b[1]-a[1])*(.5+g)} L${b[0]} ${b[1]}`}}
  const w=(F?8:3+9*Math.min(1,ut))*(KX<20?.8:1);B.o.setAttribute('d',d);B.b.setAttribute('d',d);B.o.setAttribute('stroke-width',w+4);B.b.setAttribute('stroke-width',w);B.b.setAttribute('stroke',col);
  B.b.setAttribute('filter',F?'url(#gl2)':ut>.85?'url(#gl)':'');B.b.setAttribute('opacity',F?1:.55+.45*Math.min(1,ut+.1));
  B.fa.setAttribute('d',`M${mx} ${my} L${a[0]} ${a[1]}`);B.fb.setAttribute('d',`M${mx} ${my} L${b[0]} ${b[1]}`);
  const fo=F||Math.abs(n)<2||ST.fail&&ST.fail.k>.2?0:.25+.75*Math.min(1,ut);B.fa.setAttribute('opacity',fo);B.fb.setAttribute('opacity',fo);
  B.dir=n>=0?1:-1;B.sp=20+170*Math.min(1,ut);B.h.setAttribute('d',`M${a[0]} ${a[1]} L${b[0]} ${b[1]}`);
  B.o.setAttribute('opacity',i===ST.sel?1:.9);B.o.setAttribute('stroke',i===ST.sel?'#ffffff':'#05080c')});
 [...nodesG.children].forEach((c,k)=>{c.setAttribute('x',P[k][0]-ns/2);c.setAttribute('y',P[k][1]-ns/2)});
 [...lblG.children].forEach((t,k)=>{t.setAttribute('x',P[k][0]);t.setAttribute('y',P[k][1]+(G.N[k].y?-11:22))})}
const deckY=x=>{if(!LP||x<=0||x>=G.span)return PY(0);const k=Math.min(G.np-1,Math.floor(x/G.pw)),f=(x-k*G.pw)/G.pw;return LP[k][1]*(1-f)+LP[k+1][1]*f};
const TK={free:false,x:0,y:0,vx:0,vy:0,rot:0,hide:false};const SC=()=>KX/25;
function placeTruck(f){const sc=SC(),len=VEH[ST.veh].jam?6:VEH[ST.veh].len;
 if(TK.hide){truckG.style.display='none';return}truckG.style.display='';
 if(CARS.length){truckG.removeAttribute('transform');CARS.forEach((g,j)=>{const x=f-j*6,on=x>-1.5&&x-2.7<G.span+1.5;g.style.display=on||TK.free?'':'none';if(TK.free){g.setAttribute('transform',`translate(${TK.x-j*6*KX} ${TK.y+j*3}) rotate(${TK.rot}) scale(${sc})`);return}const yf=deckY(x),yr=deckY(x-2.7),an=Math.atan2(yf-yr,2.7*KX)*180/Math.PI;g.setAttribute('transform',`translate(${PX(x)} ${yf-6*sc}) rotate(${an}) scale(${sc})`)});}
 else{const on=f>-1.5&&f-len<G.span+1.5;truckG.style.display=on||TK.free?'':'none';
  if(TK.free)truckG.setAttribute('transform',`translate(${TK.x} ${TK.y}) rotate(${TK.rot}) scale(${sc})`);
  else{const yf=deckY(f),yr=deckY(f-len),ang=Math.atan2(yf-yr,len*KX)*180/Math.PI;TK.x=PX(f);TK.y=yf-6*sc;TK.rot=ang;truckG.setAttribute('transform',`translate(${PX(f)} ${yf-6*sc}) rotate(${ang}) scale(${sc})`)}}
 WH.forEach(g=>g.setAttribute('transform',`translate(${g.dataset.x} -6) rotate(${f*25/10*57.3})`));
 const vl=VEH[ST.veh].jam?T('first car','primer auto'):ST.veh==='car'?T('car','auto'):T('front axle','eje delantero');
 $('tpos').textContent=f<0||f-len>G.span?T('vehicle off the bridge','vehículo fuera del puente'):`${vl} ${T('at','en')} ${f0(Math.min(G.span,Math.max(0,f)),1)} m`}
function drawHud(r){hud.innerHTML='';const ut=r?Math.max(...r.N.map((n,i)=>util(G.M[i],n))):0,ui=r?r.N.reduce((a,n,i)=>util(G.M[i],n)>util(G.M[a],r.N[a])?i:a,0):0;
 svgEl('rect',{x:14,y:12,width:232,height:64,rx:12,fill:'#0b1016cc',stroke:ut>=.9?'#ff3b3b':'#ffffff22'},hud);
 svgText(hud,28,32,(VEH[ST.veh].jam?T('TRAFFIC JAM','ATASCO'):`${VEH[ST.veh].nm} ${f0(vT())} t`).toUpperCase(),{'font-size':11,'font-weight':700,fill:'#ff8f3d','font-family':mono,'letter-spacing':'.1em'});
 svgText(hud,28,52,`${T('Hardest bar','Barra más exigida')}: ${G.M[ui].nm}`,{'font-size':12.5,fill:'#e9eef4','font-family':mono});
 svgText(hud,232,52,`${f0(Math.min(ut,9.99)*100)} %`,{'font-size':12.5,'font-weight':700,'text-anchor':'end',fill:ut>=1?'#ff6b6b':ut>.85?'#ffcf4d':'#3ddc97','font-family':mono});
 svgEl('rect',{x:28,y:60,width:204,height:6,rx:3,fill:'#ffffff1a'},hud);svgEl('rect',{x:28,y:60,width:204*Math.min(1,ut),height:6,rx:3,fill:ut>=1?'#ff3b3b':ut>.85?'#ffcf4d':'#3ddc97'},hud)}
const PT=[];function burst(x,y,n,col,sp,up){for(let k=0;k<n;k++){const a=Math.random()*Math.PI*2,v=sp*(.3+Math.random());PT.push({x,y,vx:Math.cos(a)*v,vy:(up?-Math.abs(Math.sin(a))*v*1.4:Math.sin(a)*v)-(up?80:0),l:1,c:col,r:1.5+Math.random()*2.2,e:svgEl('circle',{fill:col},fxG)})}}
let ringT=null;
function kpis(){const kg=steelKg(G,ST.sz),w=ENV.ev.reduce((a,e,i)=>e.u>a.u?{u:e.u,i}:a,{u:0,i:0});
 $('kpis').innerHTML=`<div><b>${f0(kg)} kg</b><span>${G.type==='arch'?T('steel in the two arches','de acero en los dos arcos'):T('steel in the two trusses','de acero en las dos armaduras')}<br><small>${T('less is better: it costs less','menos es mejor: cuesta menos')}</small></span></div><div><b style="color:${w.u>=1?'var(--bad)':w.u>.85?'var(--gold)':'var(--ok)'}">${f0(w.u*100)} %</b><span>${T('how hard the busiest bar works','cuánto trabaja la barra más exigida')} (${G.M[w.i].nm})<br><small>${T('over 100 % it breaks','sobre 100 % se rompe')}</small></span></div><div><b>${f0(ENV.dmax*1000,1)} mm</b><span>${T('how much the road sags','cuánto baja la pista')}<br><small>${T('1/'+f0(G.span/Math.max(ENV.dmax,1e-6))+' of the span','1/'+f0(G.span/Math.max(ENV.dmax,1e-6))+' de la luz')}</small></span></div><div><b>${f0(G.span)} m</b><span>${SCN[ST.scn].nm} · ${TNM[ST.type]}</span></div>`}
const CHN=[[1,'b1',T('Bronze','Bronce')],[2,'b2',T('Silver','Plata')],[3,'b3',T('Gold','Oro')]];
const chDesc=k=>{const c=CHN[k],lim=MEDAL[ST.scn][k-1];return k===0?T('Carry one HL-93 design truck.','Soporta un camión de diseño HL-93.'):T(`Carry ${c[0]} HL-93 trucks with under ${f0(lim)} kg of steel.`,`Soporta ${c[0]} camiones HL-93 con menos de ${f0(lim)} kg de acero.`)};
function chal(){const w=ST.won[ST.scn];$('chal').innerHTML=CHN.map((c,k)=>`<div class="${w[k]?'won':''}"><span class="md ${c[1]}">${w[k]?'★':k+1}</span><span><b>${c[2]} · ${SCN[ST.scn].nm}${w[k]?' · '+T('won','ganada'):''}</b><span>${chDesc(k)}</span></span></div>`).join('')}
function worstIdx(){return ENV.ev.reduce((a,e,i)=>e.u>ENV.ev[a].u?i:a,0)}
function rebuild(keep){mlab();FEND=fendOf(G,ST.veh);ENV=envelope(G,ST.sz,ST.mult,ST.veh);ST.fail=null;TK.free=false;TK.hide=false;PT.forEach(p=>p.e.remove());PT.length=0;
 if(!(keep&&ST.sel>=0&&ST.sel<G.M.length))ST.sel=worstIdx();
 drawStatic();ST.front=-3;const r=solve(G,ST.sz,loadsAt(G,-3,ST.mult,ST.veh));paint(r);placeTruck(-3);drawHud(r);kpis();chal();whyCard();stepsCard();drawIL();
 setMsg('',T('Tap the bar you think will fail first, then press Drive across.','Toca la barra que crees que fallará primero y luego pulsa Pasar por el puente.'))}
function setMsg(c,t,btn){$('msg').className='res '+c;$('msg').innerHTML=`<span>${t}</span>`+(btn?`<button class="btn sm" id="slowb">${T('Replay in slow motion','Repetir en cámara lenta')}</button>`:'');if(btn)$('slowb').addEventListener('click',()=>{const lf=ST.lastFail;rebuild(true);drive(.28,Math.max(-2,lf.f-6))})}
/* influence line */
const il=$('il'),IX=f=>56+f/FEND*764,ilDot=()=>il.querySelector('#ild');
function drawIL(){const i=ST.sel,m=G.M[i],c=capac(m.sec,m.L),st=ENV.step,vals=ENV.IL.map(N=>N[i]),mx=Math.max(c.T,c.C,...vals.map(Math.abs))*1.12,IY=v=>85-v/mx*72;
 $('ilt').textContent=T(`Force in ${m.nm} as the traffic crosses (kN)`,`Fuerza en ${m.nm} mientras cruza el tránsito (kN)`);
 let h=`<rect width="840" height="170" fill="#0a0f15"/><rect x="56" y="${IY(mx)}" width="764" height="${IY(c.T)-IY(mx)}" fill="#ff3b3b14"/><rect x="56" y="${IY(-c.C)}" width="764" height="${IY(-mx)-IY(-c.C)}" fill="#ff3b3b14"/>`;
 h+=`<line x1="56" x2="820" y1="${IY(0)}" y2="${IY(0)}" stroke="#ffffff30"/><line x1="56" x2="820" y1="${IY(c.T)}" y2="${IY(c.T)}" stroke="#4ea8ff" stroke-dasharray="5 5"/><line x1="56" x2="820" y1="${IY(-c.C)}" y2="${IY(-c.C)}" stroke="#ff8a3d" stroke-dasharray="5 5"/>`;
 h+=`<text x="816" y="${IY(c.T)-5}" text-anchor="end" font-size="11" fill="#8cc8ff" font-family="${mono}">${T('yields when pulled','fluye si la jalan')} +${f0(c.T)}</text><text x="816" y="${IY(-c.C)+14}" text-anchor="end" font-size="11" fill="#ffb27a" font-family="${mono}">${T('buckles when pushed','se pandea si la empujan')} −${f0(c.C)}</text>`;
 h+=`<path d="M${vals.map((v,k)=>`${IX(k*st).toFixed(1)} ${IY(v).toFixed(1)}`).join(' L')}" fill="none" stroke="#e9eef4" stroke-width="2.4"/>`;
 const tk=FEND>60?20:FEND>40?10:8;for(let x=0;x<=FEND;x+=tk)h+=`<text x="${IX(x)}" y="164" text-anchor="middle" font-size="10.5" fill="#93a1b2" font-family="${mono}">${x} m</text>`;
 h+=`<text x="50" y="${IY(0)+4}" text-anchor="end" font-size="10.5" fill="#93a1b2" font-family="${mono}">0</text><circle id="ild" r="6" fill="#ff7a1a" stroke="#fff" stroke-width="2" cx="-20" cy="${IY(0)}"/>`;
 il.innerHTML=h;il.dataset.mx=mx}
function ilMove(f,r){const d=ilDot();if(!d)return;const v=r.N[ST.sel],mx=+il.dataset.mx;d.setAttribute('cx',IX(Math.max(0,Math.min(FEND,f))));d.setAttribute('cy',85-v/mx*72)}
let lt=0,DR=null;
function loop(now){requestAnimationFrame(loop);const dt=Math.min(.05,(now-(lt||now))/1000);lt=now;const t=now/1000;
 wv1.setAttribute('d',`M0 ${WY+6} `+Array.from({length:43},(_,k)=>`L${k*20} ${WY+6+Math.sin(k*.8+t*1.6)*2.2}`).join(' '));wv2.setAttribute('d',`M0 ${WY+18} `+Array.from({length:43},(_,k)=>`L${k*20} ${WY+18+Math.sin(k*.6-t*1.1)*1.8}`).join(' '));
 BAR.forEach(B=>{B.ph=(B.ph+dt*B.sp*(DR?DR.sl:1))%14;const o=B.dir>0?-B.ph:B.ph;B.fa.setAttribute('stroke-dashoffset',o);B.fb.setAttribute('stroke-dashoffset',o)});
 for(let k=PT.length-1;k>=0;k--){const p=PT[k];p.vy+=420*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.l-=dt*.9;if(p.l<=0||p.y>440){p.e.remove();PT.splice(k,1);continue}p.e.setAttribute('cx',p.x);p.e.setAttribute('cy',p.y);p.e.setAttribute('r',p.r*p.l+.3);p.e.setAttribute('opacity',p.l)}
 if(ringT!==null){ringT+=dt;const rg=fxG.querySelector('#rg');if(rg){rg.setAttribute('rx',10+ringT*120);rg.setAttribute('ry',3+ringT*14);rg.setAttribute('opacity',Math.max(0,1-ringT))}if(ringT>1.2){ringT=null;rg&&rg.remove()}}
 if(DR)DR.step(dt)}
requestAnimationFrame(loop);
function drive(slow=1,start=-2){if(ST.driving)return;if(ST.fail)rebuild(true);ST.driving=true;$('drive').disabled=true;const g0=ST.guess,run=G.M.map(()=>0);let f=start;const spd=Math.max(4.8,FEND/8);
 setMsg('',slow<1?T('Slow motion…','Cámara lenta…'):T('The traffic is crossing…','El tránsito está cruzando…'));
 DR={sl:slow,step(dt){f+=dt*spd*slow;ST.front=f;const r=solve(G,ST.sz,loadsAt(G,f,ST.mult,ST.veh));let fi=-1,fu=0;
  r.N.forEach((n,i)=>{const ut=util(G.M[i],n);run[i]=Math.max(run[i],ut);if(ut>=1&&ut>fu){fu=ut;fi=i}});
  paint(r);placeTruck(f);drawHud(r);ilMove(f,r);
  if(fi>=0){const m=G.M[fi],n=r.N[fi],c=capac(m.sec,m.L);ST.fail={i:fi,k:0,mode:n<0?'buckle':'yield',f,N:n,cap:n<0?c.C:c.T,x:(G.N[m.a].x+G.N[m.b].x)/2,flash:true};ST.lastFail={...ST.fail};ST.sel=fi;crash(r,g0,slow);return}
  if(f>FEND+2){DR=null;ST.driving=false;$('drive').disabled=false;const w=run.reduce((a,v,i)=>v>run[a]?i:a,0),m=G.M[w],kg=steelKg(G,ST.sz);
   let nw='';if(ST.veh==='hl93')CHN.forEach((c,k)=>{const lim=k?MEDAL[ST.scn][k-1]:1e9;if(!ST.won[ST.scn][k]&&ST.mult>=c[0]&&kg<lim){ST.won[ST.scn][k]=1;nw=c[2]}});chal();
   setMsg('ok',T(`It held. The hardest-working bar was ${m.nm} (${m.kind}), at ${f0(run[w]*100)} % of its capacity.`,`Aguantó. La barra más exigida fue ${m.nm} (${m.kind}), al ${f0(run[w]*100)} % de su capacidad.`)+(g0>=0?(g0===w?T(' You picked the right bar.',' Elegiste la barra correcta.'):T(` You picked ${G.M[g0].nm}.`,` Tú elegiste ${G.M[g0].nm}.`)):'')+(nw?` ★ ${T('Medal','Medalla')}: ${nw}!`:''));
   ST.sel=w;whyCard();stepsCard();drawIL()}}}}
function crash(r,g0,slow){const F=ST.fail,m=G.M[F.i],bw=$('bw');let t=0,fell=false;const s=Math.min(1,slow*1.6);
 const a=LP[m.a],b=LP[m.b];burst((a[0]+b[0])/2,(a[1]+b[1])/2,34,'#ffb35c',260,false);burst((a[0]+b[0])/2,(a[1]+b[1])/2,14,'#ffffff',180,false);
 bw.classList.remove('shake','flash');void bw.offsetWidth;bw.classList.add('shake','flash');
 DR={sl:slow,step(dt){t+=dt*s;F.flash=t<.6&&Math.floor(t*14)%2===0;F.k=Math.min(1,t/1.1);const sag=t<.35?0:Math.min(1,Math.pow((t-.35)/1.4,1.6))*Math.min(130,WY-DECK-20);paint(r,sag);
  if(!TK.free&&sag>45){TK.free=true;TK.vx=40;TK.vy=-20}
  if(TK.free&&!TK.hide){TK.vy+=520*dt*s;TK.x+=TK.vx*dt*s;TK.y+=TK.vy*dt*s;TK.rot+=48*dt*s;if(TK.y>WY-6){TK.hide=true;burst(TK.x-60*SC(),WY,46,'#cfeaf4',230,true);ringT=0;fxG.insertAdjacentHTML('beforeend',`<ellipse id="rg" cx="${TK.x-60*SC()}" cy="${WY+4}" rx="10" ry="3" fill="none" stroke="#cfeaf4" stroke-width="2"/>`);if(!fell){fell=true;bw.classList.remove('shake');void bw.offsetWidth;bw.classList.add('shake')}}}
  placeTruck(F.f);if(t>.05&&t<.3&&Math.random()<.5)burst((a[0]+b[0])/2,(a[1]+b[1])/2,4,'#ffcf4d',200,false);
  if(t>3.2){DR=null;ST.driving=false;$('drive').disabled=false;
   setMsg('bad',T(`${m.nm} (${m.kind}) ${F.mode==='buckle'?'buckled':'yielded'} with the traffic at ${f0(Math.max(0,Math.min(G.span,F.f)),1)} m. It had to carry ${f0(Math.abs(F.N))} kN but could take only ${f0(F.cap)} kN.`,`${m.nm} (${m.kind}) ${F.mode==='buckle'?'se pandeó':'fluyó'} con el tránsito en ${f0(Math.max(0,Math.min(G.span,F.f)),1)} m. Tenía que llevar ${f0(Math.abs(F.N))} kN y solo aguantaba ${f0(F.cap)} kN.`)+(g0>=0?(g0===F.i?T(' You called it.',' Lo adivinaste.'):T(` You picked ${G.M[g0].nm}.`,` Tú elegiste ${G.M[g0].nm}.`)):''),true);
   whyCard();stepsCard();drawIL()}}}}
wireCtl();scene();truckFor();
/* ---------- why card and steps ---------- */
const GRP={top:T('top chord and end posts','cordón superior y postes extremos'),bot:T('bottom chord','cordón inferior'),web:T('diagonals and verticals','diagonales y montantes')};
function whyCard(){const i=ST.sel,m=G.M[i],e=ENV.ev[i],c=capac(m.sec,m.L),n=e.N,isC=n<0,ut=e.u,sec=m.sec;
  const zero=Math.abs(e.mx)<2&&Math.abs(e.mn)<2;
  const tg=zero?`<span class="tg z">${T('almost no force','casi sin fuerza')}</span>`:isC?`<span class="tg c">${T('pushed (compression)','empujada (compresión)')}</span>`:`<span class="tg t">${T('pulled (tension)','jalada (tracción)')}</span>`;
  const col=ut>=1?'var(--bad)':ut>.85?'var(--gold)':'var(--ok)';
  const rev=e.mx>2&&e.mn<-2?T(` As the truck moves, this bar switches between pulled (up to ${f0(e.mx)} kN) and pushed (down to ${f0(e.mn)} kN).`,` Mientras avanza el camión, esta barra pasa de jalada (hasta ${f0(e.mx)} kN) a empujada (hasta ${f0(e.mn)} kN).`):'';
  const ex=zero?T('With loads only on the bottom joints, this bar carries almost nothing. It still matters: it keeps the joints in place and shortens other bars.','Con cargas solo en los nudos de abajo, esta barra casi no lleva fuerza. Igual sirve: mantiene los nudos en su sitio y acorta otras barras.')
   :isC?T(`This bar is being pushed. A long, slender bar bows sideways and <b>buckles</b> before the steel itself gives up. Its length is ${f0(m.L,2)} m and its slenderness KL/r = ${f0(c.KLr)}, so it can take ${f0(c.C)} kN instead of the ${f0(c.T)} kN the steel could carry if it didn't buckle.`,`Esta barra está empujada. Una barra larga y esbelta se dobla de lado y se <b>pandea</b> antes de que el acero mismo falle. Mide ${f0(m.L,2)} m y su esbeltez es KL/r = ${f0(c.KLr)}, así que aguanta ${f0(c.C)} kN en vez de los ${f0(c.T)} kN que llevaría el acero si no se pandeara.`)
   :T(`This bar is being pulled. Steel stretches and then <b>yields</b> when the stress reaches Fy = ${FY} MPa, so its capacity is simply Fy·A = ${f0(c.T)} kN. Length doesn't matter when a bar is pulled.`,`Esta barra está jalada. El acero se estira y luego <b>fluye</b> cuando el esfuerzo llega a Fy = ${FY} MPa, así que su capacidad es Fy·A = ${f0(c.T)} kN. Cuando la barra está jalada, su largo no importa.`);
  const tipx=ut>=1?T(` <b>To fix it:</b> use a bigger tube for the ${GRP[grpOf(m.g)]}${isC?', or try a truss where this bar is pulled instead of pushed':''}.`,` <b>Para arreglarlo:</b> usa un tubo más grande en ${GRP[grpOf(m.g)]}${isC?', o prueba una armadura donde esta barra esté jalada en vez de empujada':''}.`):'';
  const tn=v=>f0(Math.abs(v)/9.81),pl=zero?T('In plain words: this bar barely carries anything right now, but it keeps the others in place.','En palabras simples: esta barra casi no carga nada ahora, pero mantiene a las demás en su sitio.')
   :T(`In plain words: this bar is being ${isC?'squeezed, like a column':'stretched, like a rope'}. At its worst moment it carries about <b>${tn(n)} t</b> of force and can take about <b>${tn(isC?c.C:c.T)} t</b>${isC?' before it bends sideways':' before the steel starts to give'}. ${ut>=1?'<b>It needed more than it can take, so it broke.</b>':ut>.85?'It holds, but only just.':'It holds with room to spare.'}`,`En palabras simples: esta barra está ${isC?'apretada, como una columna':'estirada, como una cuerda'}. En su peor momento lleva unas <b>${tn(n)} t</b> de fuerza y aguanta unas <b>${tn(isC?c.C:c.T)} t</b>${isC?' antes de doblarse de lado':' antes de que el acero empiece a ceder'}. ${ut>=1?'<b>Necesitó más de lo que aguanta, así que se rompió.</b>':ut>.85?'Aguanta, pero justo.':'Aguanta con margen.'}`);
  $('wc').innerHTML=`<h3>${m.nm} · ${m.kind}</h3>${tg}<p class="plain">${pl}</p>
  <div class="kv"><span>${T('Biggest force (1 t ≈ 9.8 kN)','Mayor fuerza (1 t ≈ 9.8 kN)')}</span><b>${f0(Math.abs(n))} kN</b></div><div class="kv"><span>${T('When the traffic front was at','Cuando el frente del tránsito estaba en')}</span><b>${f0(Math.min(G.span,e.f),2)} m</b></div><div class="kv"><span>${T('Tube','Tubo')}</span><b>${sec.lab}</b></div><div class="kv"><span>${T('Most it can take','Lo máximo que aguanta')}</span><b>${f0(isC?c.C:c.T)} kN</b></div>
  <div class="ubar"><i style="width:${Math.min(100,ut*100)}%;background:${col}"></i></div><div class="abig" style="color:${col}">${f0(ut*100)} % ${T('of its capacity','de su capacidad')}</div>
  <p>${ex}${rev}${tipx}</p>
  <div class="btns"><button class="btn sm" id="real1">${T('Does this happen in real bridges?','¿Esto pasa en puentes reales?')}</button></div>
  <div class="src">${isC?T('Buckling: AISC 360-22, Section E3 (Eq. E3-2 and E3-3). Euler, 1757.','Pandeo: AISC 360-22, sección E3 (ec. E3-2 y E3-3). Euler, 1757.'):T('Tension yielding: AISC 360-22, Section D2 (Pn = Fy·Ag).','Fluencia en tracción: AISC 360-22, sección D2 (Pn = Fy·Ag).')} ${T('Bar force: stiffness method (Hibbeler, Structural Analysis).','Fuerza en la barra: método de rigidez (Hibbeler, Análisis Estructural).')}</div>`;
  $('real1').addEventListener('click',()=>{const id=isC?'cQ':'cI';document.querySelectorAll('.case').forEach(x=>x.classList.toggle('hl',x.id===id));$('real').scrollIntoView({behavior:RM?'auto':'smooth',block:'start'})})}
function stepsCard(){const i=ST.sel,m=G.M[i],e=ENV.ev[i],c=capac(m.sec,m.L),f=e.f,L=loadsAt(G,f,ST.mult,ST.veh),tot=-L.reduce((s,l)=>s+l[1],0),RB=-L.reduce((s,l)=>s+l[1]*G.N[l[0]].x,0)/G.span,RA=tot-RB,n=e.N,isC=n<0,sec=m.sec;
  const V0=VEH[ST.veh],mm=f0(ST.mult,2).replace(/[.,]?0+$/,''),lane=V0.lane?T(` + lane ${f0(V0.lane*ST.mult,1)} kN/m`,` + carril ${f0(V0.lane*ST.mult,1)} kN/m`):'';
  const rows=[['1',T('Traffic','Tránsito'),T(`${mm}× ${V0.lab}, front at x = ${f0(Math.min(G.span,f),2)} m`,`${mm}× ${V0.lab}, frente en x = ${f0(Math.min(G.span,f),2)} m`),V0.jam?T(`${f0(2*ST.mult,1)} t per car`,`${f0(2*ST.mult,1)} t por auto`):`${f0(vT())} t`],
   ['2',T('Load on this truss','Carga en esta armadura'),T(`deck ${G.dead} kN/m + half the traffic${lane}`,`tablero ${G.dead} kN/m + la mitad del tránsito${lane}`),`${f0(tot)} kN`],
   ['3',T('Support reactions','Reacciones en los apoyos'),T('ΣM = 0 about each support','ΣM = 0 respecto a cada apoyo'),`RA = ${f0(RA)} · RB = ${f0(RB)} kN`],
   ['4',T('Bar force','Fuerza en la barra'),T('stiffness method: N = (EA/L)·ΔL','método de rigidez: N = (EA/L)·ΔL'),`N = ${f0(n)} kN`,'big'],
   ['5',T('Tube','Tubo'),T(`square steel tube ${sec.lab}`,`tubo cuadrado de acero ${sec.lab}`),`A = ${f0(sec.A)} mm² · r = ${f0(sec.r,1)} mm`]];
  if(isC)rows.push(['6',T('Slenderness','Esbeltez'),T(`KL/r with K = 1, L = ${f0(m.L,2)} m`,`KL/r con K = 1, L = ${f0(m.L,2)} m`),`${f0(c.KLr)}`],['7',T('Buckling stress','Esfuerzo de pandeo'),`Fe = π²E/(KL/r)² = ${f0(c.Fe)} MPa → AISC E3`,`Fcr = ${f0(c.Fcr)} MPa`],['8',T('Capacity','Capacidad'),'Pn = Fcr·A',`${f0(c.C)} kN`]);
  else rows.push(['6',T('Capacity','Capacidad'),`Pn = Fy·A, Fy = ${FY} MPa`,`${f0(c.T)} kN`]);
  rows.push([String(rows.length+1),T('Utilization','Uso'),'|N| / Pn',`${f0(e.u*100)} %`,e.u>=1?'warn':'ok']);
  steps($('pap'),rows);$('sstep').textContent=T(`${m.nm}, at its worst moment`,`${m.nm}, en su peor momento`)}
rebuild();

/* ---------- real cases, with schematic drawings ---------- */
const svQ=`<svg viewBox="0 0 520 190" role="img" aria-label="${T('Schematic of the Quebec Bridge as it was being built, with the lower chords near the main pier highlighted','Esquema del puente de Quebec durante su construcción, con los cordones inferiores junto al pilar principal resaltados')}"><rect width="520" height="190" fill="#0a0f15"/><rect y="150" width="520" height="40" fill="#0f2a36"/><path d="M0 154 Q130 148 260 154 T520 154" stroke="#7cc4d8" stroke-opacity=".35" fill="none"/>
<path d="M20 120 L190 120 L330 120" stroke="#8a96a6" stroke-width="3" fill="none"/><path d="M20 120 L190 30 L330 112" stroke="#8a96a6" stroke-width="3" fill="none"/>
${[50,80,110,140,170].map(x=>`<path d="M${x} 120 L${x} ${120-(x-20)*90/170} M${x} 120 L${x+30} ${120-(x+10)*90/170}" stroke="#5d6b7c" stroke-width="1.6"/>`).join('')}${[220,250,280,310].map(x=>`<path d="M${x} 120 L${x} ${30+(x-190)*82/140}" stroke="#5d6b7c" stroke-width="1.6"/>`).join('')}
<rect x="182" y="120" width="16" height="32" fill="#8b8f96"/><rect x="12" y="120" width="16" height="32" fill="#8b8f96"/>
<path d="M150 120 L228 120" stroke="#ff3b3b" stroke-width="7" fill="none" filter="drop-shadow(0 0 6px #ff3b3b)"/><path class="flowd in" d="M150 120 L190 120 L228 120" stroke="#fff" stroke-width="2.4" fill="none"/>
<path d="M330 112 L470 112" stroke="#ffffff30" stroke-dasharray="6 6" stroke-width="2"/><text x="400" y="104" fill="#93a1b2" font-size="11" text-anchor="middle" font-family="JetBrains Mono, monospace">${T('not built yet','aún sin construir')}</text>
<text x="190" y="176" fill="#ff8a8a" font-size="12" text-anchor="middle" font-family="JetBrains Mono, monospace">${T('lower chords A9L, A9R (pushed)','cordones inferiores A9L, A9R (empujados)')}</text><text x="508" y="20" fill="#93a1b2" font-size="10.5" text-anchor="end" font-family="JetBrains Mono, monospace">${T('schematic, not to scale','esquema, sin escala')}</text></svg>`;
const svI=`<svg viewBox="0 0 520 190" role="img" aria-label="${T('Schematic of a deck truss bridge like I-35W, with a gusset plate joint highlighted','Esquema de un puente de armadura bajo el tablero como el I-35W, con un nudo de placas de conexión resaltado')}"><rect width="520" height="190" fill="#0a0f15"/><rect y="156" width="520" height="34" fill="#0f2a36"/>
<rect x="10" y="44" width="500" height="8" fill="#59626e"/>${Array.from({length:8},(_,k)=>{const x=40+k*60;return `<path d="M${x} 52 L${x+30} 110 L${x+60} 52" stroke="#8a96a6" stroke-width="2.4" fill="none"/>`}).join('')}<path d="M70 110 L490 110" stroke="#8a96a6" stroke-width="3"/>
<rect x="120" y="110" width="18" height="46" fill="#8b8f96"/><rect x="382" y="110" width="18" height="46" fill="#8b8f96"/>
<circle cx="280" cy="52" r="11" fill="none" stroke="#ff3b3b" stroke-width="3" filter="drop-shadow(0 0 6px #ff3b3b)"><animate attributeName="r" values="9;14;9" dur="1.6s" repeatCount="indefinite"/></circle><path d="M280 30 L280 40" stroke="#ff8a8a" stroke-width="2"/>
<text x="280" y="24" fill="#ff8a8a" font-size="12" text-anchor="middle" font-family="JetBrains Mono, monospace">${T('gusset plates (U10 joint)','placas de conexión (nudo U10)')}</text><text x="508" y="180" fill="#93a1b2" font-size="10.5" text-anchor="end" font-family="JetBrains Mono, monospace">${T('schematic, not to scale','esquema, sin escala')}</text></svg>`;
$('cases').innerHTML=[
 {id:'cQ',yr:'1907',pl:T('Quebec Bridge, Canada','Puente de Quebec, Canadá'),h:T('Pushed bars that were too weak','Barras empujadas demasiado débiles'),sv:svQ,
  p:T('On August 29, 1907, while it was being built, the bridge fell into the St. Lawrence River and 75 workers died. The lower chord members near the main pier (A9L and A9R) were carrying compression. The Royal Commission found that the chords failed because of their defective design: the lacing that should have made their parts work together was too light. The dead load estimate also wasn\'t updated when the main span grew from 1,600 to 1,800 feet.','El 29 de agosto de 1907, mientras se construía, el puente cayó al río San Lorenzo y murieron 75 trabajadores. Los cordones inferiores junto al pilar principal (A9L y A9R) estaban en compresión. La Comisión Real concluyó que esos cordones fallaron por un diseño defectuoso: las celosías que debían hacer trabajar juntas sus partes eran muy livianas. Además, el peso propio estimado no se actualizó cuando el tramo principal creció de 1,600 a 1,800 pies.'),
  s:T('What the lab shows: a pushed bar can fail well below Fy·A when it buckles, and a heavier bridge than planned means bigger forces in every bar.','Lo que muestra el laboratorio: una barra empujada puede fallar muy por debajo de Fy·A cuando se pandea, y un puente más pesado de lo previsto significa fuerzas más grandes en todas las barras.'),src:'https://www.structuremag.org/article/quebec-bridge-the-first-failure-1907/',sl:'STRUCTURE magazine'},
 {id:'cI',yr:'2007',pl:T('I-35W bridge, Minneapolis, USA','Puente I-35W, Mineápolis, EE. UU.'),h:T('A joint, not a bar, gave way','Falló un nudo, no una barra'),sv:svI,
  p:T('On August 1, 2007, the steel truss bridge over the Mississippi collapsed at rush hour. 13 people died and 145 were injured. The NTSB found the probable cause was the inadequate load capacity, due to a design error, of the gusset plates at the U10 joints, made worse by weight added in earlier work and by construction loads on the deck that day.','El 1 de agosto de 2007, el puente de armadura de acero sobre el Misisipi colapsó en hora punta. Murieron 13 personas y 145 resultaron heridas. La NTSB concluyó que la causa probable fue la capacidad insuficiente, por un error de diseño, de las placas de conexión en los nudos U10, agravada por el peso añadido en obras anteriores y por las cargas de construcción sobre el tablero ese día.'),
  s:T('What the lab can\'t show: it assumes perfect pin joints that never fail. A real design also has to check every connection, not just the bars.','Lo que el laboratorio no puede mostrar: supone nudos articulados perfectos que nunca fallan. Un diseño real también tiene que revisar cada conexión, no solo las barras.'),src:'https://www.ntsb.gov/investigations/pages/hwy07mh024.aspx',sl:T('NTSB report HWY07MH024','Informe NTSB HWY07MH024')}
].map(c=>`<article class="case" id="${c.id}"><span class="yr">${c.yr}</span><span class="pl">${c.pl}</span><h3>${c.h}</h3>${c.sv}<p>${c.p}</p><div class="lab2">${T('Link to the lab','Relación con el laboratorio')}</div><p>${c.s}</p><div class="src">${T('Source','Fuente')}: <a href="${c.src}" target="_blank" rel="noopener">${c.sl}</a></div></article>`).join('');
$('slist').innerHTML=[
 [T('Bridges, USA','Puentes, EE. UU.'),T('AASHTO <i>LRFD Bridge Design Specifications</i>, 10th edition (2024), the current US bridge code (<a href="https://aashtojournal.transportation.org/?p=35206" target="_blank" rel="noopener">AASHTO Journal, Dec 2024</a>). HL-93 load: design truck of 35, 145 and 145 kN (8, 32 and 32 kip) plus a 9.3 kN/m (0.64 kip/ft) lane load (<a href="https://www.structuremag.org/article/aashto-vehicle-live-loading/" target="_blank" rel="noopener">STRUCTURE magazine</a>). The 32 kip axles are still used in the <a href="https://dot.ca.gov/-/media/dot-media/programs/engineering/documents/caamendments/112026aashto_section-3-a11y.pdf" target="_blank" rel="noopener">Caltrans amendments to the 10th edition (2026)</a>. This page uses the shortest 4.3 m axle spacing and no dynamic load allowance.','AASHTO <i>LRFD Bridge Design Specifications</i>, 10.ª edición (2024), la norma vigente de puentes en EE. UU. (<a href="https://aashtojournal.transportation.org/?p=35206" target="_blank" rel="noopener">AASHTO Journal, dic. 2024</a>). Carga HL-93: camión de diseño de 35, 145 y 145 kN (8, 32 y 32 kip) más una carga de carril de 9.3 kN/m (0.64 kip/pie) (<a href="https://www.structuremag.org/article/aashto-vehicle-live-loading/" target="_blank" rel="noopener">STRUCTURE magazine</a>). Los ejes de 32 kip siguen en las <a href="https://dot.ca.gov/-/media/dot-media/programs/engineering/documents/caamendments/112026aashto_section-3-a11y.pdf" target="_blank" rel="noopener">enmiendas de Caltrans a la 10.ª edición (2026)</a>. Esta página usa la separación más corta de 4.3 m y sin incremento por carga dinámica.')],
 [T('Bridges, Peru','Puentes, Perú'),T('MTC <i>Manual de Puentes</i> (Manual de Carreteras), approved by RD N° 19-2018-MTC/14, still listed among the MTC road standards. It uses the same HL-93 load.','<i>Manual de Puentes</i> del MTC (Manual de Carreteras), aprobado por RD N° 19-2018-MTC/14, que sigue en la lista de normas viales del MTC. Usa la misma carga HL-93.')],
 [T('Steel','Acero'),T('ANSI/AISC 360-22, <i>Specification for Structural Steel Buildings</i>, released in 2023 to replace 360-16 (<a href="https://www.aisc.org/pressreleases/press-releases/aisc-releases-new-version-of-specification-for-structural-steel-buildings-ansiaisc-360-222/" target="_blank" rel="noopener">AISC</a>): Section D2 (tension yielding) and Section E3 (flexural buckling). Peru\'s E.090 <i>Estructuras Metálicas</i> follows the same LRFD approach.','ANSI/AISC 360-22, <i>Specification for Structural Steel Buildings</i>, publicada en 2023 en reemplazo de la 360-16 (<a href="https://www.aisc.org/pressreleases/press-releases/aisc-releases-new-version-of-specification-for-structural-steel-buildings-ansiaisc-360-222/" target="_blank" rel="noopener">AISC</a>): sección D2 (fluencia en tracción) y sección E3 (pandeo por flexión). La norma peruana E.090 <i>Estructuras Metálicas</i> sigue el mismo enfoque LRFD.')],
 [T('Vehicles','Vehículos'),T('Peru: 48 t is the maximum gross vehicle weight in the <i>Reglamento Nacional de Vehículos</i> (DS N° 058-2003-MTC, Art. 37). USA: the average new vehicle weighed 4,354 lb (2.0 t) in model year 2024 (<a href="https://www.epa.gov/system/files/documents/2026-02/420s26001.pdf" target="_blank" rel="noopener">EPA Automotive Trends Report 2025</a>).','Perú: 48 t es el peso bruto vehicular máximo del <i>Reglamento Nacional de Vehículos</i> (DS N° 058-2003-MTC, art. 37). EE. UU.: el vehículo nuevo promedio pesó 4,354 lb (2.0 t) en el año modelo 2024 (<a href="https://www.epa.gov/system/files/documents/2026-02/420s26001.pdf" target="_blank" rel="noopener">EPA Automotive Trends Report 2025</a>).')],
 [T('Truss types','Tipos de armadura'),T('Parker through truss: a Pratt truss with a polygonal top chord, often used for 140 to 225 ft (43 to 69 m) spans (<a href="https://www.odot.org/hqdiv/p-r-div/spansoftime/parkerhrough.htm" target="_blank" rel="noopener">Oklahoma DOT</a>). Method: R. C. Hibbeler, <i>Structural Analysis</i> (method of joints and stiffness method).','Armadura Parker de paso: una Pratt con cordón superior poligonal, usada a menudo en luces de 140 a 225 pies (43 a 69 m) (<a href="https://www.odot.org/hqdiv/p-r-div/spansoftime/parkerhrough.htm" target="_blank" rel="noopener">Oklahoma DOT</a>). Método: R. C. Hibbeler, <i>Análisis Estructural</i> (método de los nudos y método de rigidez).')],
 [T('Arches','Arcos'),T('The New River Gorge Bridge in West Virginia is a steel deck arch: its arch is 1,700 ft (518.1 m) long, the bridge is 3,030 ft (923.6 m) long and 876 ft (267 m) above the river, and it was finished on October 22, 1977, in Cor-ten weathering steel (<a href="https://www.nps.gov/neri/planyourvisit/nrgbridge.htm" target="_blank" rel="noopener">National Park Service</a>). The 80 m arch in this lab is much smaller and is not a model of it.','El puente New River Gorge, en Virginia Occidental, es un arco de acero bajo el tablero: su arco mide 1,700 pies (518.1 m), el puente mide 3,030 pies (923.6 m) de largo y está a 876 pies (267 m) sobre el río. Se terminó el 22 de octubre de 1977, con acero patinable Cor-ten (<a href="https://www.nps.gov/neri/planyourvisit/nrgbridge.htm" target="_blank" rel="noopener">Servicio de Parques Nacionales</a>). El arco de 80 m de este laboratorio es mucho más pequeño y no es un modelo de ese puente.')],
 [T('Arequipa','Arequipa'),T('The Puente de Fierro over the Chili river opened in 1871 for the railway, is 484 m long, had its parts made by the Baltimore Bridge Company and is now for pedestrians and bicycles (<a href="https://larepublica.pe/turismo/2023/10/19/puente-peatonal-en-arequipa-de-484-metros-y-con-mas-de-150-anos-donde-se-ubica-y-como-se-construyo-turismo-puente-de-fierro-atmp-307620" target="_blank" rel="noopener">La República</a>). The Arequipa bridge in this lab is not a model of it.','El Puente de Fierro sobre el río Chili se inauguró en 1871 para el ferrocarril, mide 484 m, sus piezas las hizo la Baltimore Bridge Company y hoy es solo para peatones y bicicletas (<a href="https://larepublica.pe/turismo/2023/10/19/puente-peatonal-en-arequipa-de-484-metros-y-con-mas-de-150-anos-donde-se-ubica-y-como-se-construyo-turismo-puente-de-fierro-atmp-307620" target="_blank" rel="noopener">La República</a>). El puente de Arequipa de este laboratorio no es un modelo de él.')],
 ['1907 · 2007',T('<a href="https://www.structuremag.org/article/quebec-bridge-the-first-failure-1907/" target="_blank" rel="noopener">STRUCTURE magazine, "Quebec Bridge, The First Failure, 1907"</a> and <a href="https://www.ntsb.gov/investigations/pages/hwy07mh024.aspx" target="_blank" rel="noopener">NTSB, Collapse of I-35W Highway Bridge (HWY07MH024)</a>.','<a href="https://www.structuremag.org/article/quebec-bridge-the-first-failure-1907/" target="_blank" rel="noopener">STRUCTURE magazine, "Quebec Bridge, The First Failure, 1907"</a> y <a href="https://www.ntsb.gov/investigations/pages/hwy07mh024.aspx" target="_blank" rel="noopener">NTSB, Collapse of I-35W Highway Bridge (HWY07MH024)</a>.')],
 [T('Limits','Límites'),T('Simplified model: pin joints, no self-weight of the trusses, an assumed deck weight (15 kN/m per truss, 25 kN/m on the wider US deck), no dynamic load allowance and no load or resistance factors. Traffic is split equally between the two trusses. The arch is pinned at both ends and its deck only rests on the columns. The 3D film shows the order of events, not a real collapse simulation.','Modelo simplificado: nudos articulados, sin peso propio de las armaduras, un peso de tablero supuesto (15 kN/m por armadura, 25 kN/m en el tablero más ancho de EE. UU.), sin incremento por carga dinámica y sin factores de carga ni de resistencia. El tránsito se reparte igual entre las dos armaduras. El arco está articulado en ambos extremos y su tablero solo se apoya en las columnas. La película 3D muestra el orden de los hechos, no una simulación real de colapso.')]
].map(([k,t])=>`<li><b>${k}</b>${t}</li>`).join('');

/* ---------- the scroll film ---------- */
(()=>{const G3=scnGeom('arch','arch'),SZ={top:'L',bot:'M',web:'XL'},HM=3,s=.1,W=.5,DSC=12,YD=SCN.arch.yd*.1,RIV=-YD-1.7,SPAN=G3.span,NP=G3.np,PW=G3.pw,FEND=fendOf(G3,'hl93'),TRUCK=VEH.hl93.t,LA=(f,m)=>loadsAt(G3,f,m,'hl93'),half=SPAN*s/2,NCH=7,TS=s/.15;
 const sm=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)},cl01=x=>Math.max(0,Math.min(1,x)),hash=n=>{const v=Math.sin(n*127.1+311.7)*43758.5453;return v-Math.floor(v)};
 const DEADR=solve(G3,SZ,LA(-99,1)),ENV1=envelope(G3,SZ,1,'hl93');
 let FF=null;for(let f=-1;f<FEND+1&&!FF;f+=.05){const r=solve(G3,SZ,LA(f,HM));r.N.forEach((n,i)=>{if(!FF&&util(G3.M[i],n)>=1)FF={f,i,r,mode:n<0?'buckle':'yield'}})}
 const FMI=FF.i,fm=G3.M[FF.i],fx=(G3.N[fm.a].x+G3.N[fm.b].x)/2,SPL=Math.min(SPAN-PW,Math.max(PW,Math.round(fx/PW)*PW));
 const idx=nm=>G3.M.findIndex(m=>m.nm===nm);
 /* the mult at which the first bar fails (for the bet) */
 const maxU=m=>Math.max(...envelope(G3,SZ,m,'hl93',.5).ev.map(e=>e.u));let lo=1,hi=6;for(let k=0;k<11;k++){const md=(lo+hi)/2;if(maxU(md)>=1)hi=md;else lo=md}const MSTAR=(lo+hi)/2;
 $('kg2').textContent=f0(steelKg(G3,SZ))+' kg';
 /* ---- chapter games ---- */
 const FOC={i:-1};
 {const Q=['L0–L1','L2–U2','U4–D4','U7–U8'].map(idx);let sc=0,dn=0;
  $('quiz').innerHTML=Q.map((i,k)=>`<div class="qrow" data-k="${k}"><span>${G3.M[i].nm}<small>${G3.M[i].kind}</small></span><button data-a="t">${T('Pulled','Jalada')}</button><button data-a="c">${T('Pushed','Empujada')}</button></div>`).join('')+`<div class="score" id="qs"></div>`;
  $('quiz').querySelectorAll('.qrow').forEach(r=>{const i=Q[+r.dataset.k],ans=DEADR.N[i]>=0?'t':'c';
   r.addEventListener('pointerenter',()=>FOC.i=i);r.addEventListener('pointerleave',()=>FOC.i=-1);
   r.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{if(r.classList.contains('ok')||r.classList.contains('no'))return;const good=b.dataset.a===ans;r.classList.add(good?'ok':'no');b.classList.add('ch1');FOC.i=i;dn++;if(good)sc++;
    $('qs').textContent=T(`${sc} of ${dn} right`,`${sc} de ${dn} correctas`)+(dn===4?(sc===4?T(' · perfect','· perfecto'):T(' · in an arch almost everything is pushed; only some short verticals of the rib are pulled',' · en un arco casi todo va empujado; solo algunos montantes cortos del arco van jalados')):'')}))})}
 {const w=ENV1.ev.reduce((a,e,i)=>e.u>ENV1.ev[a].u?i:a,0),opts=[w,idx('U4–D4'),idx('L5–U6')].filter((v,i,a)=>a.indexOf(v)===i);opts.sort((a,b)=>hash(a)-hash(b));
  $('pick').innerHTML=`<b style="font:700 13px var(--fm)">${T('Which bar works hardest while it crosses?','¿Qué barra trabaja más mientras cruza?')}</b>`+opts.map(i=>`<button data-i="${i}"><span>${G3.M[i].nm} · ${G3.M[i].kind}</span><span class="v"></span></button>`).join('')+`<div class="reveal" id="pr"></div>`;
  $('pick').querySelectorAll('button').forEach(b=>{const i=+b.dataset.i;b.addEventListener('pointerenter',()=>FOC.i=i);b.addEventListener('pointerleave',()=>FOC.i=-1);
   b.addEventListener('click',()=>{$('pick').querySelectorAll('button').forEach(x=>{const j=+x.dataset.i;x.querySelector('.v').textContent=f0(ENV1.ev[j].u*100)+' %';x.classList.toggle('ok',j===w);x.classList.toggle('no',x===b&&j!==w)});
    $('pr').textContent=i===w?T('Right. The arch ribs next to the rock carry the whole push of the arch into the canyon walls.','Correcto. Los arcos junto a la roca llevan todo el empuje del arco a las paredes del cañón.'):T(`Not this one. ${G3.M[w].nm} works hardest: it carries the push of the arch into the canyon wall.`,`Esta no. ${G3.M[w].nm} es la que más trabaja: lleva el empuje del arco a la pared del cañón.`)})})}
 {const sec=SEC[SZ[grpOf(fm.g)]],ep=fm;$('p4t').innerHTML=T(`The bar that will give up later is <b>${fm.nm}</b>, a ${fm.kind} ${f0(fm.L,1)} m long made of a ${sec.lab} tube. A pushed bar doesn't wait for the steel to yield: it bows sideways and buckles, and the longer it is, the less it holds. Try it:`,`La barra que fallará después es <b>${fm.nm}</b>, un ${fm.kind} de ${f0(fm.L,1)} m hecho con un tubo de ${sec.lab}. Una barra empujada no espera a que el acero fluya: se dobla de lado y se pandea, y mientras más larga, menos aguanta. Pruébalo:`);$('buck').innerHTML=`<label class="sl">${T('Length of a '+sec.lab+' tube','Largo de un tubo de '+sec.lab)} <b id="bl"></b><input type="range" id="bL" min="1" max="12" step="0.1" value="${f0(ep.L,1).replace(',','.')}"></label><svg id="bsv" viewBox="0 0 400 190" role="img" aria-label="${T('Capacity of a pushed tube against its length','Capacidad de un tubo empujado según su largo')}"></svg><p class="note" id="bn" style="margin:8px 0 0"></p>`;
  const X=L=>40+(L-1)/11*345,mx=sec.A*FY/1000,Y=v=>160-v/mx*135,pts=[];for(let L=1;L<=12.001;L+=.1)pts.push(`${X(L).toFixed(1)} ${Y(capac(sec,L).C).toFixed(1)}`);
  const dr=()=>{const L=+$('bL').value,c=capac(sec,L);$('bl').textContent=f0(L,1)+' m';
   $('bsv').innerHTML=`<line x1="40" x2="385" y1="${Y(mx)}" y2="${Y(mx)}" stroke="#4ea8ff" stroke-dasharray="5 5"/><text x="385" y="${Y(mx)-6}" text-anchor="end" font-size="10.5" fill="#8cc8ff" font-family="JetBrains Mono, monospace">${T('if pulled','si la jalan')} ${f0(mx)} kN</text><path d="M${pts.join(' L')}" fill="none" stroke="#ff8a3d" stroke-width="2.6"/><line x1="${X(ep.L)}" x2="${X(ep.L)}" y1="20" y2="160" stroke="#ffffff30" stroke-dasharray="3 4"/><text x="${X(ep.L)+4}" y="30" font-size="10" fill="#93a1b2" font-family="JetBrains Mono, monospace">${ep.nm}</text><circle cx="${X(L)}" cy="${Y(c.C)}" r="6" fill="#ff7a1a" stroke="#fff" stroke-width="2"/><line x1="40" x2="385" y1="160" y2="160" stroke="#ffffff30"/>${[2,4,6,8,10,12].map(v=>`<text x="${X(v)}" y="178" text-anchor="middle" font-size="10" fill="#93a1b2" font-family="JetBrains Mono, monospace">${v} m</text>`).join('')}`;
   $('bn').innerHTML=T(`Pushed, it holds <b>${f0(c.C)} kN</b>, ${f0(c.C/mx*100)} % of what it would hold if pulled. KL/r = ${f0(c.KLr)}.`,`Empujado aguanta <b>${f0(c.C)} kN</b>, el ${f0(c.C/mx*100)} % de lo que aguantaría jalado. KL/r = ${f0(c.KLr)}.`)};
  $('bL').addEventListener('input',dr);dr()}
 {$('bet').innerHTML=`<div class="row"><input type="range" id="bm" min="1" max="5" step="0.25" value="2" aria-label="${T('Your bet, in design trucks','Tu apuesta, en camiones de diseño')}"><span class="big" id="bv"></span></div><div class="btns" style="margin-top:8px"><button class="btn pri sm" id="bgo">${T('Place my bet','Apostar')}</button></div><div class="reveal" id="brv"></div>`;
  const up=()=>$('bv').textContent='×'+f0(+$('bm').value,2).replace(/[.,]?0+$/,'');$('bm').addEventListener('input',up);up();
  $('bgo').addEventListener('click',()=>{const b=+$('bm').value,d=Math.abs(b-MSTAR);$('brv').textContent=T(`The first bar fails at about ×${f0(MSTAR,1)} (${f0(MSTAR*TRUCK)} t). `,`La primera barra falla a unos ×${f0(MSTAR,1)} (${f0(MSTAR*TRUCK)} t). `)+(d<.3?T('Great call.','Muy buena apuesta.'):b>MSTAR?T('You trusted it too much.','Le tuviste demasiada fe.'):T('It\'s stronger than you thought.','Es más fuerte de lo que pensabas.'))})}
 /* ---- chapter progress ---- */
 const CHE=[...document.querySelectorAll('.ch')],DOTS=[...$('dots').children];
 DOTS.forEach(b=>b.addEventListener('click',()=>CHE[+b.dataset.ch].scrollIntoView({behavior:RM?'auto':'smooth'})));
 CHE[0].classList.add('in');let lastAct=-1;
 const navH=()=>{const n=document.querySelector('.top');return n?n.offsetHeight:56};
 const target=()=>{const nh=navH(),L=CHE.length-1;for(let i=0;i<=L;i++){const r=CHE[i].getBoundingClientRect(),hh=i===L?Math.max(1,r.height-innerHeight+nh):r.height;if(r.bottom>nh&&(i<L||true))return i+cl01((nh-r.top)/hh)}return CHE.length};
 if(!window.THREE){$('no3d').style.display='block';return}
 /* ---- 3D stage ---- */
 const st=$('stage'),H=makeStage(st,[6.5,.5,9.5],[-.5,-2.2,0],{sun:1.6,sunPos:[-7,4,5],exposure:1.05,shadowBox:8,far:120,fov:40}),{S,C:Cm,R}=H;
 S.background=skyTex('#0a1020','#3b2a3c','#c8643a');S.fog=new THREE.Fog(C('#2a2232'),15,45);
 const o=new THREE.Group();S.add(o);
 const rock=(w,h,d,x,y,seed)=>{const g=new THREE.BoxGeometry(w,h,d,18,14,18),p=g.attributes.position,col=[];
  for(let k=0;k<p.count;k++){const X=p.getX(k),Y=p.getY(k),Z=p.getZ(k),n=Math.sin(X*3.1+seed)*Math.cos(Z*2.3+Y*1.7)*.5+Math.sin(Y*5.3+Z*4.1+seed)*.25+Math.sin(X*7+Z*6)*.08;
   const top=Y>h/2-1e-3;p.setXYZ(k,X+(top?0:n*.22),Y+(top?n*.05:0),Z+(top?0:n*.12));const sh=.75+.25*Math.sin(Y*4+X*2+seed)+.1*n;
   const c=(top?new THREE.Color(0x5a4636):new THREE.Color().setRGB(.42*sh,.29*sh,.2*sh)).convertSRGBToLinear();col.push(c.r,c.g,c.b)}
  g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));g.computeVertexNormals();
  const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:.95}));m.position.set(x,y,0);m.receiveShadow=true;o.add(m);return m};
 [-1,1].forEach((sd,k)=>{rock(5.4,YD+.4,11,sd*(half+2.7),-(YD+.4)/2,k*3.7);{const tp=-YD-.15,bt=RIV-.4;rock(6.2,tp-bt,11,sd*(half-.6+3.1),(tp+bt)/2,k*2.1+5)}
  const pad=new THREE.Mesh(new THREE.BoxGeometry(.5,.18,1.5),STD(0x9a958c,{roughness:.8}));pad.position.set(sd*(half+.05),-YD-.1,0);pad.receiveShadow=pad.castShadow=true;o.add(pad);
  const rd=new THREE.Mesh(new THREE.BoxGeometry(5.4,.04,1.25),STD(0x2b2f35,{roughness:.9}));rd.position.set(sd*(half+2.7),0,0);rd.receiveShadow=true;o.add(rd);
  for(let i=0;i<5;i++){const ln=new THREE.Mesh(new THREE.BoxGeometry(.3,.005,.025),BASIC(0xd8d2c4));ln.position.set(sd*(half+.6+i*.9),.024,0);o.add(ln)}
  const ab=new THREE.Mesh(new THREE.BoxGeometry(.36,.5,1.6),STD(0x9a958c,{roughness:.8}));ab.position.set(sd*(half+.1),-.27,0);o.add(ab)});
 [[-6,-7,2.4],[-1.5,-9,3.2],[4,-8,2.6],[8,-9.5,3],[-9,-6,2]].forEach(([x,z,h])=>{const c=new THREE.Mesh(new THREE.ConeGeometry(h*1.4,h,6),new THREE.MeshStandardMaterial({color:C(0x2a2028),flatShading:true,roughness:1}));c.position.set(x*1.4,RIV+h/2-.2,z*1.2);c.scale.setScalar(1.5);o.add(c)});
 const rg=new THREE.PlaneGeometry(2*half-1,30,44,110);rg.rotateX(-Math.PI/2);const rv0=Float32Array.from(rg.attributes.position.array);
 const river=new THREE.Mesh(rg,new THREE.MeshStandardMaterial({color:C(0x0f3a4c),roughness:.5,metalness:.05,transparent:true,opacity:.96,envMapIntensity:.15}));river.position.y=RIV;o.add(river);
 {const pts=[];for(let k=0;k<300;k++){const a=hash(k)*Math.PI*2,r=20+hash(k+7)*5;pts.push(Math.cos(a)*r,4+hash(k+3)*10,-Math.abs(Math.sin(a)*r)-4)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pts,3));o.add(new THREE.Points(g,new THREE.PointsMaterial({color:0xffffff,size:.05,transparent:true,opacity:.7,fog:false})))}
 /* parts: members on both arches, deck slab, beams, parapets, lane marks and bracing */
 const box=new THREE.BoxGeometry(1,1,1),P=[],STEEL=0x7b5442,GV=5;let DEX=1;
 const grpOrder=m=>m.g==='rib'?0:m.g==='web'?1:m.g==='col'?2:3;
 [-W,W].forEach(z=>G3.M.forEach((m,i)=>{const mat=STD(STEEL,{metalness:.45,roughness:.55,emissive:0x000000}),me=new THREE.Mesh(box,mat);me.castShadow=true;o.add(me);
  const segs=[];if(i===FF.i)for(let k=0;k<5;k++){const sg=new THREE.Mesh(box,mat);sg.visible=false;o.add(sg);segs.push(sg)}
  P.push({t:'m',me,i,z,segs,sz:m.g==='rib'?[.05,.05]:m.g==='deck'?[.09,.03]:m.g==='col'?[.036,.036]:[.024,.024],ord:grpOrder(m),ph:hash(i+z*7),h:hash(i*3+(z>0?1:0)*17)})}));
 const slabM=STD(0x5d6066,{roughness:.9}),parM=STD(0x9a958c,{roughness:.8}),lnM=BASIC(0xe9e2d0),beamM=STD(STEEL,{metalness:.45,roughness:.55}),brm=STD(0x6a4a3c,{metalness:.45,roughness:.55});
 const add=(t,mat,o2,shadow)=>{const me=new THREE.Mesh(box,mat);me.castShadow=!!shadow;me.receiveShadow=true;o.add(me);const pp=Object.assign({t,me},o2);P.push(pp);return pp};
 for(let q=0;q<NP;q++){add('d',slabM,{q,ord:3,h:hash(q+50)},1);[-1,1].forEach(sd=>add('pr',parM,{q,z:sd*(W+.03),ord:3,h:hash(q*2+(sd>0?1:0)+60)},1));add('ln',lnM,{q,ord:3,h:hash(q+75)})}
 G3.N.forEach((n,k)=>{if(n.y)return;add('b',beamM,{k,ord:3,h:hash(k+90)},1)});
 [G3.U,G3.L].forEach((K,f)=>K.forEach((k,j)=>{add('tb',brm,{k,ord:4,h:hash(k+130+f*40)},1);if(j<K.length-1)[[k,K[j+1]],[K[j+1],k]].forEach(([a1,a2],q)=>add('x',brm,{k:a1,k2:a2,ord:4,h:hash(k*7+q+170+f*50)}))}));
 for(let i=1;i<NP;i++){const u=G3.U[i];if(Math.abs(G3.N[u].y)>3)[[u,i],[i,u]].forEach(([a1,a2],q)=>add('x',brm,{k:a1,k2:a2,cx:1,ord:2,h:hash(i*11+q+300)}))}
 const GUS=[];[-W,W].forEach(z=>G3.N.forEach((n,k)=>{const g=new THREE.Mesh(new THREE.BoxGeometry(.08,.08,.03),STD(0x5e4033,{metalness:.45,roughness:.55}));o.add(g);GUS.push({g,k,z})}));
 /* force light */
 const MEM=P.filter(p=>p.t==='m'),K=8,NI=MEM.length*K,im=new THREE.InstancedMesh(new THREE.SphereGeometry(1,8,6),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false}),NI);
 im.instanceMatrix.setUsage(THREE.DynamicDrawUsage);for(let k=0;k<NI;k++)im.setColorAt(k,new THREE.Color(0));im.frustumCulled=false;o.add(im);
 /* trucks, built in metres (front axle at x = 0, road at y = 0) and scaled with the bridge */
 const mkTruck=heavy=>{const g=new THREE.Group(),WH=[],bx=(w,h,d,c,x,y,z=0,op={})=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),STD(c,Object.assign({roughness:.5},op)));m.position.set(x,y,z);m.castShadow=true;g.add(m);return m},
   cy=(r,h,c,x,y,z,rx)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,h,16),STD(c,{metalness:.7,roughness:.3}));m.position.set(x,y,z);if(rx)m.rotation.x=Math.PI/2;else if(rx===0)m.rotation.z=Math.PI/2;m.castShadow=true;g.add(m);return m};
  const cab=heavy?0xb3261e:0xff7a1a,cab2=heavy?0x861b14:0xd65f10;
  bx(.3,.45,2.5,0x2b3036,1.3,.7);bx(1.5,1.3,2.4,cab,.5,1.5,0,{metalness:.35,roughness:.35});bx(.05,.85,1.5,0x3a3f45,1.27,1.55,0,{metalness:.7,roughness:.3});
  bx(2.1,2.0,2.5,cab,-1.0,2.2,0,{metalness:.35,roughness:.35});bx(.05,.85,2.25,0x9fd3ef,.06,2.7,0,{metalness:.6,roughness:.05});[-1,1].forEach(z=>bx(1.2,.7,.05,0x9fd3ef,-.7,2.65,z*1.26,{metalness:.6,roughness:.05}));
  bx(1.2,2.45,2.5,cab2,-2.65,2.32,0,{metalness:.35,roughness:.35});bx(1.6,.4,2.3,cab2,-1.4,3.4,0,{metalness:.35,roughness:.35});
  [-1,1].forEach(z=>{cy(.09,2.4,0xc8ced6,-2.0,2.6,z*1.32);bx(.1,.35,.08,0x2b3036,.15,2.5,z*1.42);cy(.32,1.3,0xb9c2cd,-2.3,.9,z*1.0,0);
   const hl=bx(.03,.18,.32,0xfff3c4,1.46,1.0,z*.9,{emissive:0xffe9a8});hl.material.emissiveIntensity=2;const gl=glowSprite('#ffe9a8',2.6);gl.position.set(1.6,1.0,z*.9);g.add(gl)});
  if(heavy){[-.7,0,.7].forEach(z=>{const b=bx(.22,.14,.22,0xffa000,-1.6,3.68,z,{emissive:0xff8a00});b.material.emissiveIntensity=1.6});bx(.03,.36,2.1,0xffcc00,1.47,.7,0,{emissive:0x664d00})}
  bx(8.0,.32,1.0,0x22262b,-3.6,.85);bx(1.3,.18,1.6,0x3a3f45,-4.3,1.12);
  if(!heavy){bx(8.4,2.75,2.55,0xe9eef4,-7.1,2.62,0,{roughness:.4});bx(8.4,.18,2.57,0xff7a1a,-7.1,1.42);bx(.05,2.6,2.4,0xc8ced6,-11.32,2.62);bx(.15,.2,2.3,0x2b3036,-11.0,.7);bx(.3,.9,.2,0x3a3f45,-4.6,.75,.8)}
  else{bx(8.4,.3,2.55,0x3a3f45,-7.1,1.25);
   const tf=bx(4.6,2.6,2.3,0x4a5058,-7.4,2.7,0,{metalness:.55,roughness:.45});for(let i=0;i<7;i++)[-1,1].forEach(z=>bx(.12,2.1,.28,0x3c4148,-5.6-i*.6,2.6,z*1.27,{metalness:.5,roughness:.5}));
   bx(1.2,.5,1.0,0x5b6169,-6.6,4.25,0,{metalness:.5});[-8.4,-7.4].forEach(x=>cy(.18,.7,0x8a939d,x,4.35,0));
   [-5.3,-9.5].forEach(x=>[-1,1].forEach(z=>bx(.04,1.3,.04,0xb9c2cd,x,2.0,z*1.2,{metalness:.8})));
   bx(.03,.36,2.1,0xffcc00,-11.32,1.0,0,{emissive:0x664d00})}
  const axles=heavy?[[0,1],[-3.7,2],[-4.9,2],[-7.9,2],[-8.6,2],[-9.3,2]]:[[0,1],[-4.3,2],[-8.6,2]],wg=new THREE.CylinderGeometry(.5,.5,.3,20),wm=STD(0x15191e,{roughness:.85}),hm=STD(0x9aa5b1,{metalness:.7,roughness:.3});
  axles.forEach(([x,n])=>(n===1?[-1.05,1.05]:[-1.1,-.78,.78,1.1]).forEach(z=>{const w=new THREE.Group(),t=new THREE.Mesh(wg,wm),hb=new THREE.Mesh(new THREE.CylinderGeometry(.22,.22,.31,10),hm);t.rotation.x=hb.rotation.x=Math.PI/2;w.add(t,hb);w.position.set(x,.5,z);g.add(w);WH.push(w)}));
  g.scale.setScalar(s);o.add(g);return{g,WH}};
 const TD=mkTruck(false),THV=mkTruck(true);
 /* sparks, splash, ring, flash, debris splashes and dust */
 const mkPts=(n,c,sz)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(new Float32Array(n*3),3));const p=new THREE.Points(g,new THREE.PointsMaterial({color:c,size:sz,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false}));p.frustumCulled=false;p.visible=false;o.add(p);return{p,n}};
 const SPK=mkPts(200,0xffb35c,.045),SPLS=mkPts(240,0xcfeaf4,.06),DSP=mkPts(14*18,0xcfeaf4,.05);
 const ring=new THREE.Mesh(new THREE.RingGeometry(.9,1,48),new THREE.MeshBasicMaterial({color:0xcfeaf4,transparent:true,opacity:0,side:THREE.DoubleSide,depthWrite:false}));ring.rotation.x=-Math.PI/2;o.add(ring);
 const flash=new THREE.PointLight(0xff5a2a,0,6);o.add(flash);
 const dustTex=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),gr=x.createRadialGradient(32,32,2,32,32,32);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.5,'rgba(255,255,255,.45)');gr.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=gr;x.fillRect(0,0,64,64);return new THREE.CanvasTexture(c)})();
 const DUST=Array.from({length:36},(_,j)=>{const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:dustTex,color:0xb59a82,transparent:true,opacity:0,depthWrite:false}));sp.visible=false;o.add(sp);return{sp,h:hash(j+400),h2:hash(j+500)}});
 /* labels */
 const N3=k=>V((G3.N[k].x-SPAN/2)*s,G3.N[k].y*s,0),mid=(a,b)=>N3(a).add(N3(b)).multiplyScalar(.5);
 const kk=nm=>G3.N.findIndex(n=>n.nm===nm);
 const LB={bot:callout(o,T('Arch ribs','Arcos'),mid(kk('L4'),kk('L5')).setZ(W),V(0,-.55,.4),'#ffb27a'),ver:callout(o,T('Verticals and diagonals of the rib','Montantes y diagonales del arco'),mid(kk('L3'),kk('U3')).setZ(W),V(-.35,-.45,.4),'#e9eef4'),dia:callout(o,T('Columns','Columnas'),mid(kk('U2'),kk('D2')).setZ(W),V(.35,.35,.4),'#e9eef4'),top:callout(o,T('Deck','Tablero'),mid(kk('D10'),kk('D11')).setZ(W),V(0,.45,.4),'#8cc8ff'),
  ep:callout(o,`${fm.nm} · ${fm.kind} · ${SEC[SZ[grpOf(fm.g)]].lab}`,mid(fm.a,fm.b).setZ(W),V(-.22,.3,.3),'#ff8a3d',.06),brc:callout(o,T('Bracing between the two arches','Arriostres entre los dos arcos'),N3(kk('U12')).setZ(0),V(0,-.5,.2),'#3ddc97'),tri:callout(o,T('A triangle','Un triángulo'),N3(kk('L0')).lerp(N3(kk('U1')),.33).lerp(N3(kk('L1')),.33).setZ(W),V(-.2,.35,.3),'#ffcf4d',.065)};
 const dim=new THREE.Group();o.add(dim);{const m=new THREE.LineBasicMaterial({color:0xffcf4d,transparent:true,opacity:.9});const ln=(a,b)=>dim.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([a,b]),m));const y=.42,z=W+.35;ln(V(-half,y,z),V(half,y,z));ln(V(-half,y-.07,z),V(-half,y+.07,z));ln(V(half,y-.07,z),V(half,y+.07,z));const lb=pill(SPAN+' m','#ffcf4d',.2);lb.position.set(0,y-.16,z);dim.add(lb)}
 const showLB=(c,v)=>{c.lb.visible=c.ln.visible=c.d.visible=v};
 /* ---- geometry of each state; ts is the collapse clock in seconds (0 = standing) ---- */
 const thL=ts=>{if(ts<=0)return 0;if(ts<2.3)return(ts/2.3)**2;const e=ts-2.3;return 1+.06*Math.sin(e*8)*Math.exp(-e*2.5)},thR=ts=>thL(ts-.35);
 const npos=(k,r,ts,side)=>{const n=G3.N[k],p=V((n.x-SPAN/2)*s+(r?r.u[2*k]*DSC*DEX*s:0),n.y*s+(r?r.u[2*k+1]*DSC*DEX*s:0),0);if(!ts||ts<=0)return p;
  const sd=side!==undefined?side:(n.x<SPL-1e-6?0:1),pv=sd?V(half,-YD,0):V(-half,-YD,0),an=sd?.55*thR(ts):-.9*thL(ts),dx=p.x-pv.x,dy=p.y-pv.y;
  return V(pv.x+dx*Math.cos(an)-dy*Math.sin(an),pv.y+dx*Math.sin(an)+dy*Math.cos(an),0)};
 const sideM=m=>((G3.N[m.a].x+G3.N[m.b].x)/2<SPL?0:1);
 const ends=(p,r,ts)=>{if(p.t==='m'){const m=G3.M[p.i],sd=sideM(m),A=npos(m.a,r,ts,sd).setZ(p.z),B=npos(m.b,r,ts,sd).setZ(p.z);if(m.g==='deck'){A.y-=.065;B.y-=.065}return[A,B]}
  if(p.t==='d'||p.t==='pr'||p.t==='ln'){const sd=(p.q+.5)*PW<SPL?0:1,A=npos(p.q,r,ts,sd),B=npos(p.q+1,r,ts,sd);
   if(p.t==='d'){A.y-=.02;B.y-=.02;return[A,B]}
   if(p.t==='pr'){A.y+=.03;B.y+=.03;A.z=B.z=p.z;return[A,B]}
   const A2=A.clone().lerp(B,.2),B2=A.clone().lerp(B,.65);A2.y+=.004;B2.y+=.004;return[A2,B2]}
  if(p.t==='x')return[npos(p.k,r,ts).setZ(-W),npos(p.k2,r,ts).setZ(W)];
  const q=npos(p.k,r,ts);if(p.t==='b')q.y-=.05;return[q.clone().setZ(-W),q.clone().setZ(W)]};
 const exploded=(p)=>{const[A,B]=ends(p,null,0),M=A.clone().add(B).multiplyScalar(.5),ang=(p.h-.5)*1.4,ca=Math.cos(ang),sa=Math.sin(ang),rot=v=>{const d=v.clone().sub(M);return V(M.x+d.x*ca-d.y*sa,M.y+d.x*sa+d.y*ca,M.z+d.z)};
  const O=V(M.x*.5+(p.h-.5)*.6,1.5+p.ord*.35+p.h*.7,(p.t==='m'?(p.z>0?1:-1)*(.6+p.h*.5):(p.h-.5)*.6));return[rot(A).add(O),rot(B).add(O)]};
 const seg=(me,A,B,sx,sz)=>{const d=B.clone().sub(A),L=Math.max(1e-4,d.length());me.position.copy(A).add(B).multiplyScalar(.5);me.scale.set(sx,L,sz);me.quaternion.setFromUnitVectors(V(0,1,0),d.normalize())};
 const sizeOf=p=>p.t==='m'?p.sz:p.t==='d'?[.045,2*W+.1]:p.t==='pr'?[.06,.025]:p.t==='ln'?[.004,.03]:p.t==='x'?[.014,.014]:p.t==='tb'?[.022,.022]:[.05,.05];
 const deckAt=(x,r,ts)=>{if(x<=0||x>=SPAN)return V((x-SPAN/2)*s,0,0);const q=Math.min(NP-1,Math.floor(x/PW)),fr=(x-q*PW)/PW,sd=(q+.5)*PW<SPL?0:1;return npos(q,r,ts,sd).lerp(npos(q+1,r,ts,sd),fr)};
 /* the collapse: how far the deformed shape is exaggerated, when the truck lets go, and when each piece of deck breaks loose */
 const DEXF=3,TSMAX=4.6,TSR=2.3*Math.sqrt(.3);DEX=DEXF;
 const R0=deckAt(FF.f,FF.r,TSR),R1=deckAt(FF.f-8.6,FF.r,TSR),ANG0=Math.atan2(R0.y-R1.y,R0.x-R1.x),VX=-.35,VY=-.2,WR=.8;
 const TW=(()=>{const a=-.5*GV,b=VY,c=R0.y-(RIV-.05);return(-b-Math.sqrt(b*b-4*a*c))/(2*a)})();
 const fallAt=tau=>{const tt=Math.min(tau,TW);let y=R0.y+VY*tt-.5*GV*tt*tt;if(tau>TW)y=RIV-.05-Math.min(.28,(tau-TW)*.09);return{pos:V(R0.x+VX*tt,y,-.25),rot:ANG0+WR*Math.min(tau,TW+.4)}};
 const SPLP=fallAt(TW).pos.clone().add(V(-.5,0,0)),BRK=mid(fm.a,fm.b);{const A=npos(fm.a,FF.r,0),B=npos(fm.b,FF.r,0);BRK.copy(A).add(B).multiplyScalar(.5)}
 const DEB=[];P.forEach(pp=>{let ok=false,xm=0;
  if(pp.t==='d'||pp.t==='pr'||pp.t==='ln'){xm=(pp.q+.5)*PW;ok=true}else if(pp.t==='b'){xm=G3.N[pp.k].x;ok=true}
  else if(pp.t==='m'){const m=G3.M[pp.i];xm=(G3.N[m.a].x+G3.N[m.b].x)/2;ok=m.g==='deck'||m.g==='col'}else if(pp.t==='x'&&pp.cx){xm=G3.N[pp.k].x;ok=true}
  if(!ok||xm<SPL-18||xm>SPL+32)return;
  const td=.12+Math.abs(xm-SPL)/32+pp.h*.1,[a0,b0]=ends(pp,FF.r,td),[a1,b1]=ends(pp,FF.r,td+.04),M0=a0.clone().add(b0).multiplyScalar(.5),v=a1.clone().add(b1).multiplyScalar(.5).sub(M0).multiplyScalar(1/.04);
  v.z+=(pp.h-.5)*.7;v.y+=pp.h*.35;v.x+=(hash(pp.h*77)-.5)*.4;const a=-.5*GV,c=M0.y-(RIV+.02),th=(-v.y-Math.sqrt(v.y*v.y-4*a*c))/(2*a);
  pp.deb={td,a0,b0,M0,v,th,ax:V(pp.h-.5,(hash(pp.h*99)-.5)*.6,1).normalize(),sp:(pp.h<.5?-1:1)*(1.5+pp.h*3.5)};DEB.push(pp)});
 DEX=1;
 const Qd=new THREE.Quaternion();
 const debAt=(pp,ts)=>{const d=pp.deb,dt=Math.max(0,ts-d.td),tt=Math.min(dt,d.th),sink=dt>d.th?Math.min(.2,(dt-d.th)*.1):0,M=d.M0.clone().addScaledVector(d.v,tt);M.y+=-.5*GV*tt*tt-sink;
  Qd.setFromAxisAngle(d.ax,d.sp*Math.min(dt,d.th+.25));return[d.a0.clone().sub(d.M0).applyQuaternion(Qd).add(M),d.b0.clone().sub(d.M0).applyQuaternion(Qd).add(M)]};
 const DSPL=DEB.filter((_,j)=>j%Math.max(1,Math.ceil(DEB.length/14))===0).slice(0,14).map(pp=>{const[A,B]=debAt(pp,pp.deb.td+pp.deb.th);return{t0:pp.deb.td+pp.deb.th,P:A.add(B).multiplyScalar(.5).setY(RIV)}});
 const DSRC=[{t0:0,P:BRK,n:14,up:.15,big:1}].concat(DSPL.slice(0,10).map(d=>({t0:d.t0,P:d.P,n:2,up:.35,big:.8})),[{t0:TSR+TW,P:SPLP,n:2,up:.4,big:1.3}]);
 {let j=0;DSRC.forEach(sr=>{for(let q=0;q<sr.n&&j<DUST.length;q++,j++)Object.assign(DUST[j],{sr})})}
 const seeds=(n,k)=>Array.from({length:n},(_,j)=>[hash(j*3+k),hash(j*3+k+1),hash(j*3+k+2)]),SS=seeds(200,11),SW=seeds(240,23),SD=seeds(14*18,37);
 /* camera keyframes along the film */
 const KF=[[0,[1.6,-1.5,10.8],[-.6,-1.5,0]],[.5,[2.4,-1.0,11.2],[-.4,-1.4,0]],[.92,[.5,5.5,15],[0,1.6,0]],[1.0,[-8,1.5,12],[0,.6,0]],[1.45,[-3.5,.3,10.5],[0,-1,0]],[1.95,[4.5,.5,10],[0,-1.1,0]],[2.12,[-2.9,-1.3,3.3],[-3.55,-1.9,0]],[2.88,[-2.3,-1.1,3.6],[-3.2,-1.8,0]],[3.1,[0,.2,10.2],[0,-1.1,0]],[3.9,[.5,.1,9.8],[0,-1.1,0]],[4.12,[-3.4,-.4,2.6],[-2.25,-.65,.5]],[4.88,[-3.0,-.15,2.2],[-2.25,-.65,.5]],
  [5.0,[3.5,.8,10.5],[0,-1.1,0]],[5.2,[-1.0,.3,6.8],[-2.2,-.9,0]],[5.36,[-2.9,-.4,3.2],[-2.25,-.7,0]],[5.44,[-2.6,-.35,3.5],[-2.2,-.75,0]],[5.6,[1.2,-.2,9.6],[-.9,-2.0,0]],[5.82,[3.4,-.9,11],[-.3,-2.6,0]],[6.0,[5.5,.6,12.5],[0,-2.0,0]],[6.2,[4.8,.4,12],[0,-1.8,0]],[6.45,[4.4,.6,11.8],[0,-1.4,0]],[6.75,[0,.8,12.2],[0,-.9,0]],[7,[-1.2,1,12.4],[0,-.9,0]]];
 const camAt=F=>{let k=0;while(k<KF.length-2&&F>KF[k+1][0])k++;const[a,b]=[KF[k],KF[k+1]],u=sm((F-a[0])/(b[0]-a[0]));return[V(...a[1]).lerp(V(...b[1]),u),V(...a[2]).lerp(V(...b[2]),u)]};
 /* ---- state of the film at F ---- */
 let Fs=0,lt=performance.now(),t=0,run=true;
 $('pz').addEventListener('click',()=>{run=!run;$('pz').textContent=run?T('Pause','Pausar'):T('Resume','Seguir');$('pz').setAttribute('aria-pressed',String(!run))});
 const HUD=$('hud');HUD.innerHTML=`<span class="ph" id="hph"></span><span class="big" id="hbg"></span><div class="m"><i id="hm"></i></div><div class="s"><span id="hb"></span><b id="hp"></b></div>`;
 const hset=(id,v)=>{const e=$(id);if(e.textContent!==v)e.textContent=v};
 const M4=new THREE.Matrix4(),Q0=new THREE.Quaternion(),S3=new THREE.Vector3(),CL=new THREE.Color(),HMS=f0(HM,1).replace(/[.,]0$/,'');
 const place=(TK,f,r,ts)=>{const Fp=deckAt(f,r,ts),Rp=deckAt(f-8.6,r,ts);TK.g.position.set(Fp.x,Fp.y+.003,-.25);TK.g.rotation.set(0,0,Math.atan2(Fp.y-Rp.y,Fp.x-Rp.x));TK.WH.forEach(w=>w.rotation.z=-f/.5)};
 function frame(now){requestAnimationFrame(frame);const dr=Math.min(.25,(now-lt)/1000),dt=Math.min(.05,dr);lt=now;if(run&&!RM)t+=dt;
  const tg=window.__FORCE!=null?window.__FORCE:target();Fs+=(tg-Fs)*(RM||window.__FORCE!=null?1:1-Math.exp(-dr*5));if(Math.abs(tg-Fs)<1e-4)Fs=tg;if(!H.vis)return;
  const F=Math.min(NCH-1e-4,Fs),ch=Math.floor(F),p=F-ch;{const act=Math.min(NCH-1,Math.floor(tg+.02));if(act!==lastAct){lastAct=act;CHE.forEach((c,i)=>c.classList.toggle('in',i===0||i===act||(c.classList.contains('w')&&i<=act)))}}DOTS.forEach((b,i)=>b.classList.toggle('on',i===Math.min(NCH-1,Math.round(F-.35))));
  let expW=0,r=DEADR,ts=0,k=0,f=null,parts=false,hud=false,fallT=-1,buckT=-1,ordP=[1,1,1,1,1],dimOn=false,focus=FOC.i,dimOthers=false,TK=null,warn=0,phase=-1;DEX=1;
  if(ch===0){expW=sm((p-.5)/.42);TK=expW<.05?THV:null;f=-15}
  else if(ch===1&&p<.12){expW=1;dimOn=true}
  else if(ch===1){dimOn=p<.45;ordP=[0,1,2,3,4].map(g=>sm((p-.12-g*.15)/.22))}
  else if(ch===2){parts=true;if(focus<0)focus=-2}
  else if(ch===3){f=-3+cl01((p-.05)/.9)*(FEND+5);r=solve(G3,SZ,LA(f,1));parts=true;hud=true;TK=TD}
  else if(ch===4){f=ENV1.ev[FMI].f;r=solve(G3,SZ,LA(f,1));parts=true;focus=FMI;dimOthers=true;TK=TD}
  else if(ch===5){hud=true;TK=THV;r=FF.r;f=FF.f;
   if(p<.2){f=-14+sm(p/.2)*(FF.f+14);r=solve(G3,SZ,LA(f,HM));parts=true;phase=0}
   else if(p<.38){const u=sm((p-.2)/.18);DEX=1+u*(DEXF-1);k=.2*u;warn=u;parts=true;phase=1}
   else if(p<.44){DEX=DEXF;k=.2+.8*sm((p-.38)/.06);buckT=(p-.38)*12;phase=2}
   else{DEX=DEXF;k=1;buckT=(p-.38)*12;ts=(p-.44)/.56*TSMAX;phase=ts<2.8?3:4}}
  else if(ch===6){TK=THV;r=FF.r;f=FF.f;DEX=DEXF;k=1;
   if(p<.42)ts=TSMAX;else if(p<.62)ts=TSMAX*(1-sm((p-.42)/.2));
   else if(p<.7){const u=sm((p-.62)/.08);k=1-u;DEX=DEXF-(DEXF-1)*u}
   else{k=0;DEX=1;f=FF.f-sm((p-.7)/.14)*(FF.f+16);r=solve(G3,SZ,LA(f,HM))}}
  if(ts>TSR)fallT=ts-TSR;
  /* members, deck, beams */
  let worst=0,wi=0;const failNow=k>0;
  P.forEach(pp=>{let A,B;const[sx,sz]=sizeOf(pp),asm=ch===1?ordP[pp.ord]:1;
   if(ch===0){const[aa,ab]=ends(pp,DEADR,0),[ea,eb]=exploded(pp);A=aa.lerp(ea,expW);B=ab.lerp(eb,expW)}
   else if(ch===1){const[ea,eb]=exploded(pp),[aa,ab]=ends(pp,null,0),bob=Math.sin(t*1.2+(pp.h||0)*6)*.03*(1-asm);A=ea.lerp(aa,asm);B=eb.lerp(ab,asm);A.y+=bob;B.y+=bob}
   else if(pp.deb&&ts>pp.deb.td)[A,B]=debAt(pp,ts);
   else[A,B]=ends(pp,r,ts);
   const me=pp.me;
   if(pp.t!=='m'){seg(me,A,B,sx,sz);me.visible=true;return}
   const m=G3.M[pp.i],n=r.N[pp.i],ut=Math.min(1.3,util(m,n)),mat=me.material,fl=pp.i===FF.i&&k>0&&ch>=5,tgc=C(n>=0?0x4ea8ff:0xff8a3d);
   if(parts&&ut>worst){worst=ut;wi=pp.i}
   if(fl&&FF.mode==='buckle'){me.visible=false;const dir=B.clone().sub(A),nr=V(-dir.y,dir.x,0).normalize();pp.segs.forEach((sg,q)=>{const pt=x=>A.clone().lerp(B,x).add(nr.clone().multiplyScalar(Math.sin(Math.PI*x)*.16*k)).add(V(0,0,Math.sin(Math.PI*x)*.1*k*(pp.z>0?1:-1)));sg.visible=true;seg(sg,pt(q/5),pt((q+1)/5),sx*1.05,sx*1.05)})}
   else{pp.segs.forEach(sg=>sg.visible=false);me.visible=true;seg(me,A,B,sx,sz)}
   const hot=focus===pp.i||(focus===-2&&[kk('L0'),kk('U1'),kk('L1')].includes(m.a)&&[kk('L0'),kk('U1'),kk('L1')].includes(m.b));
   if(fl&&phase===1){const pu=.5+.5*Math.sin(t*9);mat.color.copy(C(0xff8a3d)).lerp(C(0xff3b3b),warn);mat.emissive.set(0xff3000);mat.emissiveIntensity=(.3+.5*pu)*warn+.2}
   else if(fl){const bl=phase===2&&Math.floor(t*16)%2;mat.color.set(bl?0xffffff:0xff3b3b);mat.emissive.set(0xff1a00);mat.emissiveIntensity=bl?1.2:.7}
   else if(hot){mat.color.set(0xffcf4d);mat.emissive.set(0xffa000);mat.emissiveIntensity=.6+.3*Math.sin(t*5)}
   else if(parts||ch>=5){const kf=dimOthers?.15:ch>=5&&!parts?.45:1;mat.color.copy(C(STEEL)).lerp(tgc,Math.min(1,ut*1.3)*kf);mat.emissive.copy(tgc);mat.emissiveIntensity=ut*.55*kf}
   else if(ch===1&&asm>0&&asm<1){mat.color.set(0xb98a70);mat.emissive.set(0xff7a1a);mat.emissiveIntensity=.35*(1-asm)}
   else{mat.color.copy(C(STEEL));mat.emissive.set(0);mat.emissiveIntensity=0}
   if(pp.i===FF.i&&k>0)flash.position.copy(A.clone().lerp(B,.5));
   const vis=parts&&Math.abs(n)>3&&!fl&&(!dimOthers||pp.i===FMI);pp.ph=(pp.ph+(run&&!RM?dt:0)*(.25+1.5*Math.min(1,ut)))%1;const Mid=A.clone().lerp(B,.5),jj=MEM.indexOf(pp);
   for(let q=0;q<K;q++){const id=jj*K+q,e=q%2?A:B,sx2=(pp.ph+Math.floor(q/2)/(K/2))%1,pt=n>=0?Mid.clone().lerp(e,sx2):e.clone().lerp(Mid,sx2),sc=vis?(.012+.022*Math.min(1,ut))*Math.sin(Math.PI*sx2):0;
    M4.compose(pt,Q0,S3.set(sc,sc,sc));im.setMatrixAt(id,M4);CL.copy(n>=0?C(0x6cc0ff):C(0xffa060)).multiplyScalar(.6+1.4*Math.min(1,ut));im.setColorAt(id,CL)}});
  im.instanceMatrix.needsUpdate=true;if(im.instanceColor)im.instanceColor.needsUpdate=true;
  const gv=ch>=2||(ch===1&&p>.9)||(ch===0&&expW<.05);GUS.forEach(g=>{g.g.visible=gv&&!(ts>.1&&g.k<=NP);if(g.g.visible)g.g.position.copy(npos(g.k,ch<2?DEADR:r,ts)).setZ(g.z)});
  /* trucks */
  TD.g.visible=THV.g.visible=false;
  if(TK){if(fallT<0){place(TK,f,r,ts);TK.g.visible=f>-17&&f-8.6<SPAN+2}else{const fa=fallAt(fallT);TK.g.position.copy(fa.pos);TK.g.rotation.set(0,0,fa.rot);TK.g.visible=true}}
  /* sparks: seconds after the buckle */
  if(buckT>0&&buckT<1.8){SPK.p.visible=true;const a=SPK.p.geometry.attributes.position.array,P0=flash.position;SS.forEach(([u,v,w],j)=>{const vx=(u-.5)*2.6,vy=v*2.2,vz=(w-.5)*2.6,tt=buckT;a[3*j]=P0.x+vx*tt;a[3*j+1]=P0.y+vy*tt-2.5*tt*tt;a[3*j+2]=(j%2?W:-W)+vz*tt});SPK.p.geometry.attributes.position.needsUpdate=true;SPK.p.material.opacity=1-buckT/1.8}else SPK.p.visible=false;
  const tw=fallT>=0?fallT-TW:-1;
  if(tw>0&&tw<2){SPLS.p.visible=true;const a=SPLS.p.geometry.attributes.position.array;SW.forEach(([u,v,w],j)=>{const an=u*Math.PI*2,sp=.4+v*1.4,vy=1.5+w*2.6;a[3*j]=SPLP.x+Math.cos(an)*sp*tw;a[3*j+1]=Math.max(RIV,RIV+vy*tw-2.5*tw*tw);a[3*j+2]=SPLP.z-.2+Math.sin(an)*sp*tw});SPLS.p.geometry.attributes.position.needsUpdate=true;SPLS.p.material.opacity=1-tw/2;ring.position.set(SPLP.x,RIV+.02,-.2);ring.scale.setScalar(.05+tw*1.8);ring.material.opacity=.9*Math.max(0,1-tw/1.5)}else{SPLS.p.visible=false;ring.material.opacity=0}
  {let any=false;const a=DSP.p.geometry.attributes.position.array;DSPL.forEach((d,j)=>{const w2=ts-d.t0,on=ts>0&&w2>0&&w2<1.4;if(on)any=true;for(let q=0;q<18;q++){const id=j*18+q,[u,v,w]=SD[id];if(!on){a[3*id+1]=-99;continue}const an=u*Math.PI*2,sp=.2+v*.7,vy=1+w*1.8;a[3*id]=d.P.x+Math.cos(an)*sp*w2;a[3*id+1]=Math.max(RIV,RIV+vy*w2-2.5*w2*w2);a[3*id+2]=d.P.z+Math.sin(an)*sp*w2}});
   DSP.p.visible=any;if(any){DSP.p.geometry.attributes.position.needsUpdate=true;DSP.p.material.opacity=.9}}
  DUST.forEach(d=>{const sr=d.sr,tt=sr&&(ch===5||ch===6)?ts-sr.t0:-1,on=tt>0&&tt<3.2;d.sp.visible=on;if(!on)return;const P0=sr.P;d.sp.position.set(P0.x+(d.h-.5)*.9*tt*sr.big,P0.y+sr.up*tt+(d.h2-.5)*.2,P0.z+(d.h2-.5)*.9*tt);d.sp.scale.setScalar((.35+tt*.55)*sr.big);d.sp.material.opacity=.5*Math.min(1,tt*4)*(1-tt/3.2)});
  flash.intensity=ch===5&&k>0&&phase<=3&&p<.5?(Math.floor(t*16)%2?6:2):0;
  /* labels */
  showLB(LB.bot,ch===1&&ordP[0]>.6&&ordP[1]<.5);showLB(LB.ver,ch===1&&ordP[1]>.6&&ordP[2]<.5);showLB(LB.dia,ch===1&&ordP[2]>.6&&ordP[3]<.5);showLB(LB.top,ch===1&&ordP[3]>.6&&ordP[4]<.5);showLB(LB.brc,ch===1&&ordP[4]>.6);showLB(LB.ep,ch===4);showLB(LB.tri,ch===2);dim.visible=dimOn;
  /* river */
  if(run&&!RM){const ra=rg.attributes.position;for(let q=0;q<ra.count;q++){const x=rv0[3*q],z=rv0[3*q+2];ra.array[3*q+1]=Math.sin(z*2.2+t*1.5)*.025+Math.sin(x*5+z*.8-t*2)*.012}ra.needsUpdate=true}
  /* camera */
  let[cp,lk]=camAt(F);if(ch===3&&f!==null){const tx=Math.max(-half,Math.min(half,(f-4.3-SPAN/2)*s));cp.x+=tx*.45;lk.x+=tx*.6}
  if(ch===0&&!RM){const a=Math.sin(t*.12)*.5;cp.x+=a;cp.z-=Math.abs(a)*.3}
  const asp=Cm.aspect;if(asp<1.25){const d=cp.clone().sub(lk);cp=lk.clone().add(d.multiplyScalar(Math.min(2.1,Math.pow(1.25/asp,.85))));if(asp<.8&&ch>0)lk.y+=cp.distanceTo(lk)*.16}
  let sh=0;if(phase===1)sh=.006*warn;if(phase===2||(phase===3&&ts<.6))sh=.05;if(tw>0&&tw<.5)sh=Math.max(sh,.04*(1-tw*2));if(sh&&!RM){cp.x+=(Math.sin(t*61)+Math.sin(t*37))*sh*.5;cp.y+=Math.sin(t*53)*sh*.5}
  Cm.position.copy(cp);Cm.lookAt(lk);
  /* HUD */
  HUD.classList.toggle('on',hud);if(hud){const wm=G3.M[wi],PH=ch===3?T('Design truck crossing','Cruza el camión de diseño'):phase===0?T('Overloaded truck crossing','Cruza el camión sobrecargado'):phase===1?T('It stops: the arch bends','Se detiene: el arco se dobla'):phase===2?`${fm.nm} ${T('buckles','se pandea')}`:phase===3?(tw>0?T('Into the river','Al río'):T('The arch loses its shape','El arco pierde su forma')):T('After the collapse','Después del colapso');
   hset('hph',PH);hset('hbg',ch===3?`${f0(TRUCK)} t · HL-93`:`${f0(TRUCK*HM)} t · ${HMS}× HL-93`);hset('hb',failNow?`${fm.nm} · ${fm.kind}`:`${T('Hardest bar','Barra más exigida')}: ${wm.nm}`);
   const pc=phase>=1?util(fm,FF.r.N[FF.i])*100:Math.min(999,worst*100);hset('hp',f0(pc)+' %');const hmE=$('hm');hmE.style.width=Math.min(100,pc)+'%';hmE.style.background=failNow&&phase>=2||worst>=1?'#ff3b3b':pc>85?'#ffcf4d':'#3ddc97';HUD.classList.toggle('alarm',phase>=2||worst>=.9)}
  R.render(S,Cm)}
 requestAnimationFrame(frame)})();
