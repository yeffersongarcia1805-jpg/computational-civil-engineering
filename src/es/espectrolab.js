Object.assign(TH,{acc:'#ff8a65',accHex:0xff5a36,sub:'#ffb020',grid1:0x4a2a20,grid2:0x231511,star:0xc1b7b0,ped:0x1c1512,ink:'#f6f2ef',font:'Sora'});
cap3d('El sismo nace en el epicentro. Primero llega la onda P, que mueve poco, y después la onda S, que sacude fuerte. Cuando la onda pasa, el suelo, las calles, los árboles y los autos se mueven con ella, y los autos frenan. Cada edificio se sacude según su distancia y su periodo, y se pone rojo cuando se deforma más. Si se deforma mucho aparece el daño que se ve en sismos reales: fisuras, grietas en X entre ventanas, vidrios rotos, concreto descascarado y, en el peor caso, el primer piso que cede. El espectro de la izquierda se arma en vivo: guarda la aceleración máxima que sintió un edificio de cada periodo, con 5 % de amortiguamiento. El movimiento está exagerado para que se vea.');
stats($('stats'),[['4','zonas sísmicas'],['4','perfiles de suelo, S0 a S3'],['3','categorías de uso, A, B y C'],['5','sistemas estructurales']]);
summary($('sum'),[['Las tablas de la norma son lentas de cruzar','Para un espectro hay que buscar Z, U, S, Tp, TL y R en tablas distintas, y es fácil equivocarse al cambiar un dato.'],['Todo en una pantalla','Eliges zona, suelo, uso y sistema, y la herramienta arma el espectro con los valores de la norma.'],['Veo el efecto de cada decisión','El espectro, los factores y la fuerza en la base cambian al instante, así entiendo qué pesa más.']],['Zonas 1 a 4 y suelos S0 a S3 (S4 pide estudio especial)','Factor C con sus tres tramos','Compara con el espectro anterior','Cortante en la base al instante'],['JavaScript','SVG','Norma E.030']);
cards($('cards'),[
 ['globe','Zona y suelo','Toma Z de la zona y S, Tp y TL del tipo de suelo, como en las tablas de la norma.'],
 ['users','Uso del edificio','Aplica el factor U: esencial (A2), importante (B) o común (C). Los hospitales (A1) en zonas 3 y 4 piden aislamiento en la base.'],
 ['layers','Sistema estructural','Usa el coeficiente R₀ del sistema de concreto armado (pórticos, dual, muros, muros de ductilidad limitada) o de albañilería.'],
 ['chart','Dibuja el espectro','Calcula Sa/g para cada periodo y lo dibuja con sus tres tramos.'],
 ['target','Lee cualquier periodo','Mueves el periodo T y ves C y Sa/g en ese punto.'],
 ['bolt','Fuerza en la base','Multiplica Sa/g por el peso sísmico del edificio para estimar la cortante.']]);
flow($('flow'),$('fdet'),[
 ['globe','Eliges dónde está','La zona da Z: la aceleración máxima del suelo rígido, en g, con 10 % de probabilidad de ser superada en 50 años. Arequipa, Lima y casi toda la costa están en la zona 4, con Z = 0.45; la selva baja está en la zona 1, con Z = 0.10.'],
 ['layers','Eliges el suelo','El tipo de suelo da S, Tp y TL. Un suelo blando amplifica más el movimiento (S mayor) y alarga la meseta del espectro (Tp mayor), así que afecta más a edificios flexibles. S cambia también con la zona: en la zona 4 el suelo S3 vale 1.10 y en la zona 1 vale 2.00.'],
 ['users','Eliges el uso y el sistema','U sube la exigencia: 1.5 para edificaciones esenciales como hospitales, colegios y estaciones de bomberos, 1.3 para lugares donde se reúne mucha gente, como cines o centros comerciales, y 1.0 para viviendas y oficinas. R la baja según cuánto puede deformarse el sistema sin colapsar: un pórtico dúctil tiene R = 8 y la albañilería, R = 3.'],
 ['chart','Se calcula C','C describe la forma de la curva. Vale 2.5 en la meseta, mientras T es menor que Tp. Entre Tp y TL baja con 1/T, y después de TL baja más rápido, con 1/T². Así, un edificio muy flexible recibe menos aceleración, pero se desplaza más.'],
 ['target','Sale el espectro','Para cada periodo, Sa/g = Z·U·C·S/R. Con el periodo de tu edificio lees su punto, verificas que C/R no sea menor que 0.11 y multiplicas por el peso sísmico P para obtener la cortante en la base V. Finalmente la norma reparte V entre los pisos.']],9000);

/* ---------- datos de la norma E.030 (2018) ---------- */
const ZT={1:.10,2:.25,3:.35,4:.45};
const ST={S0:{1:.8,2:.8,3:.8,4:.8},S1:{1:1,2:1,3:1,4:1},S2:{1:1.6,2:1.2,3:1.15,4:1.05},S3:{1:2,2:1.4,3:1.2,4:1.1}};
const TPL={S0:[.3,3],S1:[.4,2.5],S2:[.6,2],S3:[1,1.6]};
const UT={A:1.5,B:1.3,C:1};const CTT={P:35,D:60,M:60,L:60,A:60};const UN={A:'Esencial A2',B:'Importante',C:'Común'};const RN={P:'Pórticos',D:'Dual',M:'Muros',L:'Ductilidad limitada',A:'Albañilería'};
const RT={P:8,D:7,M:6,L:4,A:3};
const st={z:4,s:'S2',u:'C',r:'P'};
const GROUPS=[['Zona sísmica','z',[[1,'Zona 1','Z=0.10'],[2,'Zona 2','Z=0.25'],[3,'Zona 3','Z=0.35'],[4,'Zona 4','Z=0.45']]],
 ['Tipo de suelo','s',[['S0','S0','roca dura'],['S1','S1','roca o rígido'],['S2','S2','intermedio'],['S3','S3','blando']]],
 ['Uso','u',[['A','Esencial A2','U=1.5'],['B','Importante','U=1.3'],['C','Común','U=1.0']]],
 ['Sistema estructural','r',[['P','Pórticos','R=8'],['D','Dual','R=7'],['M','Muros','R=6'],['L','Ductilidad limitada','R=4'],['A','Albañilería','R=3']]]];
$('ctl').innerHTML=GROUPS.map(([t,k,opts])=>`<div><h4>${t}</h4><div class="seg" style="--n:${opts.length>4?3:opts.length}" data-k="${k}">${opts.map(([v,a,b])=>`<button data-v="${v}" aria-pressed="${st[k]==v}">${a}<small>${b}</small></button>`).join('')}</div></div>`).join('')+'<p class="note" style="margin:0">Pórticos, dual y muros son de concreto armado; albañilería es armada o confinada. Supone una estructura regular (R igual a R₀).</p>';
$('ctl').querySelectorAll('.seg').forEach(g=>g.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{const k=g.dataset.k;st[k]=k==='z'?+b.dataset.v:b.dataset.v;g.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));update()})));
const par=()=>{const Z=ZT[st.z],S=ST[st.s][st.z],[Tp,TL]=TPL[st.s],U=UT[st.u],R=RT[st.r];return{Z,S,Tp,TL,U,R}};
const Cf=(T,Tp,TL)=>T<Tp?2.5:T<TL?2.5*Tp/T:2.5*Tp*TL/(T*T);
const Sa=(T,p)=>p.Z*p.U*Cf(T,p.Tp,p.TL)*p.S/p.R;

/* ---------- gráfico del espectro ---------- */
const sp=$('sp'),X0=56,X1=680,Y0=290,Y1=20,TM=3;let YM=.5;
const sx=T=>X0+T/TM*(X1-X0),sy=v=>Y0-v/YM*(Y0-Y1);
const sd=svgEl('defs',{},sp),gg=svgEl('linearGradient',{id:'sg',x1:0,y1:0,x2:0,y2:1},sd);svgEl('stop',{offset:0,'stop-color':'#ff5a36','stop-opacity':.35},gg);svgEl('stop',{offset:1,'stop-color':'#ff5a36','stop-opacity':0},gg);
const grid=svgEl('g',{},sp);
const zones=svgEl('g',{},sp);
const area=svgEl('path',{fill:'url(#sg)'},sp);
const ghost=svgEl('path',{fill:'none',stroke:'#9aa1ae','stroke-width':1.5,'stroke-dasharray':'5 5',opacity:.6},sp);
const curve=svgEl('path',{fill:'none',stroke:'#ff5a36','stroke-width':3.2,'stroke-linejoin':'round'},sp);
const vT=svgEl('line',{y1:Y1,y2:Y0,stroke:'#ffb020','stroke-width':1.5,'stroke-dasharray':'3 4'},sp);
const dot=svgEl('circle',{r:7,fill:'#ffb020',stroke:'#0d0e11','stroke-width':3},sp);
const lab=svgText(sp,0,0,'',{'font-size':12.5,'font-weight':700,fill:'#ffb020','font-family':'Roboto Mono'});
svgText(sp,X1,Y0+30,'Periodo T (s)',{'text-anchor':'end','font-size':12,fill:'#9aa1ae'});
svgText(sp,X0,14,'Sa / g',{'font-size':12,'font-weight':700,fill:'#eef0f4'});
const N=150;const ptsOf=p=>Array.from({length:N+1},(_,i)=>{const T=Math.max(.001,i/N*TM);return[T,Sa(T,p)]});
const pathOf=a=>a.map(([T,v],i)=>`${i?'L':'M'}${sx(T).toFixed(1)},${sy(v).toFixed(1)}`).join('');
function drawGrid(){grid.innerHTML='';[0,1,2,3].forEach(T=>{svgEl('line',{x1:sx(T),x2:sx(T),y1:Y1,y2:Y0,stroke:'#2a2e38'},grid);svgText(grid,sx(T),Y0+16,T,{'text-anchor':'middle','font-size':11,fill:'#9aa1ae','font-family':'Roboto Mono'})});
  for(let k=0;k<=4;k++){const v=YM*k/4;svgEl('line',{x1:X0,x2:X1,y1:sy(v),y2:sy(v),stroke:'#2a2e38'},grid);svgText(grid,X0-8,sy(v)+4,v.toFixed(2),{'text-anchor':'end','font-size':11,fill:'#9aa1ae','font-family':'Roboto Mono'})}}
let curPts=null,prevPts=null;
function drawZones(p){zones.innerHTML='';[[0,p.Tp,'meseta'],[p.Tp,p.TL,'baja con 1/T'],[p.TL,TM,'baja con 1/T²']].forEach(([a,b,t],i)=>{const r=svgEl('rect',{x:sx(a),y:Y1,width:Math.max(0,sx(Math.min(b,TM))-sx(a)),height:Y0-Y1,fill:['#ff5a36','#ffb020','#5cc8ff'][i],opacity:.05},zones);
  if(sx(Math.min(b,TM))-sx(a)>60)svgText(zones,(sx(a)+sx(Math.min(b,TM)))/2,Y1+16,t,{'text-anchor':'middle','font-size':11.5,fill:['#ff8a65','#ffb020','#5cc8ff'][i],'font-family':'Roboto Mono'})});
  [[p.Tp,'Tp'],[p.TL,'TL']].forEach(([T,n])=>{svgEl('line',{x1:sx(T),x2:sx(T),y1:Y1,y2:Y0,stroke:'#eef0f4','stroke-dasharray':'2 5',opacity:.5},zones);svgText(zones,sx(T)+4,Y0-8,`${n} = ${T}`,{'font-size':11,fill:'#eef0f4','font-family':'Roboto Mono'})})}
function update(){
  const p=par(),to=ptsOf(p);prevPts=curPts;const from=curPts||to.map(([T])=>[T,0]);
  const need=Math.max(...to.map(x=>x[1]),...(prevPts?prevPts.map(x=>x[1]):[0]))*1.15;const y0=YM,y1=Math.max(.1,Math.ceil(need*20)/20);
  if(prevPts)ghost.setAttribute('d','');drawZones(p);
  tween(700,u=>{YM=lerp(y0,y1,u);drawGrid();curPts=from.map(([T,v],i)=>[T,lerp(v,to[i][1],u)]);const d=pathOf(curPts);curve.setAttribute('d',d);area.setAttribute('d',d+`L${sx(TM)},${sy(0)}L${sx(0)},${sy(0)}Z`);if(prevPts)ghost.setAttribute('d',pathOf(prevPts));drawZones(p);readT()}).then(()=>{curPts=to});
  $('form').innerHTML=`Sa/g = <span class="z">Z</span>·<span class="u">U</span>·<span class="c">C</span>·<span class="s">S</span> / <span class="r">R</span> = <span class="z">${p.Z.toFixed(2)}</span>·<span class="u">${p.U.toFixed(1)}</span>·<span class="c">C</span>·<span class="s">${p.S.toFixed(2)}</span> / <span class="r">${p.R}</span>`;
  drawFac();}
function readT(){updTed();const p=par(),T=+$('T').value,C=Cf(T,p.Tp,p.TL),v=Sa(T,p);$('tv').textContent=T.toFixed(2)+' s';
  vT.setAttribute('x1',sx(T));vT.setAttribute('x2',sx(T));dot.setAttribute('cx',sx(T));dot.setAttribute('cy',sy(v));lab.setAttribute('x',Math.min(sx(T)+10,X1-110));lab.setAttribute('y',sy(v)-12);lab.textContent=`Sa/g = ${v.toFixed(3)}`;
  $('rc').textContent=C.toFixed(2);$('rs').textContent=v.toFixed(3);$('rz').textContent=T<p.Tp?'meseta':T<p.TL?'1/T':'1/T²';
  $('nt').innerHTML=C/p.R<.11?'<span class="warn">C/R es menor que 0.11: la norma pide usar al menos 0.11 en el análisis estático.</span>':'Espectro de diseño con fines didácticos, según la Norma E.030 (2018).';
  drawFac();drawBld()}
$('T').addEventListener('input',readT);
{const pick=e=>{const pt=sp.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;const q=pt.matrixTransform(sp.getScreenCTM().inverse());const T=Math.max(.05,Math.min(3,(q.x-X0)/(X1-X0)*TM));$('T').value=T.toFixed(2);readT()};sp.style.cursor='crosshair';sp.style.touchAction='none';
 sp.addEventListener('pointerdown',e=>{sp.setPointerCapture(e.pointerId);pick(e)});sp.addEventListener('pointermove',e=>{if(e.buttons)pick(e)})}
/* tu edificio: T = hn / CT (E.030, 28.4.1) */
$('ted').innerHTML=`<label class="sl">Número de pisos <b id="tn">7</b><input type="range" id="tN" min="1" max="25" step="1" value="7" aria-label="Número de pisos"></label>
<label class="sl">Altura de cada piso <b id="th">3.0 m</b><input type="range" id="tH" min="2.4" max="4.2" step="0.1" value="3.0" aria-label="Altura de entrepiso"></label>
<div class="tedr"><div><b id="thn">21.0 m</b><span>altura total hn</span></div><div><b id="tct">35</b><span>CT del sistema</span></div><div><b id="tT">0.60 s</b><span>T = hn / CT</span></div></div>
<p class="note" id="tnt"></p><button class="btn pri sm" id="tGo">Usar este periodo en el espectro</button>`;
function updTed(){const N=+$('tN').value,h=+$('tH').value,hn=N*h,CT=CTT[st.r],T=hn/CT;$('tn').textContent=N;$('th').textContent=h.toFixed(1)+' m';$('thn').textContent=hn.toFixed(1)+' m';$('tct').textContent=CT;$('tT').textContent=T.toFixed(2)+' s';
  $('tnt').textContent=CT===35?'CT = 35: pórticos de concreto armado sin muros de corte. Si tuviera muros en ascensores y escaleras sería 45.':'CT = 60: '+(st.r==='A'?'edificios de albañilería.':'edificios de concreto armado duales, de muros estructurales o de muros de ductilidad limitada.');return T}
['tN','tH'].forEach(id=>$(id).addEventListener('input',updTed));$('tGo').addEventListener('click',()=>{const T=Math.max(.05,Math.min(3,updTed()));$('T').value=T.toFixed(2);readT();sp.scrollIntoView({behavior:'smooth',block:'center'})});
/* paso a paso con los números de la selección */
function updSteps(){const p=par(),T=+$('T').value,C=Cf(T,p.Tp,p.TL),v=Sa(T,p),CR=C/p.R,P=+$('P').value,vb=p.Z*p.U*p.S*Math.max(CR,.11);
  const tr=T<p.Tp?[`T = ${T.toFixed(2)} < Tp = ${p.Tp}`,'C = 2.5']:T<p.TL?[`Tp ≤ T < TL · C = 2.5·${p.Tp}/${T.toFixed(2)}`,`C = ${C.toFixed(2)}`]:[`T ≥ TL · C = 2.5·${p.Tp}·${p.TL}/${T.toFixed(2)}²`,`C = ${C.toFixed(2)}`];
  steps($('pap'),[['1',`Zona ${st.z}`,'tabla 1',`Z = ${p.Z.toFixed(2)}`],['2',`Suelo ${st.s}`,`tablas 3 y 4 · Tp = ${p.Tp} s · TL = ${p.TL} s`,`S = ${p.S.toFixed(2)}`],['3',UN[st.u],'tabla 5',`U = ${p.U.toFixed(1)}`],['4',RN[st.r],'tabla 7 · estructura regular',`R = ${p.R}`],
   ['5','Factor C',tr[0],tr[1]],['6','Espectro',`${p.Z.toFixed(2)}·${p.U.toFixed(1)}·${C.toFixed(2)}·${p.S.toFixed(2)} / ${p.R}`,`Sa/g = ${v.toFixed(3)}`,'big'],
   ['7','Mínimo',`C/R = ${CR.toFixed(3)} ${CR>=.11?'≥':'<'} 0.11`,CR>=.11?'cumple':'usa 0.11',CR>=.11?'ok':'warn'],['8','Cortante',`V = ${(vb).toFixed(3)} · ${P} t`,`V = ${Math.round(vb*P)} t`,'big']])}

/* ---------- del peso a la fuerza: edificio que oscila y cadena de factores ---------- */
const fzc=$('fzc'),fx=fzc.getContext('2d');const FZ={t0:performance.now(),d:null};
function drawFac(){}
function drawBld(){const p=par(),T=+$('T').value,C=Cf(T,p.Tp,p.TL),CR0=C/p.R,CR=Math.max(CR0,.11),P=+$('P').value;$('pv').textContent=P+' t';
  const N=Math.max(2,Math.min(15,+(($('tN')||{}).value||7))),k=T<=.5?1:Math.min(2,.75+.5*T),hs=Array.from({length:N},(_,i)=>Math.pow(i+1,k)),sum=hs.reduce((a,b)=>a+b,0),V=p.Z*p.U*p.S*CR*P;
  const steps=[['P','peso sísmico',null,P,'#9aa1ae'],['× Z',`zona ${st.z}`,p.Z,P*p.Z,'#ff8a65'],['× U',UN[st.u],p.U,P*p.Z*p.U,'#ffb020'],['× C',`T = ${T.toFixed(2)} s`,C,P*p.Z*p.U*C,'#5cc8ff'],['× S',`suelo ${st.s}`,p.S,P*p.Z*p.U*C*p.S,'#7ee0a1'],['÷ R',RN[st.r],p.R,V,'#c9a7ff']];
  if(CR0<.11)steps[5][1]+=' · usa C/R = 0.11';
  FZ.d={p,T,C,CR,P,N,k,hs,sum,V,steps};FZ.t0=performance.now();updSteps();
  $('fzN').textContent=`La cortante en la base es V = ${Math.round(V)} t. Arriba la fuerza es mayor (${Math.round(V*hs[N-1]/sum)} t en el piso ${N}) porque ese piso se mueve más${k>1?` y, como T > 0.5 s, la norma usa k = ${k.toFixed(2)}`:''}.`}
$('P').addEventListener('input',drawBld);$('fzR').addEventListener('click',()=>{FZ.t0=performance.now()});
if($('tN'))$('tN').addEventListener('input',drawBld);
(function fzLoop(now){requestAnimationFrame(fzLoop);const d=FZ.d;if(!d)return;const r=fzc.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight){FZ.hid=1;return}if(FZ.hid){FZ.hid=0;FZ.t0=now}
  const x=fx,W=1120,H=600,t=(now||0)/1000,el=((now||0)-FZ.t0)/1000;x.clearRect(0,0,W,H);x.fillStyle='#0f1218';x.fillRect(0,0,W,H);
  /* suelo que se mueve y edificio que oscila */
  const SLOW=5,ts=t/SLOW,GY=520,ag=RM?0:(Math.sin(ts*4.1)*.6+Math.sin(ts*6.7+1)*.3+Math.sin(ts*2.3+2)*.4),gx=ag*6,wT=2*Math.PI/Math.max(.35,d.T),sw=RM?.6:Math.sin(ts*wT),A=Math.min(30,8+d.V/d.P*110);
  const sk=x.createLinearGradient(0,0,0,GY);sk.addColorStop(0,'#141a24');sk.addColorStop(1,'#1c2330');x.fillStyle=sk;x.fillRect(0,0,560,GY);
  x.fillStyle='#3a3127';x.fillRect(0,GY,560,H-GY);x.fillStyle='#4a3e31';for(let i=0;i<40;i++){x.fillRect((i*53+gx*3)%560,GY+12+(i*17)%60,18,4)}x.fillStyle='#5b5f68';x.fillRect(0,GY-6,560,8);
  const BX=230+gx,BW=150,FH=Math.min(48,400/d.N),bh=FH*d.N;x.fillStyle='#6b6f78';x.fillRect(BX-14,GY-10,BW+28,16);
  const off=i=>gx+sw*A*Math.pow((i)/d.N,1.15);
  for(let i=0;i<d.N;i++){const y0=GY-10-i*FH,y1=y0-FH,o0=off(i),o1=off(i+1);
    x.fillStyle='#2a3140';x.beginPath();x.moveTo(230+o0,y0);x.lineTo(230+BW+o0,y0);x.lineTo(230+BW+o1,y1);x.lineTo(230+o1,y1);x.fill();
    x.fillStyle='rgba(120,170,210,.35)';for(let w=0;w<4;w++){const fx0=230+10+w*35,yy=y0-FH*.72,ox=(o0+o1)/2;x.fillRect(fx0+ox,yy,24,FH*.42)}
    x.strokeStyle='#cfd3da';x.lineWidth=4;[0,BW/2,BW].forEach(cx=>{x.beginPath();x.moveTo(230+cx+o0,y0);x.lineTo(230+cx+o1,y1);x.stroke()});
    x.fillStyle='#d9dde3';x.fillRect(226+o1,y1-4,BW+8,7);
    /* fuerza del piso */const Fi=d.V*d.hs[i]/d.sum,dir=sw>=0?-1:1,L=Math.max(10,Math.min(dir<0?100:150,Fi/d.V*380)),ay=y1+2,ax=dir<0?230+BW+o1+14:230+o1-14;
    x.fillStyle=`rgba(255,90,54,${.55+.45*d.hs[i]/d.hs[d.N-1]})`;x.beginPath();if(dir<0){x.moveTo(ax,ay);x.lineTo(ax+14,ay-9);x.lineTo(ax+14,ay-4);x.lineTo(ax+14+L,ay-4);x.lineTo(ax+14+L,ay+4);x.lineTo(ax+14,ay+4);x.lineTo(ax+14,ay+9)}else{x.moveTo(ax,ay);x.lineTo(ax-14,ay-9);x.lineTo(ax-14,ay-4);x.lineTo(ax-14-L,ay-4);x.lineTo(ax-14-L,ay+4);x.lineTo(ax-14,ay+4);x.lineTo(ax-14,ay+9)}x.fill();
    if(i===d.N-1||i===0){x.fillStyle='#ffb020';x.font='600 19px Roboto Mono, monospace';x.textAlign=dir<0?'left':'right';x.fillText(Math.round(Fi)+' t',dir<0?Math.min(498,ax+20+L):Math.max(60,ax-20-L),ay-12);x.textAlign='left'}}
  /* cortante en la base */const dirB=sw>=0?1:-1;x.strokeStyle='#ffb020';x.lineWidth=6;x.beginPath();const bx0=BX+BW/2,by=GY+30;x.moveTo(bx0-dirB*110,by);x.lineTo(bx0+dirB*110,by);x.stroke();x.fillStyle='#ffb020';x.beginPath();x.moveTo(bx0+dirB*126,by);x.lineTo(bx0+dirB*104,by-12);x.lineTo(bx0+dirB*104,by+12);x.fill();
  x.font='700 22px Sora, sans-serif';x.textAlign='center';x.fillText('V = '+Math.round(d.V)+' t',bx0,by+40);x.textAlign='left';
  x.fillStyle='#9aa1ae';x.font='500 17px Roboto Mono, monospace';x.fillText(d.N+' pisos · T = '+d.T.toFixed(2)+' s',20,30);x.fillText('cámara lenta: 5 veces más despacio',20,54);
  /* cadena de factores */const CX=600,CW=500,rowH=74,Y0=80,maxV=Math.max(...d.steps.map(s=>s[3]))*1.05;x.fillStyle='#e9ecf1';x.font='700 24px Sora, sans-serif';x.fillText('De peso a fuerza',CX,44);
  d.steps.forEach((s,i)=>{const t0=RM?-9:.6+i*1.6,v=Math.max(0,Math.min(1,(el-t0)/1.1)),prev=i?d.steps[i-1][3]:0,val=prev+(s[3]-prev)*ease(v),y=Y0+i*rowH,on=el>=t0;
    x.globalAlpha=on?1:.28;x.fillStyle=s[4];x.font='800 24px Roboto Mono, monospace';x.fillText(s[0],CX,y+30);x.fillStyle='#9aa1ae';x.font='500 15px Roboto Mono, monospace';x.fillText(s[1].slice(0,26),CX,y+52);
    x.fillStyle='#1b1e25';rr(x,CX+150,y+10,CW-230,28,14);x.fill();x.fillStyle=s[4];rr(x,CX+150,y+10,Math.max(28,(CW-230)*(on?val:0)/maxV),28,14);x.fill();
    x.fillStyle='#eef0f4';x.font='600 19px Roboto Mono, monospace';x.textAlign='right';x.fillText((s[2]===null?'':(s[2]<1?s[2].toFixed(2):s[2].toFixed(s[2]%1?2:0))+' → ')+Math.round(on?val:0)+' t',CX+CW,y+31);x.textAlign='left';x.globalAlpha=1});
  const fin=RM?1:Math.max(0,Math.min(1,(el-(.6+6*1.6))/.8));if(fin>0){x.globalAlpha=fin;x.fillStyle='rgba(255,90,54,.14)';rr(x,CX,Y0+6*rowH+6,CW,70,14);x.fill();x.strokeStyle='#ff5a36';x.lineWidth=2;x.stroke();
    x.fillStyle='#ff5a36';x.font='800 30px Sora, sans-serif';x.fillText('V = '+Math.round(d.V)+' t',CX+20,Y0+6*rowH+52);x.fillStyle='#c9ced8';x.font='500 16px Roboto Mono, monospace';x.fillText('lo que debe resistir la base',CX+240,Y0+6*rowH+48);x.globalAlpha=1}
  if(!RM&&el>20)FZ.t0=now})();
/* tu edificio que oscila con su periodo y la huella de su movimiento */
{const tc=document.createElement('canvas');tc.width=760;tc.height=440;tc.className='tcv';tc.setAttribute('role','img');tc.setAttribute('aria-label','Tu edificio oscila con su periodo; a la derecha queda la huella del movimiento de la azotea');$('tnt').before(tc);const cx=tc.getContext('2d'),hist=[];let last=0;
 (function loop(now){requestAnimationFrame(loop);const r=tc.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;const t=(now||0)/1000,dt=Math.min(.05,t-(last||t));last=t;
  const N=+$('tN').value,h=+$('tH').value,hn=N*h,T=hn/CTT[st.r],p=par(),sa=Sa(Math.min(3,T),p),w=2*Math.PI/T,u=RM?0:Math.sin(t*w),A=Math.min(50,12+sa*120),W=760,H=440,GY=400;
  cx.fillStyle='#0f1218';cx.fillRect(0,0,W,H);cx.fillStyle='#3a3127';cx.fillRect(0,GY,300,H-GY);cx.fillStyle='#5b5f68';cx.fillRect(0,GY-5,300,6);
  const FH=Math.min(44,330/N),BW=110,BX=110;for(let i=0;i<N;i++){const o0=u*A*Math.pow(i/N,1.15),o1=u*A*Math.pow((i+1)/N,1.15),y0=GY-i*FH,y1=y0-FH;cx.fillStyle='#2a3140';cx.beginPath();cx.moveTo(BX+o0,y0);cx.lineTo(BX+BW+o0,y0);cx.lineTo(BX+BW+o1,y1);cx.lineTo(BX+o1,y1);cx.fill();
   cx.fillStyle='rgba(120,170,210,.35)';for(let k=0;k<3;k++)cx.fillRect(BX+11+k*33+(o0+o1)/2,y0-FH*.72,22,FH*.4);cx.fillStyle='#d9dde3';cx.fillRect(BX-3+o1,y1-3,BW+6,5)}
  cx.strokeStyle='#5cc8ff';cx.lineWidth=2;cx.setLineDash([6,5]);cx.beginPath();cx.moveTo(BX-30,GY);cx.lineTo(BX-30,GY-N*FH);cx.stroke();cx.setLineDash([]);cx.fillStyle='#5cc8ff';cx.font='600 22px Roboto Mono, monospace';cx.save();cx.translate(BX-46,GY-N*FH/2);cx.rotate(-Math.PI/2);cx.textAlign='center';cx.fillText('hn = '+hn.toFixed(1)+' m',0,0);cx.restore();
  /* huella de la azotea */if(!RM){hist.push(u);if(hist.length>360)hist.shift()}const PX=330,PW=410,MY=210;cx.strokeStyle='#2a2f3a';cx.lineWidth=1;cx.beginPath();cx.moveTo(PX,MY);cx.lineTo(PX+PW,MY);cx.stroke();
  cx.strokeStyle='#ff5a36';cx.lineWidth=3;cx.beginPath();hist.forEach((v,i)=>{const X=PX+i/360*PW,Y=MY-v*100;i?cx.lineTo(X,Y):cx.moveTo(X,Y)});cx.stroke();
  const pxT=T/(1/60)/360*PW;if(pxT>20&&pxT<PW){cx.strokeStyle='#ffb020';cx.lineWidth=2;const xa=PX+PW-pxT-20,ya=MY+120;cx.beginPath();cx.moveTo(xa,ya);cx.lineTo(xa+pxT,ya);cx.stroke();[xa,xa+pxT].forEach(q=>{cx.beginPath();cx.moveTo(q,ya-10);cx.lineTo(q,ya+10);cx.stroke()});cx.fillStyle='#ffb020';cx.font='700 24px Roboto Mono, monospace';cx.textAlign='right';cx.fillText('T = '+T.toFixed(2)+' s',PX+PW,ya+40);cx.font='500 18px Roboto Mono, monospace';cx.fillText('una ida y vuelta',PX+PW,ya+64);cx.textAlign='left'}
  cx.fillStyle='#9aa1ae';cx.font='500 21px Roboto Mono, monospace';cx.fillText('movimiento de la azotea',PX,44);cx.fillStyle='#eef0f4';cx.font='700 26px Sora, sans-serif';cx.fillText(N+' pisos',20,40)})()}
drawGrid();update();readT();
onView(sp,()=>{curPts=null;update()});

/* ---------- 3D: edificio de concreto sobre un corte de suelo ---------- */
function grain(base,spread,n,w=256,h=256,lines=0){return canvasTex(w,h,(x)=>{x.fillStyle=base;x.fillRect(0,0,w,h);for(let i=0;i<n;i++){const a=Math.random();x.fillStyle=`rgba(${a<.5?0:255},${a<.5?0:255},${a<.5?0:255},${Math.random()*spread})`;const r=Math.random()*2.2+.4;x.fillRect(Math.random()*w,Math.random()*h,r,r)}
  for(let k=0;k<lines;k++){x.strokeStyle='rgba(0,0,0,.18)';x.lineWidth=1+Math.random()*2;x.beginPath();let yy=Math.random()*h;x.moveTo(0,yy);for(let xx=0;xx<=w;xx+=16){yy+=(Math.random()-.5)*6;x.lineTo(xx,yy)}x.stroke()}})}
/* ---------- sismo de ejemplo: registro sintético y respuesta de osciladores ---------- */
const EQ=(()=>{let sd=7;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};const gau=()=>Math.sqrt(-2*Math.log(rnd()+1e-9))*Math.cos(6.2832*rnd());
  const dt=.01,NT=2000,wg=2*Math.PI/.45,zg=.6;let x=0,v=0;const ag=new Float32Array(NT);
  for(let i=0;i<NT;i++){const t=i*dt,env=t<2?(t/2)**2:t<9?1:Math.exp(-.28*(t-9));const w=gau()*env/Math.sqrt(dt);const ac=-w-2*zg*wg*v-wg*wg*x;v+=ac*dt;x+=v*dt;ag[i]=-(2*zg*wg*v+wg*wg*x)}
  let pk=0;ag.forEach(a=>pk=Math.max(pk,Math.abs(a)));const PGA=.47;for(let i=0;i<NT;i++)ag[i]*=PGA/pk;
  const ug=new Float32Array(NT);let gv=0,gd=0;for(let i=0;i<NT;i++){gv=.992*gv+ag[i]*9.81*dt;gd=.992*gd+gv*dt;ug[i]=gd}
  const TS=Array.from({length:64},(_,k)=>.05+2.95*Math.pow(k/63,1.35));
  const run=TS.map(()=>new Float32Array(NT)),hist=TS.map(()=>new Float32Array(NT));
  TS.forEach((T,k)=>{const w=2*Math.PI/T,c=2*.05*w,K=w*w,kh=K+2*c/dt+4/(dt*dt);let u=0,uv=0,ua=-ag[0]*9.81,mx=0;
    for(let i=0;i<NT;i++){const p=-(ag[i]*9.81);const ph=p+(4/(dt*dt)*u+4/dt*uv+ua)+c*(2/dt*u+uv);const u1=ph/kh,v1=2/dt*(u1-u)-uv,a1=4/(dt*dt)*(u1-u)-4/dt*uv-ua;u=u1;uv=v1;ua=a1;
      hist[k][i]=u;mx=Math.max(mx,Math.abs(u)*w*w/9.81);run[k][i]=mx}});
  const kOf=T=>TS.reduce((b,x,i)=>Math.abs(x-T)<Math.abs(TS[b]-T)?i:b,0);
  const des=T=>.45*1.05*(T<.6?2.5:T<2?1.5/T:3/(T*T));
  return{dt,NT,ag,ug,TS,run,hist,kOf,des,PGA}})();

/* ---------- la idea: seis edificios, un mismo sismo ---------- */
idea($('idea'),[
 ['Cada edificio tiene su propio ritmo','Si empujas un edificio y lo sueltas, se mece de un lado a otro siempre con el mismo tiempo de ida y vuelta: su <b>periodo T</b>. Depende de su altura y su rigidez. Una casa de dos pisos tiene T cercano a 0.1 o 0.2 s; un edificio de 7 pisos, alrededor de 0.6 s; uno de 20 pisos, más de 1.5 s.'],
 ['El sismo no sacude igual a todos','Un sismo mezcla vibraciones rápidas y lentas. El edificio cuyo periodo coincide con las vibraciones más fuertes entra en resonancia y siente mucho más que el suelo. Por eso en un mismo sismo unos edificios sufren y otros casi no se mueven.'],
 ['El espectro lo resume en una curva','Para cada periodo se calcula la aceleración máxima que sentiría un edificio de ese periodo, con 5 % de amortiguamiento. Juntando esos puntos sale el <b>espectro de respuesta</b>. En la figura lo ves armarse: cada barra es un edificio y cada punto, lo máximo que sintió.'],
 ['La norma lo convierte en una regla de diseño','Cada sismo real da una curva con picos distintos. La E.030 usa una curva suave que cubre muchos sismos posibles, el <b>espectro de diseño</b>: Sa/g = Z·U·C·S/R. Z dice dónde estás, S cómo amplifica tu suelo, C la forma de la curva, U qué tan importante es el edificio y R cuánto puede deformarse sin colapsar.'],
 ['De la curva a la fuerza','Con el periodo de tu edificio lees Sa/g en la curva. Multiplicado por el peso sísmico P da la <b>cortante en la base V</b>, la fuerza horizontal total que el edificio debe resistir. Después la norma la reparte entre los pisos, con más fuerza arriba.']],
 [['Entender de dónde sale cada número','Ver cada factor con su valor y su efecto, sin cruzar tablas a mano.'],['Ver qué decisión pesa más','Cambiar suelo, uso o sistema y compararlo con el espectro anterior.'],['Evitar errores de lectura','La herramienta toma los valores de la norma y revisa el mínimo C/R ≥ 0.11.'],['Llegar a la fuerza de diseño','Pasar del periodo del edificio a la cortante en la base y a la fuerza en cada piso.']],'Un sismo, seis edificios');
{const F=$('ideaF');F.innerHTML=`<svg id="osc" viewBox="0 0 520 420" role="img" aria-label="Seis edificios de distinto periodo responden al mismo sismo y arman el espectro"></svg><div class="oscc"><button class="btn sm pri" id="oPlay">Reproducir el sismo</button><span class="seg2"><button class="btn sm" data-g=".75" aria-pressed="true">Lejos</button><button class="btn sm" data-g="1.5" aria-pressed="false">Cerca</button></span><span id="oT" class="ot">t = 0.0 s</span></div><p class="note" id="oN">Toca reproducir: el suelo se mueve igual para los seis, pero cada uno responde distinto.</p>`;
 const sv=$('osc'),E=EQ,PT=[.15,.3,.6,1,1.6,2.5],KS=PT.map(T=>E.kOf(T)),COL=['#7ee0a1','#5cc8ff','#ffb020','#ff8a65','#ff5a36','#c9a7ff'],GY=170;
 svgEl('rect',{x:10,y:GY,width:500,height:8,rx:3,fill:'#2a2e38'},sv);const gnd=svgEl('g',{},sv);
 const B=PT.map((T,i)=>{const x=55+i*82,h=Math.min(150,26+T*52);const g=svgEl('g',{},gnd);const body=svgEl('path',{fill:'#1b1e25',stroke:COL[i],'stroke-width':2},g);
   svgText(sv,x,GY+24,`T = ${T} s`,{'text-anchor':'middle','font-size':11.5,fill:COL[i],'font-family':'Roboto Mono'});return{x,h,body,i}});
 const CX0=48,CX1=500,CY0=372,CY1=220;svgEl('line',{x1:CX0,x2:CX1,y1:CY0,y2:CY0,stroke:'#2a2e38'},sv);svgEl('line',{x1:CX0,x2:CX0,y1:CY1,y2:CY0,stroke:'#2a2e38'},sv);
 svgText(sv,CX0,CY1-6,'Sa (g) máxima',{'font-size':11.5,fill:'#eef0f4','font-weight':700});svgText(sv,CX1,CY0+36,'Periodo T (s)',{'text-anchor':'end','font-size':11,fill:'#9aa1ae'});
 [0,1,2,3].forEach(T=>svgText(sv,CX0+T/3*(CX1-CX0),CY0+16,T,{'text-anchor':'middle','font-size':10.5,fill:'#9aa1ae','font-family':'Roboto Mono'}));
 const cv=svgEl('path',{fill:'none',stroke:'#ff5a36','stroke-width':2.4},sv);const des=svgEl('path',{fill:'none',stroke:'#9aa1ae','stroke-width':1.4,'stroke-dasharray':'5 5'},sv);
 const dots=PT.map((T,i)=>svgEl('circle',{r:5,fill:COL[i],stroke:'#0d0e11','stroke-width':2},sv));const lg=svgText(sv,CX1,CY1+4,'',{'text-anchor':'end','font-size':11,fill:'#9aa1ae'});
 let G=.75,i0=0,t0=null,playing=false,vis=false;const YMX=()=>1.9*G;
 const sx=T=>CX0+T/3*(CX1-CX0),sy=v=>CY0-Math.min(1,v/YMX())*(CY0-CY1);
 des.setAttribute('d',E.TS.map((T,k)=>`${k?'L':'M'}${sx(T).toFixed(1)},${sy(E.des(T)).toFixed(1)}`).join(''));lg.textContent='línea punteada: diseño E.030 sin reducir';
 const draw=i=>{const ii=Math.max(0,Math.min(E.NT-1,i));const ug=E.ug[ii]*G*260;gnd.setAttribute('transform',`translate(${ug.toFixed(1)} 0)`);
   B.forEach(b=>{const u=E.hist[KS[b.i]][ii]*G*900*Math.min(1,.5+b.h/150),dx=Math.max(-30,Math.min(30,u)),w=16;b.body.setAttribute('d',`M${b.x-w},${GY} L${b.x-w+dx},${GY-b.h} L${b.x+w+dx},${GY-b.h} L${b.x+w},${GY} Z`)});
   cv.setAttribute('d',i<=0?'':E.TS.map((T,k)=>`${k?'L':'M'}${sx(T).toFixed(1)},${sy(E.run[k][ii]*G).toFixed(1)}`).join(''));
   dots.forEach((d,j)=>{d.setAttribute('cx',sx(PT[j]));d.setAttribute('cy',sy(i<=0?0:E.run[KS[j]][ii]*G))});$('oT').textContent=`t = ${(ii*E.dt).toFixed(1)} s`;
   if(i>=E.NT-1){let bj=0;KS.forEach((k,j)=>{if(E.run[k][ii]>E.run[KS[bj]][ii])bj=j});$('oN').textContent=`Terminó. El que más sintió fue el de T = ${PT[bj]} s, con ${(E.run[KS[bj]][ii]*G).toFixed(2)} g, mientras el suelo llegó a ${(E.PGA*G).toFixed(2)} g. Esa curva es el espectro de este sismo.`}};
 const loop=now=>{if(!playing)return;if(t0===null)t0=now;const i=Math.floor((now-t0)/1000/E.dt);draw(i);if(i>=E.NT-1){playing=false;$('oPlay').textContent='Repetir el sismo';return}requestAnimationFrame(loop)};
 const play=()=>{t0=null;playing=true;$('oPlay').textContent='Reproduciendo…';$('oN').textContent='El suelo se mueve igual para los seis, pero cada uno responde distinto según su periodo.';requestAnimationFrame(loop)};
 $('oPlay').addEventListener('click',play);F.querySelectorAll('[data-g]').forEach(b=>b.addEventListener('click',()=>{G=+b.dataset.g;F.querySelectorAll('[data-g]').forEach(x=>x.setAttribute('aria-pressed',x===b));play()}));
 draw(0);onView(sv,()=>{if(!playing)play()})}

/* ---------- panel en vivo sobre la escena ---------- */
function eqHud(stage){const d=document.createElement('div');d.className='eqhud';d.innerHTML=`<div class="eqh"><b>Sismo de ejemplo</b><span id="eqt">en calma</span></div>
<p class="eql">Aceleración del suelo</p><canvas id="eqA"></canvas>
<p class="eql">Espectro de respuesta <small>se arma mientras dura el sismo</small></p><canvas id="eqS"></canvas>
<div class="eqk"><span><i class="k1"></i>este sismo</span><span><i class="k2"></i>E.030 zona 4, suelo S2, sin reducir</span><span><i class="k3"></i>el edificio</span><span><i class="k4"></i>rojo: se deforma más</span></div>
<div class="eqe"><span>Epicentro</span><button data-e="far" aria-pressed="true">Lejos</button><button data-e="near" aria-pressed="false">Cerca</button></div><p class="eqw" id="eqw"></p><p class="eqd" id="eqd"></p><button class="btn ghost eqb" id="eqR">Repetir el sismo</button>`;stage.appendChild(d);d.addEventListener('pointerdown',e=>e.stopPropagation());{const mq=matchMedia('(max-width:980px)'),place=()=>{if(mq.matches){if(d.parentNode!==stage.parentNode)stage.after(d)}else if(d.parentNode!==stage)stage.appendChild(d)};place();if(mq.addEventListener)mq.addEventListener('change',place);else if(mq.addListener)mq.addListener(place)}
  const cv=[$('eqA'),$('eqS')].map(c=>{const x=c.getContext('2d');return{c,x}});
  const fit=()=>cv.forEach(o=>{const r=o.c.getBoundingClientRect(),p=Math.min(2,devicePixelRatio);const W=Math.max(10,Math.round(r.width*p)),Hh=Math.max(10,Math.round(r.height*p));if(o.c.width!==W)o.c.width=W;if(o.c.height!==Hh)o.c.height=Hh;o.p=p});new ResizeObserver(fit).observe(d);fit();
  return{d,cv}}
function drawHud(H,i,T1,sc=1){const E=EQ,[A,S]=H.cv;
  {const {c,x,p}=A,w=c.width,h=c.height,m=h/2;x.clearRect(0,0,w,h);x.strokeStyle='rgba(255,255,255,.12)';x.lineWidth=p;x.beginPath();x.moveTo(0,m);x.lineTo(w,m);x.stroke();
   x.strokeStyle='rgba(255,255,255,.18)';x.beginPath();for(let k=0;k<E.NT;k+=2){const X=k/E.NT*w,Y=m-E.ag[k]*sc/.8*m*.9;k?x.lineTo(X,Y):x.moveTo(X,Y)}x.stroke();
   x.strokeStyle='#ff8a65';x.lineWidth=1.6*p;x.beginPath();for(let k=0;k<=i;k+=2){const X=k/E.NT*w,Y=m-E.ag[k]*sc/.8*m*.9;k?x.lineTo(X,Y):x.moveTo(X,Y)}x.stroke();
   if(i>0&&i<E.NT){const X=i/E.NT*w;x.fillStyle='#fff';x.fillRect(X-p,0,2*p,h)}
   x.fillStyle='rgba(255,255,255,.6)';x.font=`${11*p}px Roboto Mono, monospace`;x.fillText('0 s',3*p,h-4*p);x.textAlign='right';x.fillText('20 s',w-3*p,h-4*p);x.fillText(`máx ${(E.PGA*sc).toFixed(2)} g`,w-3*p,12*p);x.textAlign='left'}
  {const {c,x,p}=S,w=c.width,h=c.height,L=30*p,B=h-18*p,R=w-6*p,TOP=8*p,YM=1.6;const sx=T=>L+T/3*(R-L),sy=v=>B-v/YM*(B-TOP);x.clearRect(0,0,w,h);
   x.strokeStyle='rgba(255,255,255,.1)';x.lineWidth=p;x.fillStyle='rgba(255,255,255,.55)';x.font=`${10.5*p}px Roboto Mono, monospace`;
   [0,1,2,3].forEach(T=>{x.beginPath();x.moveTo(sx(T),TOP);x.lineTo(sx(T),B);x.stroke();x.fillText(T+(T===3?' s':''),sx(T)-(T===3?18*p:3*p),h-4*p)});[0,.5,1,1.5].forEach(v=>{x.beginPath();x.moveTo(L,sy(v));x.lineTo(R,sy(v));x.stroke();x.fillText(v.toFixed(1),2*p,sy(v)+4*p)});
   x.setLineDash([5*p,5*p]);x.strokeStyle='rgba(255,255,255,.55)';x.lineWidth=1.4*p;x.beginPath();for(let k=0;k<=90;k++){const T=.02+k/90*2.98,X=sx(T),Y=sy(E.des(T));k?x.lineTo(X,Y):x.moveTo(X,Y)}x.stroke();x.setLineDash([]);
   const ii=Math.max(0,Math.min(E.NT-1,i));if(i>=0){x.strokeStyle='#ff5a36';x.lineWidth=2.4*p;x.beginPath();E.TS.forEach((T,k)=>{const X=sx(T),Y=sy(E.run[k][ii]*sc);k?x.lineTo(X,Y):x.moveTo(X,Y)});x.stroke();
     const k1=E.kOf(T1),v=E.run[k1][ii]*sc;x.fillStyle='#ffb020';x.beginPath();x.arc(sx(T1),sy(v),4.5*p,0,7);x.fill();x.fillStyle='#ffb020';x.font=`600 ${11*p}px Roboto Mono, monospace`;x.fillText(`Sa = ${v.toFixed(2)} g`,sx(T1)+8*p,sy(v)-6*p)}
   x.fillStyle='rgba(255,255,255,.75)';x.font=`600 ${10.5*p}px Roboto Mono, monospace`;x.fillText('Sa (g)',L+30*p,TOP+10*p)}}

/* ---------- daño: grietas en X entre ventanas, vidrios rotos, concreto descascarado ---------- */
const DMG=(()=>{const R=Math.random;
  const crk=(x,x0,y0,ang,len,wd,br)=>{const pts=[[x0,y0]],bs=[];let X=x0,Y=y0;const n=Math.max(3,len/3|0);for(let i=0;i<n;i++){const a=ang+(R()-.5)*1.1;X+=Math.cos(a)*len/n;Y+=Math.sin(a)*len/n;pts.push([X,Y]);if(br>0&&R()<.22)bs.push([X,Y])}
    x.lineCap='round';x.lineJoin='round';x.strokeStyle='rgba(255,255,255,.3)';x.lineWidth=wd+1.4;x.beginPath();pts.forEach(([a,b],i)=>i?x.lineTo(a+.6,b+.6):x.moveTo(a+.6,b+.6));x.stroke();
    x.strokeStyle='rgba(58,50,44,.92)';x.lineWidth=wd;x.beginPath();pts.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.stroke();bs.forEach(([a,b])=>crk(x,a,b,ang+(R()<.5?.8:-.8),len*.35,wd*.55,br-1))};
  const PIER=[3,33,63,93,123];
  const xc=(x,f,k,wd,both)=>{const y=f*32,p=PIER[k],sg=R()<.5?1:-1;crk(x,p-sg*(9+R()*5),y+2+R()*4,Math.atan2(24,sg*24)+(R()-.5)*.3,22+R()*16,wd,2);if(both)crk(x,p+sg*(9+R()*5),y+2+R()*4,Math.atan2(24,-sg*24)+(R()-.5)*.3,22+R()*16,wd,2)};
  const brk=(x,f,k)=>{const X=8+k*30,Y=f*32+6;x.fillStyle='#3a434b';x.fillRect(X,Y,20,17);x.strokeStyle='rgba(220,235,245,.75)';x.lineWidth=.8;const cx=X+4+R()*12,cy=Y+3+R()*10;for(let i=0;i<5;i++){const a=R()*6.28;x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+Math.cos(a)*14,cy+Math.sin(a)*12);x.stroke()}
    x.fillStyle='rgba(170,200,220,.55)';x.beginPath();x.moveTo(X,Y+17);x.lineTo(X+5+R()*8,Y+8+R()*6);x.lineTo(X+12+R()*8,Y+17);x.fill()};
  const spl=(x,f,k)=>{const y=f*32+20,p=PIER[k];x.fillStyle='#a39d92';x.beginPath();for(let i=0;i<9;i++){const a=i/9*6.28,r=5+R()*4;x.lineTo(p+Math.cos(a)*r*.7,y+Math.sin(a)*r)}x.closePath();x.fill();x.strokeStyle='rgba(40,34,30,.8)';x.lineWidth=1;x.stroke();
    x.strokeStyle='#5d3b28';x.lineWidth=1.2;[-2,2].forEach(o=>{x.beginPath();x.moveTo(p+o,y-7);x.lineTo(p+o+(R()-.5)*3,y+8);x.stroke()})};
  const low=(F,fr)=>{const a=[];for(let f=F-1;f>=Math.max(0,F-Math.max(1,Math.round(F*fr)));f--)a.push(f);return a};
  /* nivel 1 fisuras finas, 2 grietas diagonales desde las esquinas de las ventanas, 3 grietas en X anchas, vidrios rotos y concreto descascarado en el primer piso, 4 colapso del primer piso */
  const draw=(x,F,lv)=>{if(lv===1){for(let i=0;i<3;i++){const f=low(F,.4)[Math.floor(R()*low(F,.4).length)],k=Math.floor(R()*5);crk(x,PIER[k]+(R()-.5)*10,f*32+6,1.1+(R()-.5)*1.4,12+R()*8,1.3,0)}}
    if(lv===2)low(F,.35).forEach(f=>{PIER.forEach((p,k)=>{if(R()<.3)xc(x,f,k,2.2,R()<.25)});for(let k=0;k<4;k++)if(R()<.1)brk(x,f,k)});
    if(lv===3)low(F,.5).forEach((f,i)=>{PIER.forEach((p,k)=>{if(R()<.45)xc(x,f,k,3.2,R()<.6);if(i===0&&R()<.5)spl(x,f,k)});for(let k=0;k<4;k++)if(R()<(i===0?.45:.25))brk(x,f,k);if(i===0)crk(x,0,f*32+28,0,128,1.6,1)});
    if(lv===4)low(F,.2).forEach(f=>{PIER.forEach((p,k)=>{spl(x,f,k);xc(x,f,k,3.6,true)});for(let k=0;k<4;k++)brk(x,f,k)})};
  return{draw,crk}})();
/* ---------- 3D: una cuadra de la ciudad durante el sismo ---------- */
function winTex(floors,base,lit){return canvasTex(128,32*floors,(x,w,h)=>{x.fillStyle=base;x.fillRect(0,0,w,h);for(let f=0;f<floors;f++){const y=f*32;x.fillStyle='rgba(0,0,0,.18)';x.fillRect(0,y+26,w,6);
  for(let k=0;k<4;k++){const on=Math.random()<lit;x.fillStyle=on?'#e9d9b0':'#4d5a66';x.fillRect(8+k*30,y+6,20,17);x.fillStyle='rgba(255,255,255,.18)';x.fillRect(8+k*30,y+6,20,3)}}})}
start3D(()=>{const st=$('heroStage');const HUD=eqHud(st);const T1=.6;
 const H=heroScene(st,(o,u)=>{
  const P=(c,sp,rep)=>{const t=grain(c,sp,6000);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep,rep);return t};
  const ground=new THREE.Mesh(new THREE.PlaneGeometry(160,160),new THREE.MeshStandardMaterial({map:P('#8f8c84',.2,50),roughness:.95}));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;
  u.GU={uG:{value:new Float32Array(64)},uEP:{value:new THREE.Vector2()},uStep:{value:1},uOI:{value:new THREE.Matrix4()}};
  const gsh=m=>{m.userData.noCast=true;m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,u.GU);sh.vertexShader='uniform float uG[64];uniform vec2 uEP;uniform float uStep;uniform mat4 uOI;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvec4 gwp=uOI*modelMatrix*vec4(transformed,1.);float gdd=distance(gwp.xz,uEP)/uStep;int gi=int(clamp(floor(gdd),0.,62.));transformed.x+=mix(uG[gi],uG[gi+1],clamp(gdd-float(gi),0.,1.));')};return m};u.gsh=gsh;
  ground.geometry=new THREE.PlaneGeometry(160,160,96,96);gsh(ground.material);
  u.city=new THREE.Group();o.add(u.city);u.city.add(ground);
  /* cuadrícula de calles: manzanas de 3.4 con pistas de 0.7 */
  const BS=3.4,RW=.7,ZC=-1,asph=new THREE.MeshStandardMaterial({map:P('#3b3d41',.25,30),roughness:.9}),lane=STD(0xe8e2cf,{roughness:.6});gsh(asph);gsh(lane);
  for(let k=-6;k<=6;k++){const x=k*BS+BS/2,z=ZC+k*BS+BS/2;[[x,ZC,RW,60],[0,z,60,RW]].forEach(([px,pz,w,d])=>{const r=new THREE.Mesh(new THREE.PlaneGeometry(w,d,Math.ceil(w/.5),Math.ceil(d/.5)),asph);r.rotation.x=-Math.PI/2;r.position.set(px,.005,pz);r.receiveShadow=true;u.city.add(r)});
    for(let j=-28;j<28;j+=.9){const m=new THREE.Mesh(new THREE.PlaneGeometry(.4,.04),lane);m.rotation.x=-Math.PI/2;m.position.set(j,.01,z);u.city.add(m)}}
  const walk=new THREE.MeshStandardMaterial({map:P('#b6b2a8',.2,8),roughness:.85}),grassM=new THREE.MeshStandardMaterial({map:P('#5d7744',.3,6),roughness:1});gsh(walk);gsh(grassM);
  const trunk=STD(0x5b4636,{roughness:.9}),leaf=STD(0x4f7a3a,{roughness:.85});u.trees=[];
  const leaf2=STD(0x3f6a32,{roughness:.85}),leaf3=STD(0x5d8a42,{roughness:.85});const tree=(x,z,sc=1)=>{const g=new THREE.Group();g.position.set(x,.06,z);g.scale.setScalar(sc);g.userData.x0=x;g.userData.d=0;const tr=new THREE.Mesh(new THREE.CylinderGeometry(.03,.04,.32,8),trunk);tr.position.y=.16;g.add(tr);const cr=new THREE.Mesh(new THREE.IcosahedronGeometry(.2,1),[leaf,leaf2,leaf3][u.trees.length%3]);cr.position.y=.42;cr.scale.y=1.15;g.add(cr);u.city.add(g);u.trees.push(g)};
  let sd=11;const rn=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
  u.nb=[];const FP=[];const pal=['#b3aa9c','#9ea3a8','#c4b5a0','#8f969c','#b9ab96','#a89585','#c9c2b4','#7f8a91'];
  const addB=(x,z,w,d,f,i)=>{const hh=f*.3,base=pal[i%pal.length];const tex=winTex(f,base,.16);
    const uni={uD:{value:0},uH:{value:hh}};const sh=mt=>{mt.onBeforeCompile=s=>{s.uniforms.uD=uni.uD;s.uniforms.uH=uni.uH;s.vertexShader='uniform float uD;uniform float uH;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed.x+=uD*sin(1.5708*clamp(position.y/uH,0.,1.));')};return mt};
    const mats=[1,1,0,0,1,1].map(k=>sh(k?new THREE.MeshStandardMaterial({map:tex,roughness:.8}):new THREE.MeshStandardMaterial({color:C(base),roughness:.9})));mats.forEach(m=>m.emissive=C(0xff3b1f));
    FP.push([x,z,w/2,d/2]);const m=new THREE.Mesh(new THREE.BoxGeometry(w,hh,d,1,Math.min(f,12),1),mats);m.geometry.translate(0,hh/2,0);m.position.set(x,.06,z);m.customDepthMaterial=sh(new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking}));u.city.add(m);u.nb.push({fp:[x,z,w/2,d/2],m,mats,uni,k:EQ.kOf(Math.min(2.9,.09*f)),h:hh})};
  for(let bx=-5;bx<=5;bx++)for(let bz=-6;bz<=1;bz++){const cx=bx*BS,cz=ZC+bz*BS;const lot=new THREE.Mesh(new THREE.BoxGeometry(BS-RW,.06,BS-RW,10,1,10),walk);lot.position.set(cx,.03,cz);u.city.add(lot);
    const dc=Math.hypot(cx,cz-ZC+4)/BS;const main=bx===0&&bz===0;if(main){const lawn=new THREE.Mesh(new THREE.BoxGeometry(1.2,.02,.9,4,1,3),grassM);lawn.position.set(cx+.8,.07,cz+.9);u.city.add(lawn);tree(cx+1.1,cz+1.1);tree(cx+.5,cz+1.15);
      addB(cx-.9,cz-.9,.8,.7,3,1);addB(cx+.95,cz-.95,.7,.7,4,2);continue}
    if((bz===1&&Math.abs(bx)<=1)||(bx===-3&&bz===-1)||(bx===3&&bz===-2)||(bx===-2&&bz===-4)){const park=new THREE.Mesh(new THREE.BoxGeometry(BS-RW-.2,.02,BS-RW-.2,10,1,10),grassM);park.position.set(cx,.07,cz);u.city.add(park);for(let k=0;k<5;k++)tree(cx-1+rn()*2,cz-1+rn()*2);continue}
    const tall=Math.max(2,Math.round((14-dc*2.2)*(.5+rn()*.7)));
    [[-.62,-.62],[.62,-.62],[-.62,.62],[.62,.62]].forEach(([ox,oz],q)=>{if(rn()<.18)return;const f=Math.max(2,Math.round(tall*(.45+rn()*.75)));addB(cx+ox,cz+oz,.9+rn()*.25,.9+rn()*.25,f,bx*7+bz*3+q+20)})}
  /* árboles en las veredas, donde no hay edificio */
  FP.push([0,ZC,.6,.5]);const freeAt=(x,z,r)=>FP.every(([fx,fz,hw,hd])=>Math.abs(x-fx)>hw+r||Math.abs(z-fz)>hd+r);
  for(let bx=-5;bx<=5;bx++)for(let bz=-6;bz<=1;bz++){const cx=bx*BS,cz=ZC+bz*BS;if(bz===1&&Math.abs(bx)<=1)continue;
    [-1.05,-.35,.35,1.05].forEach(a=>[[a,1.22],[a,-1.22],[1.22,a],[-1.22,a]].forEach(([ox,oz])=>{const x=cx+ox,z=cz+oz;if(rn()<.8&&freeAt(x,z,.13))tree(x,z,.62+rn()*.3)}))}
  /* edificio principal de 7 pisos */
  const conc=new THREE.MeshStandardMaterial({map:grain('#bdb9b0',.22,4000),roughness:.85});
  const glass=PHYS(0x86aac2,{roughness:.06,metalness:.1,transparent:true,opacity:.5,envMapIntensity:1.6,clearcoat:1});
  const N=7,Hf=.3,XS=[-.45,-.15,.15,.45],ZS=[-.35,0,.35];u.N=N;u.H=Hf;
  u.bld=new THREE.Group();u.bld.position.set(0,.06,ZC);u.city.add(u.bld);u.sl=[];u.cols=[];u.gl=[];
  for(let i=0;i<=N;i++){const g=new THREE.Group();g.position.y=i*Hf;u.bld.add(g);g.add(new THREE.Mesh(new THREE.BoxGeometry(1.06,.05,.86),conc));
    if(i>0)[-.43,.43].forEach(z=>{const b=new THREE.Mesh(new THREE.BoxGeometry(1.06,.07,.08),conc);b.position.set(0,-.05,z);g.add(b)});
    if(i===N){const pr=new THREE.Mesh(new THREE.BoxGeometry(1.06,.08,.86),conc);pr.position.y=.06;g.add(pr);const tk=new THREE.Mesh(new THREE.BoxGeometry(.22,.16,.18),STD(0x8d9096,{roughness:.6}));tk.position.set(.25,.16,.1);g.add(tk)}
    u.sl.push(g)}
  for(let i=1;i<=N;i++){const cs=[];XS.forEach(x=>ZS.forEach(z=>{const c=new THREE.Mesh(new THREE.BoxGeometry(.065,Hf,.065),conc);c.position.set(x,(i-.5)*Hf,z);u.bld.add(c);cs.push({c,x})}));u.cols.push(cs);
    const gp=new THREE.Group();gp.position.y=(i-.5)*Hf;u.bld.add(gp);
    [[0,0,.425,1.0],[Math.PI,0,-.425,1.0],[Math.PI/2,.52,0,.84],[-Math.PI/2,-.52,0,.84]].forEach(([ry,x,z,w])=>{const p=new THREE.Mesh(new THREE.PlaneGeometry(w,Hf-.06),glass);p.rotation.y=ry;p.position.set(x,0,z);gp.add(p);
      for(let k=1;k<4;k++){const mu=new THREE.Mesh(new THREE.BoxGeometry(.012,Hf-.06,.012),STD(0x30343a,{metalness:.7,roughness:.35}));mu.position.set(-w/2+k*w/4,0,.005);p.add(mu)}});u.gl.push(gp)}
  /* tránsito: autos por su carril derecho, semáforos en los cruces y el que va atrás guarda distancia */
  const cG={b:new THREE.BoxGeometry(.42,.1,.2),t:new THREE.BoxGeometry(.24,.08,.18),w:new THREE.CylinderGeometry(.04,.04,.03,12),l:new THREE.BoxGeometry(.02,.03,.05)};
  const tyre=STD(0x111111,{roughness:.8}),cab=PHYS(0x22303a,{roughness:.1,metalness:.3}),hl=new THREE.MeshBasicMaterial({color:C(0xfff2c4)}),tl=new THREE.MeshBasicMaterial({color:C(0xd42a1e)});
  const CC=[0xb4372b,0x2d5a8c,0xd8d6d0,0x3f6f4a,0xc9a227,0x1f2326,0x8a8f96,0xe8e4da,0x6b2e3a,0x2a6f7a].map(c=>STD(c,{metalness:.5,roughness:.3}));
  const mkCar=k=>{const g=new THREE.Group();const b=new THREE.Mesh(cG.b,CC[k%CC.length]);b.position.y=.09;b.castShadow=true;g.add(b);const tp=new THREE.Mesh(cG.t,cab);tp.position.set(-.02,.18,0);g.add(tp);
    [[-.13,-.1],[.13,-.1],[-.13,.1],[.13,.1]].forEach(([a,b2])=>{const w=new THREE.Mesh(cG.w,tyre);w.rotation.x=Math.PI/2;w.position.set(a,.04,b2);g.add(w)});
    [-.06,.06].forEach(z=>{const h=new THREE.Mesh(cG.l,hl);h.position.set(.211,.1,z);g.add(h);const r=new THREE.Mesh(cG.l,tl);r.position.set(-.211,.1,z);g.add(r)});u.city.add(g);return g};
  const XR=[-3,-2,-1,0,1,2].map(k=>k*BS+BS/2),ZR=[-3,-2,-1,0,1].map(k=>ZC+k*BS+BS/2);u.XR=XR;u.ZR=ZR;
  u.lanes=[];let nc=0;
  ZR.forEach(z=>[1,-1].forEach(d=>u.lanes.push({ax:'x',d,c:z+d*.15,lo:-11,hi:9,X:XR,cars:[]})));
  XR.forEach(x=>[1,-1].forEach(d=>u.lanes.push({ax:'z',d,c:x-d*.15,lo:-13,hi:5,X:ZR,cars:[]})));
  u.lanes.forEach((L,li)=>{const n=2+Math.floor(rn()*2.4),len=L.hi-L.lo,o0=rn()*len;for(let k=0;k<n;k++){const g=mkCar(nc++);g.rotation.y=L.ax==='x'?(L.d>0?0:Math.PI):(L.d>0?-Math.PI/2:Math.PI/2);L.cars.push({g,s:L.lo+(o0+k*len/n)%len,v:.9+rn()*.4})}});
  /* semáforos en los cuatro cruces junto al edificio */
  u.sem=[];u.semM=[];const poleM=STD(0x2a2d31,{metalness:.5,roughness:.5}),lampG=new THREE.SphereGeometry(.035,10,8);
  [[-1,-1],[-1,1],[1,-1],[1,1]].forEach(([a,b])=>{const x=a*BS/2+a*.42,z=ZC+b*BS/2+b*.42;const p=new THREE.Mesh(new THREE.CylinderGeometry(.018,.022,.6,8),poleM);p.position.set(x,.36,z);u.city.add(p);
    const hd=new THREE.Mesh(new THREE.BoxGeometry(.09,.09,.09),poleM);hd.position.set(x,.69,z);u.city.add(hd);
    const lx=new THREE.Mesh(lampG,new THREE.MeshBasicMaterial({color:C(0x2ecc71)}));lx.position.set(x-a*.05,.69,z);u.city.add(lx);const lz=new THREE.Mesh(lampG,new THREE.MeshBasicMaterial({color:C(0xd42a1e)}));lz.position.set(x,.69,z-b*.05);u.city.add(lz);u.sem.push({lx,lz});[p,hd,lx,lz].forEach(m=>u.semM.push({m,x0:m.position.x}))});
  u.vf=1;
  /* ondas que llegan desde el epicentro */
  /* epicentro y frentes de onda: la onda P llega primero y mueve poco; la onda S llega después y sacude fuerte */
  u.EPI={far:V(-17,0,-21),near:V(3.4,0,2.4)};u.epi='far';
  u.em=new THREE.Group();o.add(u.em);const dot=new THREE.Mesh(new THREE.CircleGeometry(.35,40),new THREE.MeshBasicMaterial({color:C(0xff3b1f),fog:false,toneMapped:false}));dot.rotation.x=-Math.PI/2;dot.position.y=.05;u.em.add(dot);
  u.eg=glowSprite('#ff5a36',2.2);u.eg.material.fog=false;u.eg.position.y=.3;u.em.add(u.eg);const pin=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,1.6,10),new THREE.MeshBasicMaterial({color:C(0xff3b1f),fog:false}));pin.position.y=.8;u.em.add(pin);
  u.elab=pill('Epicentro','#ff5a36',.5);u.elab.material.fog=false;u.elab.position.y=1.9;u.em.add(u.elab);
  const ring=(c,op)=>{const r=new THREE.Mesh(new THREE.RingGeometry(1,1.025,200),GLOW(c,0));r.material.fog=false;r.rotation.x=-Math.PI/2;r.position.y=.04;o.add(r);r.userData.op=op;return r};
  u.rP=ring(0x5cc8ff,.55);u.rS=[ring(0xff7a50,.7),ring(0xff7a50,.45),ring(0xff7a50,.3)];
  u.nb.forEach(n=>{const [x1,z1,hw1,hd1]=n.fp;let gp=9;FP.forEach(q=>{if(q===n.fp)return;const [x2,z2,hw2,hd2]=q;if(Math.abs(z1-z2)<hd1+hd2-.01){const g=Math.abs(x1-x2)-hw1-hw2;if(g>-.001)gp=Math.min(gp,g)}});n.gap=Math.max(.02,gp);n.cap=Math.max(.012,.42*n.gap);n.x0=n.m.position.x;n.z0=n.m.position.z;const cv=n.mats[0].map.image,cp=document.createElement('canvas');cp.width=cv.width;cp.height=cv.height;cp.getContext('2d').drawImage(cv,0,0);n.cv=cv;n.cp=cp;n.f=Math.round(n.h/.3);n.lv=0;n.pk=0;n.dy=0;n.cs=-1});u.bx0=u.bld.position.x;
  /* escombros, vidrios y polvo */
  const dbG=new THREE.BoxGeometry(.07,.045,.055),dbM=[0x9c968c,0x857f76,0xb3aca0,0x6d5f52].map(c=>STD(c,{roughness:1})),shG=new THREE.PlaneGeometry(.05,.04),shM=PHYS(0xbcd7e6,{roughness:.05,metalness:.2,transparent:true,opacity:.8,side:THREE.DoubleSide});
  u.deb=[];for(let k=0;k<760;k++){const g=k<660;const m=new THREE.Mesh(g?dbG:shG,g?dbM[k%4]:shM);m.visible=false;m.castShadow=g;u.city.add(m);u.deb.push({m,on:false,v:V(),w:V(),g})}
  const dust=canvasTex(128,128,(x,w,h)=>{for(let i=0;i<7;i++){const cx=34+Math.random()*60,cy=34+Math.random()*60,rr=22+Math.random()*26,g=x.createRadialGradient(cx,cy,2,cx,cy,rr);g.addColorStop(0,'rgba(168,154,132,.6)');g.addColorStop(1,'rgba(160,148,128,0)');x.fillStyle=g;x.fillRect(0,0,w,h)}const r=x.createRadialGradient(64,64,4,64,64,62);r.addColorStop(0,'rgba(165,152,132,.55)');r.addColorStop(.6,'rgba(158,146,128,.28)');r.addColorStop(1,'rgba(170,165,150,0)');x.fillStyle=r;x.fillRect(0,0,w,h)});
  u.dust=[];for(let k=0;k<170;k++){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:dust,transparent:true,depthWrite:false,opacity:0}));sp.visible=false;u.city.add(sp);u.dust.push({sp,on:false,t:0,s0:1,s1:2,v:V()})}
  u.spawn=(x,y,z,n,glass,spread)=>{let c=0;for(const d of u.deb){if(c>=n)break;if(d.on||d.g===glass)continue;d.on=true;d.m.visible=true;d.m.scale.setScalar(glass?1:.6+Math.random()*1.4);d.m.position.set(x+(Math.random()-.5)*spread,y*Math.random(),z+(Math.random()-.5)*spread);d.v.set((Math.random()-.5)*.5,.1+Math.random()*.2,(Math.random()-.5)*.5);d.w.set(Math.random()*6,Math.random()*6,Math.random()*6);d.rest=false;c++}};
  u.spawnF=(n,cnt,out)=>{const [fx,fz,hw,hd]=n.fp,bx=n.m.position.x;let c=0;for(const d of u.deb){if(c>=cnt)break;if(d.on||!d.g)continue;const side=Math.floor(Math.random()*4),a=(Math.random()-.5)*2;const px=side<2?(side?1:-1)*hw:a*hw,pz=side<2?a*hd:(side===2?1:-1)*hd;
    d.on=true;d.m.visible=true;d.rest=false;d.m.scale.setScalar(.6+Math.random()*1.6);d.m.position.set(bx+px,.1+Math.random()*n.h*.85,fz+pz);const ox=side<2?Math.sign(px):0,oz=side<2?0:Math.sign(pz);d.v.set(ox*(.15+Math.random()*out)+(Math.random()-.5)*.15,Math.random()*.15,oz*(.15+Math.random()*out)+(Math.random()-.5)*.15);d.w.set(Math.random()*6,Math.random()*6,Math.random()*6);c++}};
  u.pile=(n,cnt)=>{const [fx,fz,hw,hd]=n.fp,bx=n.m.position.x;let c=0;for(const d of u.deb){if(c>=cnt)break;if(d.on||!d.g)continue;const a=Math.random()*6.28,r=1+Math.random()*.55;d.on=true;d.rest=true;d.m.visible=true;d.m.scale.set(1.5+Math.random()*2.5,1+Math.random()*2,1.5+Math.random()*2.5);
    d.m.position.set(bx+Math.cos(a)*hw*r,.07+Math.random()*.05,fz+Math.sin(a)*hd*r);d.m.rotation.set(Math.random()*.6,Math.random()*3,Math.random()*.6);c++}};
  u.puff=(x,y,z,n,big)=>{let c=0;for(const d of u.dust){if(c>=n)break;if(d.on)continue;d.on=true;d.sp.visible=true;d.t=0;d.life=big?6+Math.random()*3:3+Math.random()*1.5;d.s0=big?.9:.35;d.s1=big?4.2+Math.random()*2.2:1.5+Math.random()*.8;d.sp.position.set(x+(Math.random()-.5)*(big?1:.4),y+Math.random()*.2,z+(Math.random()-.5)*(big?1:.4));d.v.set((Math.random()-.5)*.15,.08+Math.random()*.1,(Math.random()-.5)*.15);c++}};
  /* daño del edificio principal: paños de vidrio rajados o caídos y rótulas en las columnas del primer piso */
  const cg=canvasTex(256,64,(x,w,h)=>{x.fillStyle='rgba(150,180,200,.6)';x.fillRect(0,0,w,h);for(let k=0;k<3;k++){const cx=30+k*85+Math.random()*30,cy=10+Math.random()*44;for(let i=0;i<6;i++)DMG.crk(x,cx,cy,Math.random()*6.28,24+Math.random()*22,2.2,1)}});
  const bg2=canvasTex(256,64,(x,w,h)=>{x.fillStyle='rgba(150,180,200,.6)';x.fillRect(0,0,w,h);for(let k=0;k<2;k++){const cx=50+k*120+Math.random()*40,cy=32;x.fillStyle='rgba(70,82,92,.85)';x.beginPath();for(let i=0;i<11;i++){const a=i/11*6.28,r=(10+Math.random()*16);x.lineTo(cx+Math.cos(a)*r*1.4,cy+Math.sin(a)*r*.9)}x.closePath();x.fill();for(let i=0;i<7;i++)DMG.crk(x,cx,cy,Math.random()*6.28,30+Math.random()*30,2,1)}});u.brM=PHYS(0xffffff,{map:bg2,roughness:.15,transparent:true,opacity:.85,side:THREE.DoubleSide});
  u.cgM=PHYS(0xffffff,{map:cg,roughness:.1,transparent:true,opacity:.75,side:THREE.DoubleSide});u.panes=[];u.gl.forEach((gp,k)=>gp.children.forEach(p=>u.panes.push({p,k,m0:p.material})));
  u.hinge=[];const hm=STD(0x7d776d,{roughness:1}),rb=STD(0x5d3b28,{roughness:.7});u.cols[0].forEach(({c})=>[1,-1].forEach(sg=>{const h=new THREE.Mesh(new THREE.BoxGeometry(.075,.045,.075),hm);h.position.y=sg*(Hf/2-.03);h.visible=false;c.add(h);u.hinge.push(h)}));
  {const ct=(w,h,f)=>canvasTex(w,h,x=>{x.clearRect(0,0,w,h);f(x,w,h)});const R=Math.random;
   const bT=[0,1,2].map(()=>ct(96,48,x=>{[18,78].forEach(cx=>{for(let i=0;i<3;i++)DMG.crk(x,cx+(R()-.5)*16,1,1.57+(R()-.5)*.6,44,3,1)})}));
   const cT=[0,1].map(()=>ct(32,64,x=>{for(let i=0;i<3;i++)DMG.crk(x,1,10+i*16+R()*6,(R()-.5)*.6,34,3,1)}));
   const dm=t=>new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});const bM=bT.map(dm),cM=cT.map(dm);
   u.mdec=[];const add=(par,w,h,pos,ry,mat,need)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),mat);m.position.copy(pos);m.rotation.y=ry;m.visible=false;m.renderOrder=3;par.add(m);u.mdec.push({m,need})};
   for(let i=1;i<=N;i++)XS.forEach((x,k)=>{if(i>=5&&R()<.5)return;const need=i<=2?(R()<.5?1:2):i<=4?2:3;add(u.sl[i],.24,.1,V(x,-.04,.43+.042),0,bM[(i+k)%3],need)});
   [-.35,.35].forEach(z=>{for(let i=1;i<=4;i++){const need=i<=2?2:3;add(u.sl[i],.2,.05,V(.53+.002,0,z),Math.PI/2,bM[i%3],need)}});
   [0,1].forEach(s0=>u.cols[s0].forEach(({c},k)=>{[[-1,s0?3:2],[1,3]].forEach(([sg,need])=>{const y=sg*(Hf/2-.045);add(c,.066,.08,V(0,y,.0335),0,cM[k%2],need);add(c,.066,.08,V(.0335,y,0),Math.PI/2,cM[(k+1)%2],need)})}))}
  u.RMX=EQ.hist.map(h=>{const r=new Float32Array(h.length);let m=0;for(let i=0;i<h.length;i++){m=Math.max(m,Math.abs(h[i]));r[i]=m}return r});u.mlv=0;u.mpk=0;u.ncol=0;u.ptc=0;u.R=[.2,.29,.36,.45];
  u.resetDmg=()=>{u.nb.forEach(n=>{if(n.lv){const x=n.cv.getContext('2d');x.clearRect(0,0,n.cv.width,n.cv.height);x.drawImage(n.cp,0,0);n.mats[0].map.needsUpdate=true}n.lv=0;n.pk=0;n.dy=0;n.cs=-1;n.col=false;n.m.rotation.set(0,0,0)});
    u.deb.forEach(d=>{d.on=false;d.m.visible=false});u.dust.forEach(d=>{d.on=false;d.sp.visible=false});u.panes.forEach(q=>{q.p.material=q.m0;q.p.visible=true});u.hinge.forEach(h=>h.visible=false);u.mdec.forEach(o2=>o2.m.visible=false);u.mlv=0;u.mpk=0;u.ncol=0};
  u.lab=callout(u.sl[N],'Edificio de 7 pisos · T = 0.6 s',V(0,.14,0),V(0,.5,0),'#ffb020',.22);{const ar=new THREE.Mesh(new THREE.ConeGeometry(.07,.16,16),new THREE.MeshBasicMaterial({color:C(0xffb020),depthTest:false,toneMapped:false}));ar.rotation.x=Math.PI;ar.position.y=.3;ar.renderOrder=11;u.sl[N].add(ar);u.arw=ar}
 },(u,t,sp)=>{
  const ZC=-1,E=EQ,VP=7,VS=4,EP=u.EPI[u.epi],far=u.epi==='far',G0=far?.75:1.5;
  const dOf=(x,z)=>Math.hypot(x-EP.x,z-EP.z),dM=dOf(0,ZC),dMax=dOf(17,-22)+4;u.em.position.copy(EP);u.em.scale.setScalar(far?1:.5);u.eg.material.opacity=.6+.4*Math.sin(t*6);
  const cyc=1+dMax/VS+21+4,tc=t%cyc,tq=tc-1;const at=d=>Math.floor((tq-d/VS)/E.dt);const amp=d=>Math.min(2.2,Math.max(.25,(dM+6)/(d+6)));const gd=d=>{const li=at(d);return !RM&&li>=0&&li<E.NT?E.ug[li]*4.5*amp(d)*G0:0};
  {const GU=u.GU,st=(dMax+6)/63;GU.uStep.value=st;GU.uEP.value.set(EP.x,EP.z);for(let k=0;k<64;k++)GU.uG.value[k]=gd(k*st);GU.uOI.value.copy(u.city.parent.matrixWorld).invert();u.st=st}
  const gT=d=>{const x=d/u.st,i=Math.max(0,Math.min(62,Math.floor(x))),f=Math.max(0,Math.min(1,x-i)),G=u.GU.uG.value;return G[i]+(G[i+1]-G[i])*f};
  const aL=d=>{const li=at(d);return !RM&&li>=0&&li<E.NT?E.ag[li]*G0*amp(d):0};
  if(tc<u.ptc-1)u.resetDmg();u.ptc=tc;const im=at(dM),on=!RM&&im>=0&&im<E.NT,ii=Math.max(0,Math.min(E.NT-1,im)),ex=on?1:0;const a=ex*E.ag[ii]*G0;
  u.C.position.x+=a*.05;u.C.position.y+=ex*Math.sin(tc*53)*Math.abs(a)*.03;
  u.trees.forEach((tr,k)=>{const d=dOf(tr.userData.x0,tr.position.z),la=aL(d);tr.position.x=tr.userData.x0+gT(d);tr.rotation.z=-la*.07*(1+.3*Math.sin(k));tr.rotation.x=la*.02*Math.cos(k)});const dt=Math.min(.05,Math.max(0,t-(u.lt??t)));u.lt=t;u.vf+=((on?0:1)-u.vf)*Math.min(1,dt*(on?3:.6));
  const ph=t%10,gX=ph<4.4,gZ=ph>=5&&ph<9.4;u.sem.forEach(({lx,lz})=>{lx.material.color.setHex(gX?0x2ecc71:ph<5?0xf1c40f:0xd42a1e);lz.material.color.setHex(gZ?0x2ecc71:ph>=9.4?0xf1c40f:0xd42a1e)});
  u.semM.forEach(o2=>o2.m.position.x=o2.x0+gT(dOf(o2.x0,o2.m.position.z)));u.lanes.forEach(L=>{const len=L.hi-L.lo,green=L.ax==='x'?gX:gZ;const ord=L.cars.slice().sort((p,q)=>L.d*(p.s-q.s));
    ord.forEach((c,k)=>{let adv=RM?0:c.v*u.vf*dt;const nx=ord[(k+1)%ord.length];if(nx!==c){let gap=L.d*(nx.s-c.s);if(gap<0)gap+=len;adv=Math.min(adv,Math.max(0,gap-.62))}
      if(!green)L.X.forEach(xc=>{const stop=xc-L.d*.62,ds=L.d*(stop-c.s);if(ds>=-.001&&ds<1)adv=Math.min(adv,Math.max(0,ds))});
      c.s+=L.d*adv;if(c.s>L.hi)c.s-=len;if(c.s<L.lo)c.s+=len;const e=Math.min(1,(c.s-L.lo)/1.2,(L.hi-c.s)/1.2);
      const g=c.g;g.scale.setScalar(Math.max(.01,e));if(L.ax==='x')g.position.set(c.s,.005,L.c);else g.position.set(L.c,.005,c.s);{const d=dOf(g.position.x,g.position.z),la=aL(d);g.position.x+=gT(d);g.position.y=.005+Math.abs(la)*.02*Math.abs(Math.sin(tc*29+c.s));g.rotation.z=la*.05}
      })});
  u.bld.position.x=u.bx0+gT(dM);
  const ur=ex*E.hist[E.kOf(T1)][ii]*9*G0;const xs=[0];for(let k=1;k<=u.N;k++)xs.push(ur*Math.sin(Math.PI*k/(2*u.N)));
  u.sl.forEach((s2,k)=>s2.position.x=xs[k]);u.cols.forEach((cs,k)=>{const a2=xs[k],b2=xs[k+1],rz=-Math.atan2(b2-a2,u.H);cs.forEach(({c,x})=>{c.position.x=x+(a2+b2)/2;c.rotation.z=rz})});u.gl.forEach((gp,k)=>gp.position.x=(xs[k]+xs[k+1])/2);
  u.nb.forEach(n=>{const d=dOf(n.x0,n.z0),li=at(d),ok=!RM&&li>=0&&li<E.NT,j=Math.max(0,Math.min(E.NT-1,li));const A=amp(d)*G0*(far?.55+.45*Math.min(1.6,n.h/1.8):1.15-.25*Math.min(1,n.h/3));
    const dr=ok?E.hist[n.k][j]*9*A*Math.min(1.6,n.h/2.1+.4):0;const dv=dr*.6;n.uni.uD.value=n.cap*Math.tanh(dv/n.cap);n.m.position.x=n.x0+gT(d);
    const pw=!RM&&tq>d/VP&&li<0;n.m.position.y=.06+(pw?Math.sin(t*61+n.x0)*.006*amp(d)*G0:0);const r=Math.min(1,Math.max(0,Math.abs(dr)/n.h*6-.35));n.mats.forEach(m=>m.emissiveIntensity=r*.32);
    if(ok&&!n.col){const q=u.RMX[n.k][j]*9*A*Math.min(1.6,n.h/2.1+.4)/n.h*(far?.85:1);n.pk=Math.max(n.pk,q);let lv=n.pk>u.R[2]?3:n.pk>u.R[1]?2:n.pk>u.R[0]?1:0;if(!far&&n.pk>u.R[3]&&n.f<=6&&u.ncol<3&&d<10&&n.x0>-3.3&&n.z0>-9.5)lv=4;
      if(lv>n.lv){const x=n.cv.getContext('2d');for(let k=n.lv+1;k<=Math.min(lv,3);k++)DMG.draw(x,n.f,k);if(lv===4)DMG.draw(x,n.f,4);n.mats[0].map.needsUpdate=true;
        const bx=n.m.position.x,bz=n.z0;if(lv>=2)u.spawnF(n,lv===2?10:26,.35);if(lv>=2&&lv<4)u.puff(bx,.12,bz,lv===2?2:5,false);
        if(lv===4){n.col=true;u.ncol++;n.cs=tc;n.tz=(Math.random()<.5?-1:1)*Math.min(.12,n.gap*.85/n.h);n.tx=(Math.random()-.5)*.02;u.spawnF(n,90,.7);u.pile(n,45);u.puff(bx,.15,bz,18,true)}n.lv=lv}}
    if(ok&&n.lv>=2&&!RM&&Math.random()<dt*(n.col?6:n.lv===3?2.2:.8)){u.spawnF(n,n.col?3:1,.3);if(Math.random()<.35)u.puff(n.m.position.x,.1,n.z0,1,n.col)}
    if(n.col){const p=Math.min(1,(tc-n.cs)/.9),e=p*p;n.dy=-e*.3*.92;n.m.rotation.z=e*n.tz;n.m.rotation.x=e*n.tx;n.uni.uD.value*=1-.7*p}
    n.m.position.y+=n.dy});
  /* edificio principal */
  {const q=u.RMX[E.kOf(T1)][ii]*9*G0/(u.N*u.H);if(on)u.mpk=Math.max(u.mpk,q);const lv=u.mpk>u.R[2]*.8?3:u.mpk>u.R[1]*.8?2:u.mpk>u.R[0]*.8?1:0;
   if(lv>u.mlv){u.mdec.forEach(o2=>{if(o2.need<=lv)o2.m.visible=true});if(lv>=2)u.panes.forEach(o2=>{if(o2.k<5&&Math.random()<.45)o2.p.material=u.cgM});if(lv>=3){u.panes.forEach(o2=>{if(o2.k<4&&Math.random()<.22){o2.p.material=u.brM;const wp=new THREE.Vector3();o2.p.getWorldPosition(wp);u.city.worldToLocal(wp);u.spawn(wp.x,wp.y*1.6,wp.z,4,true,.3)}});u.hinge.forEach(h=>h.visible=Math.random()<.7);u.puff(u.bld.position.x,.1,ZC,2,false)}u.mlv=lv}}
  if(!far&&!RM){const rs=VS*tq;if(rs>.3&&rs<9&&Math.random()<dt*14){const a2=Math.random()*6.28;u.puff(EP.x+Math.cos(a2)*rs,.05,EP.z+Math.sin(a2)*rs,1,false)}}
  /* escombros que caen y polvo que se levanta */
  u.deb.forEach(d=>{if(!d.on||d.rest)return;d.v.y-=1.6*dt;d.m.position.addScaledVector(d.v,dt);d.m.rotation.x+=d.w.x*dt;d.m.rotation.y+=d.w.y*dt;if(d.m.position.y<.08){d.m.position.y=.08;d.v.multiplyScalar(.3);d.v.y=Math.abs(d.v.y)*.3;if(d.v.length()<.05){d.rest=true;d.m.rotation.x=0;d.m.rotation.z=0}}});
  u.dust.forEach(d=>{if(!d.on)return;d.t+=dt;const p=d.t/d.life;if(p>=1){d.on=false;d.sp.visible=false;return}d.sp.position.addScaledVector(d.v,dt);const s2=d.s0+(d.s1-d.s0)*Math.sqrt(p);d.sp.scale.set(s2,s2*.8,1);d.sp.material.opacity=.95*(1-p*p)*Math.min(1,p*6)});
  {const c=[0,0,0,0];u.nb.forEach(n=>{if(n.lv)c[Math.min(n.lv,4)-1]++});const ed=$('eqd');if(ed)ed.textContent=tq<dM/VS?'':`Daño: ${c[0]} fisuras · ${c[1]} grietas · ${c[2]} graves`+(c[3]?` · ${c[3]} colapsos`:'')+(u.mlv?` · el de 7 pisos: ${['','fisuras','grietas','daño grave, en pie'][u.mlv]}`:'')}
  const rp=VP*tq;u.rP.scale.setScalar(Math.max(.01,rp));u.rP.position.set(EP.x,.04,EP.z);u.rP.material.opacity=tq>0&&rp<dMax+8?u.rP.userData.op:0;
  u.rS.forEach((r,k)=>{const rs=VS*(tq-k*.7);r.scale.setScalar(Math.max(.01,rs));r.position.set(EP.x,.04,EP.z);r.material.opacity=rs>0&&rs<dMax+8?r.userData.op:0});
  const tP=dM/VP,tS=dM/VS,lb=$('eqt'),w=$('eqw');if(lb)lb.textContent=tq<0?'empieza en un momento':tq<tP?'se rompe la falla':tq<tS?'llegó la onda P':on?`onda S · t = ${(im*E.dt).toFixed(1)} s`:'terminó · el espectro quedó completo';
  if(w)w.textContent=far?'Lejos: la onda llega tarde y más débil. Las ondas cortas se apagan en el camino y quedan las largas, que mueven más a los edificios altos. El daño es menor: sobre todo fisuras.':'Cerca: la onda llega casi de inmediato y más fuerte. Sacude más a los edificios bajos: hay grietas, escombros y algunos colapsan.';
  drawHud(HUD,on?im:(im<0?-1:E.NT-1),T1,G0);
 },{world:{sky:['#7d9fc4','#d5dee6','#d5dee6'],fog:['#d5dee6',14,46]},cam:[6.5,4.6,9.6],look:[-1.2,.9,-3.2],narrow:{cam:[5,4.6,8],look:[-.2,.2,-1.6],fitW:6},spin:0,ry:-.25,scale:1,par:.5,shadowBox:11,shadowFar:40,sunPos:[6,10,6],sun:2.6,fov:36,exposure:1.0});
 $('eqR').addEventListener('click',e=>{e.stopPropagation();H.reset&&H.reset()});
 document.querySelectorAll('.eqe button').forEach(b=>b.addEventListener('click',e=>{e.stopPropagation();H.u.epi=b.dataset.e;document.querySelectorAll('.eqe button').forEach(x=>x.setAttribute('aria-pressed',x===b));H.reset()}));
});
