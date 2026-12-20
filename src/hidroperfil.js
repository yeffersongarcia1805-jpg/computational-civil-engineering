Object.assign(TH,{acc:'#5eead4',accHex:0x0ea5e9,sub:'#5eead4',grid1:0x21557a,grid2:0x0f3350,star:0xb9d6ea,ped:0x0a2a40,ink:'#f0f8ff',font:'Outfit'});
cap3d('Water springs out of the hillside, enters the intake and flows downhill by gravity through a PVC pipe to the reservoir, which sits on high ground outside the village. From there the supply line runs down to the network, which delivers to every house. Use the buttons to zoom in on each part.');
stats($('stats'),[['1.6 km','of pipeline in the example'],['5','diameters to compare'],['60 m','of elevation drop in the example'],['C = 150','PVC pipe']]);
summary($('sum'),[['A badly chosen pipe won\'t deliver the water','With a pipe that\'s too small the water doesn\'t make it, and with one that\'s too big it flows slowly and costs more than it should. You can\'t see that in an Excel table.'],['The calculation drawn over the terrain','From the flow and the diameter it works out the head loss and draws it over the profile, along with the pressure at every point.'],['I pick the pipe by looking at the result','I know right away whether the water arrives, where the pressure gets too high and whether the velocity is within range.']],['Ground profile with the hydraulic grade line','Pressure and velocity at every point','Warnings when water doesn\'t arrive or flows too slowly','Comparison of five diameters'],['JavaScript','SVG','Hazen-Williams']);
cards($('cards'),[
 ['chart','Ground profile','Draws the pipeline route with its ups and downs.'],
 ['bolt','Head loss','Uses Hazen-Williams to work out how much energy the water loses to friction.'],
 ['gauge','Pressure at every point','Shows the pressure as the distance between the hydraulic grade line and the pipe.'],
 ['target','Water velocity','Checks whether the velocity stays within the recommended range.'],
 ['check','Clear warnings','Warns you if the water doesn\'t arrive, flows too slowly or the pressure gets too high.'],
 ['split','Compares diameters','Puts the diameters side by side for the same flow.']]);
flow($('flow'),$('fdet'),[
 ['chart','The terrain is loaded','Each point along the route has a distance and an elevation, taken from the topographic survey. That gives the profile: where the pipe goes up and down between the intake and the reservoir.'],
 ['gauge','You pick the flow and the pipe','The flow comes from demand: population times the per-capita allowance, times the maximum-day factor. The diameter is what you\'re deciding, and the material sets the C coefficient (150 for PVC).'],
 ['bolt','The head loss is calculated','Hazen-Williams gives how much energy is lost to friction: hf = 10.67·L·Q^1.852 / (C^1.852·D^4.87). Doubling the flow almost quadruples the loss, and going up one pipe size cuts it a lot.'],
 ['layers','The hydraulic grade line is drawn','It starts at the intake elevation and drops steadily with the accumulated head loss. The bigger the loss, the steeper the line. With no flow, the line stays flat: that\'s the static line.'],
 ['target','The pressure is read','The pressure at each point is the hydraulic grade line minus the pipe elevation. If it comes out negative, water doesn\'t get past that point. If it\'s too high, the pipe can burst, so a pressure-break chamber is added.']],9000);

/* ---------- terreno inventado ---------- */
const TER=[[0,360],[150,352],[300,345],[420,349],[560,334],[700,326],[820,331],[960,318],[1100,312],[1250,306],[1400,303],[1600,300]];
const LT=1600,Z0=TER[0][1],CH=150,PMAX=50;
const zAt=x=>{for(let i=1;i<TER.length;i++)if(x<=TER[i][0]){const [a,za]=TER[i-1],[b,zb]=TER[i];return za+(zb-za)*(x-a)/(b-a)}return TER[TER.length-1][1]};
const NP=161,XS=Array.from({length:NP},(_,i)=>i*LT/(NP-1)),ZS=XS.map(zAt);
const SL=[0];for(let i=1;i<NP;i++)SL.push(SL[i-1]+Math.hypot(XS[i]-XS[i-1],ZS[i]-ZS[i-1]));let LREAL=SL[NP-1];
const reTer=()=>{XS.forEach((x,i)=>ZS[i]=zAt(x));for(let i=1;i<NP;i++)SL[i]=SL[i-1]+Math.hypot(XS[i]-XS[i-1],ZS[i]-ZS[i-1]);LREAL=SL[NP-1]};
const DIA=[[1,'1"'],[1.5,'1½"'],[2,'2"'],[3,'3"'],[4,'4"']];
let D=2,Q=2;
const hf=(q,d,L)=>10.67*L*Math.pow(q/1000,1.852)/(Math.pow(CH,1.852)*Math.pow(d*.0254,4.87));
const vel=(q,d)=>(q/1000)/(Math.PI*Math.pow(d*.0254,2)/4);
function calc(q,d){const H=hf(q,d,LREAL),hg=SL.map(s=>Z0-H*s/LREAL),p=hg.map((h,i)=>h-ZS[i]);let neg=p.findIndex(v=>v<0);return{H,hg,p,V:vel(q,d),pmin:Math.min(...p.slice(1)),pmax:Math.max(...p),pend:p[NP-1],neg}}
/* ---------- perfil ---------- */
const pf=$('pf'),X0=60,X1=740,Y0=290,Y1=24;let ymin=280,ymax=370;
const px=x=>X0+x/LT*(X1-X0),py=z=>Y0-(z-ymin)/(ymax-ymin)*(Y0-Y1);
const df=svgEl('defs',{},pf);
const tg=svgEl('linearGradient',{id:'tg',x1:0,y1:0,x2:0,y2:1},df);svgEl('stop',{offset:0,'stop-color':'#8fb996'},tg);svgEl('stop',{offset:1,'stop-color':'#d9c7a3'},tg);
const cp=svgEl('clipPath',{id:'cp'},df);svgEl('rect',{x:X0,y:Y1,width:X1-X0,height:Y0-Y1},cp);
const gridG=svgEl('g',{},pf);
const terr=svgEl('path',{fill:'url(#tg)',opacity:.85},pf);
const presA=svgEl('path',{fill:'#0284c7',opacity:.18,'clip-path':'url(#cp)'},pf);
const negA=svgEl('path',{fill:'#dc2626',opacity:.25,'clip-path':'url(#cp)'},pf);
const stat=svgEl('line',{x1:X0,x2:X1,stroke:'#4d6376','stroke-dasharray':'6 5','stroke-width':1.2},pf);
const statT=svgText(pf,X1,0,'static line',{'text-anchor':'end','font-size':11.5,fill:'#4d6376'});
const pipe=svgEl('path',{fill:'none',stroke:'#334155','stroke-width':4,'stroke-linecap':'round'},pf);
const hgl=svgEl('path',{fill:'none',stroke:'#0284c7','stroke-width':3,'clip-path':'url(#cp)'},pf);
const hglT=svgText(pf,0,0,'hydraulic grade line',{'font-size':11.5,'font-weight':700,fill:'#0284c7'});
const drops=Array.from({length:22},(_,k)=>({e:svgEl('circle',{r:3.2,fill:'#38bdf8',stroke:'#fff','stroke-width':1},pf),o:k/22}));
const cap=svgEl('g',{},pf),res=svgEl('g',{},pf);
svgEl('rect',{x:-14,y:-22,width:28,height:22,rx:3,fill:'#0b2235'},cap);svgText(cap,0,-28,'intake',{'text-anchor':'middle','font-size':11,fill:'#0b2235','font-weight':700});
svgEl('rect',{x:-20,y:-20,width:40,height:20,rx:4,fill:'#0b2235'},res);svgEl('rect',{x:-17,y:-12,width:34,height:9,fill:'#38bdf8'},res);svgText(res,0,-26,'reservoir',{'text-anchor':'middle','font-size':11,fill:'#0b2235','font-weight':700});
const cur=svgEl('line',{y1:Y1,y2:Y0,stroke:'#0b2235','stroke-dasharray':'3 4',opacity:0},pf);
const hit=svgEl('rect',{x:X0,y:Y1,width:X1-X0,height:Y0-Y1,fill:'transparent'},pf);
const nodes=TER.map((p,k)=>{if(k===0)return null;const c=svgEl('circle',{r:7,fill:'#fff',stroke:'#0b2235','stroke-width':2,style:'cursor:ns-resize;touch-action:none'},pf);c.addEventListener('pointerdown',e=>{e.stopPropagation();c.setPointerCapture(e.pointerId);c.dataset.on=1});
  c.addEventListener('pointermove',e=>{if(!c.dataset.on)return;const pt=pf.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;const q=pt.matrixTransform(pf.getScreenCTM().inverse());const z=ymin+(Y0-q.y)/(Y0-Y1)*(ymax-ymin);TER[k][1]=Math.max(250,Math.min(Z0-1,Math.round(z)));reTer();shownHg=null;update(true)});
  c.addEventListener('pointerup',()=>{delete c.dataset.on});return c});
const placeNodes=()=>nodes.forEach((c,k)=>{if(c){c.setAttribute('cx',px(TER[k][0]));c.setAttribute('cy',py(TER[k][1]))}});
let R=null,shownHg=null;
const pathXY=(arr)=>arr.map((z,i)=>`${i?'L':'M'}${px(XS[i]).toFixed(1)},${py(z).toFixed(1)}`).join('');
function drawGrid(){gridG.innerHTML='';for(let z=Math.ceil(ymin/20)*20;z<=ymax;z+=20){svgEl('line',{x1:X0,x2:X1,y1:py(z),y2:py(z),stroke:'#e3edf4'},gridG);svgText(gridG,X0-8,py(z)+4,z,{'text-anchor':'end','font-size':11,fill:'#4d6376','font-family':'Source Code Pro'})}
  [0,400,800,1200,1600].forEach(x=>svgText(gridG,px(x),Y0+18,x===0?'0 m':x+' m',{'text-anchor':'middle','font-size':11,fill:'#4d6376','font-family':'Source Code Pro'}));svgText(gridG,X0,14,'elevation (m)',{'font-size':11.5,fill:'#0b2235','font-weight':700})}
function drawStatic(hg){
  terr.setAttribute('d',pathXY(ZS)+`L${px(LT)},${Y0}L${px(0)},${Y0}Z`);pipe.setAttribute('d',pathXY(ZS));
  stat.setAttribute('y1',py(Z0));stat.setAttribute('y2',py(Z0));statT.setAttribute('y',py(Z0)-6);
  cap.setAttribute('transform',`translate(${px(0)+16},${py(ZS[0])})`);res.setAttribute('transform',`translate(${px(LT)-22},${py(ZS[NP-1])})`);
  hgl.setAttribute('d',pathXY(hg));
  let up='',dn='';hg.forEach((h,i)=>{up+=`${i?'L':'M'}${px(XS[i]).toFixed(1)},${py(Math.max(h,ZS[i])).toFixed(1)}`});for(let i=NP-1;i>=0;i--)up+=`L${px(XS[i]).toFixed(1)},${py(ZS[i]).toFixed(1)}`;presA.setAttribute('d',up+'Z');
  hg.forEach((h,i)=>{dn+=`${i?'L':'M'}${px(XS[i]).toFixed(1)},${py(Math.min(h,ZS[i])).toFixed(1)}`});for(let i=NP-1;i>=0;i--)dn+=`L${px(XS[i]).toFixed(1)},${py(ZS[i]).toFixed(1)}`;negA.setAttribute('d',dn+'Z');
  const k=Math.round(NP*.55);hglT.setAttribute('x',px(XS[k])+6);hglT.setAttribute('y',Math.max(Y1+12,Math.min(Y0-6,py(hg[k])-8)))}
const fm=(v,d=1)=>v.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});
function update(fast){R=calc(Q,D);$('qv').textContent=fm(Q);
  const lo=Math.min(...ZS,...R.hg);ymin=Math.max(lo,250)-10;ymin=Math.floor(Math.min(ymin,290)/10)*10;ymax=Z0+24;drawGrid();
  const from=shownHg||R.hg.map(()=>Z0),to=R.hg;tween(fast?0:shownHg?650:900,u=>{const h=from.map((a,i)=>lerp(a,to[i],u));drawStatic(h)}).then(()=>shownHg=to);
  const vc=R.V<.6||R.V>3?'#f59e0b':'#14b8a6';
  $('kpi').innerHTML=[[fm(R.H)+' m','total head loss','#0284c7'],[fm(R.V,2)+' m/s','velocity',vc],[fm(R.pmin)+' m','minimum pressure',R.pmin<0?'#dc2626':'#14b8a6'],[fm(R.pmax)+' m','maximum pressure',R.pmax>PMAX?'#f59e0b':'#14b8a6'],[fm(R.pend)+' m','pressure at the end',R.pend<0?'#dc2626':'#0284c7']].map(([b,s,c])=>`<div style="--c:${c}"><b>${b}</b><span>${s}</span></div>`).join('');
  let m,c;if(R.neg>=0){m=`The water doesn't arrive: the hydraulic grade line drops below the pipe around ${Math.round(XS[R.neg])} m. Try a bigger pipe or less flow.`;c='bad'}
  else if(R.V<.6){m='The water arrives, but slowly: below 0.6 m/s it can leave sediment in the pipe.';c='mid'}
  else if(R.V>3){m='The water arrives, but too fast: above 3 m/s it wears the pipe and causes water hammer.';c='mid'}
  else if(R.pmax>PMAX){m=`The line works, but somewhere the pressure goes above ${PMAX} m: that's usually where a pressure-break chamber goes.`;c='mid'}
  else{m='The line works: the water arrives with pressure and the velocity is in the recommended range.';c='ok'}
  $('msg').className='msg '+c;$('msg').textContent=m;
  [...$('dia').children].forEach(b=>b.setAttribute('aria-pressed',+b.dataset.d===D));drawCmp();placeNodes();updSteps()}
$('dia').innerHTML=DIA.map(([d,n])=>`<button data-d="${d}">${n}</button>`).join('');
[...$('dia').children].forEach(b=>b.addEventListener('click',()=>{D=+b.dataset.d;update()}));
$('Q').addEventListener('input',()=>{Q=+$('Q').value;update()});
const tipAt=e=>{const r=pf.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*760;const s=Math.max(0,Math.min(LT,(x-X0)/(X1-X0)*LT)),i=Math.round(s/LT*(NP-1));cur.setAttribute('x1',px(XS[i]));cur.setAttribute('x2',px(XS[i]));cur.setAttribute('opacity',.6);
  return `<b>${Math.round(XS[i])} m</b><br>pipe elevation: ${fm(ZS[i])} m<br>hydraulic grade line: ${fm(R.hg[i])} m<br>pressure: <b>${fm(R.p[i])} m</b>`};
tip(hit,e=>tipAt(e));hit.addEventListener('pointerleave',()=>cur.setAttribute('opacity',0));
let t0=null;
(function flowLoop(now){requestAnimationFrame(flowLoop);if(!R)return;if(t0===null)t0=now||0;const t=((now||0)-t0)/1000;const lim=R.neg>=0?R.neg:NP-1;
  drops.forEach(d=>{const v=RM?d.o:(t*R.V*.09+d.o)%1;const i=Math.min(lim,Math.floor(v*(NP-1)));const stop=R.neg>=0&&v*(NP-1)>=lim;
    d.e.setAttribute('cx',px(XS[i]));d.e.setAttribute('cy',py(ZS[i])-1);d.e.setAttribute('opacity',stop?0:1)})})();
/* ---------- comparación ---------- */
const vb=$('vb');const VX0=60,VX1=390,VY0=180,VY1=16,VM=6;const vy=v=>VY0-Math.min(v,VM)/VM*(VY0-VY1);
svgEl('rect',{x:VX0,y:vy(3),width:VX1-VX0,height:vy(.6)-vy(3),fill:'#14b8a6',opacity:.12},vb);
[0,1,2,3,4,5,6].forEach(v=>{svgEl('line',{x1:VX0,x2:VX1,y1:vy(v),y2:vy(v),stroke:'#e3edf4'},vb);svgText(vb,VX0-8,vy(v)+4,v,{'text-anchor':'end','font-size':11,fill:'#4d6376','font-family':'Source Code Pro'})});
svgText(vb,VX0,13,'m/s',{'font-size':11.5,fill:'#0b2235','font-weight':700});
const VB=DIA.map(([d,n],k)=>{const x=VX0+20+k*64;const r=svgEl('rect',{x,y:VY0,width:40,height:0,rx:6,fill:'#0284c7',style:'cursor:pointer'},vb);const t=svgText(vb,x+20,VY0-4,'',{'text-anchor':'middle','font-size':11.5,'font-weight':700,fill:'#0b2235','font-family':'Source Code Pro'});
  svgText(vb,x+20,VY0+18,n,{'text-anchor':'middle','font-size':12,fill:'#4d6376'});r.addEventListener('click',()=>{D=d;update()});return{r,t,v:0}});
function drawCmp(){const rows=DIA.map(([d,n])=>{const c=calc(Q,d);const ok=c.neg<0,vok=c.V>=.6&&c.V<=3,pok=c.pmax<=PMAX;return{d,n,c,ok,vok,pok}});
  VB.forEach((b,k)=>{const v=rows[k].c.V,a=b.v;b.r.setAttribute('fill',rows[k].d===D?'#0284c7':'#93c5e8');tween(600,u=>{b.v=lerp(a,v,u);b.r.setAttribute('y',vy(b.v));b.r.setAttribute('height',VY0-vy(b.v));b.t.setAttribute('y',vy(b.v)-5)});b.t.textContent=fm(v,2)});
  $('ct').innerHTML=`<tr><th>Pipe</th><th>Head loss</th><th>Arrives?</th><th>Verdict</th></tr>`+rows.map(r=>{const vd=!r.ok?['Doesn\'t arrive','n']:!r.vok?['Velocity out of range','m']:!r.pok?['Needs a pressure-break chamber','m']:['Works','y'];
    return `<tr data-d="${r.d}" class="${r.d===D?'on':''}"><td><b>${r.n}</b></td><td>${fm(r.c.H)} m</td><td class="${r.ok?'y':'n'}">${r.ok?'Yes':'No'}</td><td class="${vd[1]}">${vd[0]}</td></tr>`}).join('');
  $('ct').querySelectorAll('tr[data-d]').forEach(tr=>tr.addEventListener('click',()=>{D=+tr.dataset.d;update()}))}
/* caudal de diseño: Qp = población · dotación / 86400 ; Qmd = 1.3 · Qp */
const DOT={sierra:80,costa:90,selva:100};let reg='sierra';
$('qd').innerHTML=`<label class="sl">Future population <b id="qpv">1,200 people</b><input type="range" id="qpop" min="100" max="5000" step="50" value="1200" aria-label="Future population"></label>
<div class="seg" id="qreg" style="--n:3">${Object.entries(DOT).map(([k,v])=>`<button data-r="${k}" aria-pressed="${k===reg}">${({sierra:'Highlands',costa:'Coast',selva:'Rainforest'})[k]}<small>${v} L/person/day</small></button>`).join('')}</div>
<div class="tedr"><div><b id="qqp">0.00</b><span>Qp, L/s</span></div><div><b>1.3</b><span>K1, maximum-day factor</span></div><div><b id="qqm">0.00</b><span>Qmd, L/s</span></div></div>
<p class="note">The conveyance line is designed for the maximum daily flow Qmd. Reference per-capita allowances for rural areas with flush toilets.</p><button class="btn pri sm" id="qGo">Use this flow in the simulator</button>`;
const qDes=()=>{const P=+$('qpop').value,qp=P*DOT[reg]/86400,qm=1.3*qp;$('qpv').textContent=P.toLocaleString('en-US')+' people';$('qqp').textContent=fm(qp,2);$('qqm').textContent=fm(qm,2);return qm};
$('qpop').addEventListener('input',qDes);$('qreg').querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{reg=b.dataset.r;$('qreg').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));qDes()}));
$('qGo').addEventListener('click',()=>{const q=Math.max(.5,Math.min(6,qDes()));Q=Math.round(q*10)/10;$('Q').value=Q;update();pf.scrollIntoView({behavior:'smooth',block:'center'})});qDes();
function updSteps(){if(!R)return;const d=D*.0254,A=Math.PI*d*d/4,zf=ZS[NP-1],dn=DIA.find(x=>x[0]===D)[1];
  steps($('pap'),[['1','Flow','picked in the simulator',`Q = ${fm(Q)} L/s`],['2','Pipe',`PVC ${dn} · D = ${fm(d*1000,1)} mm · C = ${CH}`,`A = ${(A*1e4).toFixed(2)} cm²`],['3','Length','measured along the ground',`L = ${fm(LREAL,0)} m`],
   ['4','Head loss',`hf = 10.67·L·Q^1.852 / (C^1.852·D^4.87)`,`hf = ${fm(R.H,1)} m`,'big'],['5','Velocity',`V = Q / A`,`V = ${fm(R.V,2)} m/s`,R.V<.6||R.V>3?'warn':'ok'],
   ['6','Elevation drop',`intake elevation ${fm(Z0,0)} − end elevation ${fm(zf,0)}`,`${fm(Z0-zf,1)} m`],['7','Pressure at the end',`elevation drop − head loss = ${fm(Z0-zf,1)} − ${fm(R.H,1)}`,`${fm(R.pend,1)} m`,R.pend<0?'warn':'big'],['8','Maximum pressure',`reference limit ${PMAX} m`,`${fm(R.pmax,1)} m`,R.pmax>PMAX?'warn':'ok']])}
/* la idea: la energía de cada punto = cota + presión + lo perdido */
idea($('idea'),[
 ['The energy comes from height','The water at the intake sits higher than the village. That height difference is all the energy it has to move. In a gravity line there\'s no pump pushing it: if the energy runs out before the end, the water doesn\'t arrive.'],
 ['At every point the energy is split up','At any point in the pipe, the water\'s energy is the sum of its height (the elevation), its <b>pressure</b> and what it has already lost along the way. That sum always equals the intake elevation: it\'s Bernoulli\'s conservation of energy (the velocity head is tiny here, so it\'s left out). Check the bars in the figure.'],
 ['The pipe charges a friction toll','The water rubs against the pipe walls and loses energy every meter. That <b>head loss</b> grows a lot with flow and drops a lot with diameter. The Hazen-Williams formula calculates it from the flow, the diameter, the length and the material.'],
 ['Pressure is what\'s left over','If you plot the available energy along the route you get the <b>hydraulic grade line</b>, which drops with the head loss. The pressure is the distance between that line and the pipe. Where the line dips below the pipe, the water doesn\'t get through.'],
 ['Choosing the pipe is about balance','A small pipe loses a lot of energy and the water doesn\'t arrive. A very big one costs more and the water moves so slowly it leaves sediment. You look for the diameter that arrives with pressure and a velocity between 0.6 and 3 m/s, without going over the pressure the pipe can handle.']],
 [['See whether the water arrives','Know instantly whether the hydraulic grade line stays above the pipe along the whole route.'],['Pick the diameter with good reasons','Compare head loss, velocity and pressure for each diameter at the same flow.'],['Start from real demand','Get the flow from the population and the per-capita allowance, the way it\'s done in a design report.'],['Catch problems early','See where the pressure is too high and a pressure-break chamber is needed.']],'The energy at five points along the pipe');
{const F=$('ideaF');F.innerHTML=`<canvas id="ecv" width="1040" height="600" style="width:100%;height:auto;display:block;border-radius:12px" role="img" aria-label="Animation: water flows down the pipe from the intake to the reservoir; the piezometers show the pressure and a drop keeps track of its energy"></canvas><label class="sl" style="margin-top:10px">Flow <b id="eqv">2.0 L/s</b><input type="range" id="eQ" min="0" max="5" step="0.1" value="2" aria-label="Flow in the figure"></label><p class="note" id="eN"></p>`;
 const cv=$('ecv'),x=cv.getContext('2d'),Wc=1040,Hc=600,dd=2,PL=60,PR=760,BY=520,TOP=70,PTS=[250,550,850,1150,1450];
 const zmin=()=>Math.min(...TER.map(t=>t[1]))-12,sxp=d=>PL+d/LT*(PR-PL),syp=z=>BY-(z-zmin())/(Z0+8-zmin())*(BY-TOP);
 const st={q:2,H:0,V:0,neg:-1,drops:Array.from({length:46},(_,k)=>k/46),g:0,t0:null};
 const set=()=>{st.q=+$('eQ').value;st.H=hf(Math.max(st.q,1e-6),dd,LREAL);st.V=vel(st.q,dd);$('eqv').textContent=fm(st.q)+' L/s';
   let neg=-1;for(let d=0;d<=LT;d+=10){if(Z0-st.H*d/LT-zAt(d)<0){neg=d;break}}st.neg=neg;
   $('eN').textContent=st.q===0?'With no flow there\'s no loss: the hydraulic grade line stays flat and all the energy is pressure.':neg>=0?`With ${fm(st.q)} L/s the 2" pipe loses ${fm(st.H,1)} m: the hydraulic grade line drops below the pipe around 0+${String(neg).padStart(3,'0')} and the water doesn't arrive. You need less flow or a bigger pipe.`:`With ${fm(st.q)} L/s the 2" pipe loses ${fm(st.H,1)} m over the whole route. The drop moves at ${fm(st.V,2)} m/s, and at every point elevation + pressure + loss add up to ${Z0} m.`};
 const frame=(now)=>{requestAnimationFrame(frame);if(!cv.isConnected)return;const r=cv.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;if(st.t0===null)st.t0=now||0;const dt=Math.min(.05,((now||0)-(st.lt||now||0))/1000);st.lt=now||0;
   const zm=zmin();/* cielo y cerros */const sk=x.createLinearGradient(0,0,0,Hc);sk.addColorStop(0,'#9cc6e6');sk.addColorStop(.7,'#e6eef2');x.fillStyle=sk;x.fillRect(0,0,Wc,Hc);
   x.fillStyle='#b9c8cf';x.beginPath();x.moveTo(0,Hc);for(let i=0;i<=40;i++){const X=i/40*Wc;x.lineTo(X,190-60*Math.sin(i*.55)-40*Math.sin(i*1.7+1))}x.lineTo(Wc,Hc);x.fill();
   x.fillStyle='#a9b98f';x.beginPath();x.moveTo(0,Hc);for(let i=0;i<=40;i++){const X=i/40*Wc;x.lineTo(X,260-35*Math.sin(i*.8+2)-20*Math.sin(i*2.3))}x.lineTo(Wc,Hc);x.fill();
   /* terreno del perfil */const gr=x.createLinearGradient(0,TOP,0,Hc);gr.addColorStop(0,'#7c9a52');gr.addColorStop(.25,'#8a7a58');gr.addColorStop(1,'#5f5040');x.fillStyle=gr;x.beginPath();x.moveTo(0,Hc);x.lineTo(0,syp(zAt(0))-6);for(let d=0;d<=LT;d+=20)x.lineTo(sxp(d),syp(zAt(d)));x.lineTo(Wc,syp(zAt(LT)));x.lineTo(Wc,Hc);x.fill();
   x.strokeStyle='#5d7a3a';x.lineWidth=5;x.beginPath();for(let d=0;d<=LT;d+=20){const X=sxp(d),Y=syp(zAt(d))-1;d?x.lineTo(X,Y):x.moveTo(X,Y)}x.stroke();
   /* nivel estático y línea de energía */x.setLineDash([10,8]);x.strokeStyle='#4d6376';x.lineWidth=2;x.beginPath();x.moveTo(PL-20,syp(Z0));x.lineTo(PR+20,syp(Z0));x.stroke();x.setLineDash([]);
   x.fillStyle='#334a5c';x.font='600 20px Outfit, sans-serif';x.fillText('intake level: '+Z0+' m',PL,syp(Z0)-12);
   st.g=Math.min(1,st.g+dt*.8);const eg=d=>Z0-st.H*d/LT;x.strokeStyle='#0284c7';x.lineWidth=4;x.beginPath();x.moveTo(sxp(0),syp(eg(0)));const de=LT*st.g;x.lineTo(sxp(de),syp(eg(de)));x.stroke();
   if(st.g>.98){x.fillStyle='#0369a1';x.font='700 20px Outfit, sans-serif';x.fillText('hydraulic grade line',sxp(LT*.62),syp(eg(LT*.62))-14)}
   /* tubo con el agua corriendo */const PY=d=>syp(zAt(d))-9;x.lineCap='round';x.strokeStyle='#ecebe4';x.lineWidth=16;x.beginPath();for(let d=0;d<=LT;d+=20){d?x.lineTo(sxp(d),PY(d)):x.moveTo(sxp(d),PY(d))}x.stroke();
   const lim=st.neg>=0?st.neg:LT;x.strokeStyle='#2f8fd0';x.lineWidth=9;x.beginPath();for(let d=0;d<=lim;d+=20){d?x.lineTo(sxp(d),PY(d)):x.moveTo(sxp(d),PY(d))}x.stroke();x.lineCap='butt';
   const spd=RM?0:(st.q?Math.max(.03,st.V*.05):0);st.drops=st.drops.map(v=>{let n=v+spd*dt;if(n*LT>lim)n=0;return n});x.fillStyle='#e0f2fe';st.drops.forEach(v=>{const d=v*LT;x.beginPath();x.arc(sxp(d),PY(d),2.6,0,7);x.fill()});
   /* captación y reservorio */const cx0=sxp(0),cy0=syp(zAt(0));x.fillStyle='#b8b4aa';x.fillRect(cx0-46,cy0-46,52,40);x.fillStyle='#38bdf8';x.fillRect(cx0-40,cy0-36,40,24);x.fillStyle='#334a5c';x.font='700 18px Outfit, sans-serif';x.fillText('intake',cx0-50,cy0-56);
   const rx=sxp(LT),ry=syp(zAt(LT));x.fillStyle='#b8b4aa';x.fillRect(rx-10,ry-58,92,52);x.fillStyle='#38bdf8';const fill=st.neg>=0?.15:.35+.5*((now/4000)%1);x.fillRect(rx-4,ry-12-40*fill,80,40*fill);x.fillStyle='#334a5c';x.fillText('reservoir',rx-8,ry-66);
   /* piezómetros */PTS.forEach(d=>{const X=sxp(d),yb=PY(d),pr=eg(d)-zAt(d),yt=syp(zAt(d)+Math.max(0,pr))-9;x.fillStyle='rgba(255,255,255,.55)';x.fillRect(X-6,syp(Z0+2),12,yb-syp(Z0+2));x.strokeStyle='#94a3b8';x.lineWidth=1.5;x.strokeRect(X-6,syp(Z0+2),12,yb-syp(Z0+2));
     const ok=pr>=0&&d<lim;x.fillStyle=ok?'#38bdf8':'#fca5a5';x.fillRect(X-5,ok?yt:yb-4,10,ok?yb-yt:4);x.fillStyle=ok?'#0b2235':'#dc2626';x.font='700 19px Source Code Pro, monospace';x.textAlign='center';x.fillText(ok?fm(pr,0)+' m':'doesn\'t arrive',X,syp(Z0+2)-10);x.textAlign='left'});
   /* la gota y su cuenta de energía */const gv=((now/1000)*.07)%1,gd=Math.min(lim,gv*LT),gx=sxp(gd),gy=PY(gd);x.fillStyle='#0ea5e9';x.beginPath();x.arc(gx,gy,10,0,7);x.fill();x.strokeStyle='#fff';x.lineWidth=3;x.stroke();
   const z=zAt(gd),lost=st.H*gd/LT,pr=Math.max(0,Z0-z-lost),BX=835,BW=70,bt=syp(Z0);x.fillStyle='rgba(255,255,255,.82)';rr(x,812,TOP-44,214,BY-TOP+70,14);x.fill();
   x.fillStyle='#0b2235';x.font='700 20px Outfit, sans-serif';x.fillText('The drop at 0+'+String(Math.round(gd/10)*10).padStart(3,'0'),826,TOP-16);
   const yz=syp(z),yp=syp(z+pr);x.fillStyle='#c9b48c';x.fillRect(BX,yz,BW,BY-yz);x.fillStyle='#38bdf8';x.fillRect(BX,yp,BW,yz-yp);x.fillStyle='#f59e0b';x.fillRect(BX,bt,BW,yp-bt);
   x.font='600 17px Outfit, sans-serif';[['loss',lost,'#b45309',(bt+yp)/2],['pressure',pr,'#0369a1',(yp+yz)/2],['elevation',z,'#6b5a3a',(yz+BY)/2]].forEach(([n,v,c,y])=>{x.fillStyle=c;x.fillText(n,BX+BW+10,y);x.font='700 17px Source Code Pro, monospace';x.fillText(fm(v,1)+' m',BX+BW+10,y+20);x.font='600 17px Outfit, sans-serif'});
   x.strokeStyle='#0b2235';x.setLineDash([4,4]);x.beginPath();x.moveTo(gx,gy);x.lineTo(BX,yp);x.stroke();x.setLineDash([]);
   x.fillStyle='#4d6376';x.font='500 16px Outfit, sans-serif';x.fillText('total '+Z0+' m',826,BY+20)};
 $('eQ').addEventListener('input',()=>{set();st.g=0});set();requestAnimationFrame(frame)}
update();
onView(pf,()=>{shownHg=null;update()});

/* ---------- 3D: el valle completo, de la quebrada al pueblo ---------- */
function grainT(base,spread,n){return canvasTex(256,256,(x)=>{x.fillStyle=base;x.fillRect(0,0,256,256);for(let i=0;i<n;i++){const a=Math.random()<.5?0:255;x.fillStyle=`rgba(${a},${a},${a},${Math.random()*spread})`;x.fillRect(Math.random()*256,Math.random()*256,1.6,1.6)}})}
const NZ=(()=>{const h=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)};const sm=t=>t*t*(3-2*t);
  const vn=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),fx=sm(x-i),fy=sm(y-j);const a=h(i,j),b=h(i+1,j),c=h(i,j+1),d=h(i+1,j+1);return a+(b-a)*fx+(c-a)*fy+(a-b-c+d)*fx*fy};
  return(x,y,o=5)=>{let v=0,a=.5,f=1;for(let k=0;k<o;k++){v+=a*vn(x*f,y*f);a*=.5;f*=2.03}return v}})();
start3D(()=>heroScene($('heroStage'),(o,u)=>{
  const VXV=8.7,XA=-3.6,XB=3.6,hx=x=>XA+x/LT*(XB-XA),hy=z=>(z-296)/64*1.4,HG=x=>360-32*x/1600,sx=X=>(X-XA)/(XB-XA)*LT;
  const yLine=X=>X<XA?hy(360)+Math.min(3.2,(XA-X)*.5):X>XB?hy(300)-.04-(X-XB)*.1:hy(zAt(sx(X)));
  const hgt=(X,Z)=>{const zb=Math.max(0,-Z-.25),zf=Math.max(0,Z-.25);const base=yLine(X);
    const RG=(a,b)=>{const r=1-Math.abs(2*NZ(a,b,5)-1);return r*r};const hill=1.9*Math.tanh(zb/3.2)+NZ(X*.35+9,Z*.35+3,5)*.8*Math.min(1,(zb+zf*.4)/2)+RG(X*.21+2,Z*.21+5)*1.3*Math.min(1,zb/3.5)+NZ(X*1.6,Z*1.6,3)*.12*Math.min(1,(zb+zf)/1.5)-zf*.08;
    const left=X<XA?Math.min(3.5,(XA-X)*.5)*Math.min(1,1-Math.min(1,zf/3)):0;
    const R=Math.hypot(X*.7,Z+6);const mt=R>15?Math.min(1,(R-15)/11)*(3.4+4.2*NZ(X*.06+4,Z*.06+1,5)+4.2*RG(X*.085+1,Z*.085+7))*Math.min(1,Math.max(0,(-Z-7)/9)+.15):0;
    const vd=Math.max(Math.abs(X-VXV)/2.3,Math.abs(Z-.1)/2.0);const vil=vd<1?.12:vd<1.4?.12+(vd-1)/.4*.88:1;return Math.max(base-1.2,base+(hill+mt)*vil+left*.0)-.03};
  const S=110,SEG=300,g=new THREE.PlaneGeometry(S,S,SEG,SEG);g.rotateX(-Math.PI/2);const pa=g.attributes.position,col=[];
  const cG=C(0x56743a),cD=C(0x8a8556),cR=C(0x776d60),cS=C(0xcfc8bb),tmp=new THREE.Color();
  for(let k=0;k<pa.count;k++){const X=pa.getX(k),Z=pa.getZ(k);const Y=hgt(X,Z);pa.setY(k,Y);
    const n=NZ(X*.9,Z*.9,4);tmp.copy(cG).lerp(cD,Math.min(1,Math.max(0,(n-.38)*2.6+Y*.06)));if(Y>2.6)tmp.lerp(cR,Math.min(1,(Y-2.6)*.5));if(Y>6)tmp.lerp(cS,Math.min(1,(Y-6)*.3));col.push(tmp.r,tmp.g,tmp.b)}
  g.computeVertexNormals();{const nr=g.attributes.normal;for(let k=0;k<pa.count;k++){const ny=nr.getY(k),Y=pa.getY(k);const st=Math.min(1,Math.max(0,(.86-ny)*3.2));if(st>0){tmp.setRGB(col[k*3],col[k*3+1],col[k*3+2]).lerp(cR,st*.85);if(Y>5.5)tmp.lerp(cS,Math.min(1,(Y-5.5)*.25)*(1-st*.5));col[k*3]=tmp.r;col[k*3+1]=tmp.g;col[k*3+2]=tmp.b}}}
  g.setAttribute('color',new THREE.Float32BufferAttribute(col,3));
  const land=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1,metalness:0}));land.receiveShadow=true;o.add(land);
  /* agua que corre: textura que se desplaza a lo largo de cada tubo */
  u.flow=[];const flowMat=(base,op,rep)=>{const tx=canvasTex(256,64,(x,w,h)=>{x.fillStyle=base;x.fillRect(0,0,w,h);for(let k=0;k<70;k++){const X=Math.random()*w,Y=Math.random()*h,L=20+Math.random()*60;const g=x.createLinearGradient(X,0,X+L,0);g.addColorStop(0,'rgba(230,248,255,0)');g.addColorStop(.6,`rgba(230,248,255,${.18+Math.random()*.25})`);g.addColorStop(1,'rgba(230,248,255,0)');x.fillStyle=g;x.fillRect(X,Y,L,1+Math.random()*1.5);x.fillRect(X-w,Y,L,1.5)}});
    tx.wrapS=tx.wrapT=THREE.RepeatWrapping;tx.repeat.set(rep,1);u.flow.push(tx);return new THREE.MeshStandardMaterial({map:tx,roughness:.15,metalness:0,transparent:op<1,opacity:op,emissive:C(0x0b3a5a),emissiveIntensity:.25})};
  const water=PHYS(0x3a8fc0,{roughness:.06,transparent:true,opacity:.88,clearcoat:1});
  const conc=new THREE.MeshStandardMaterial({map:grainT('#b5b2aa',.25,4000),roughness:.9}),metal=STD(0x5b6168,{metalness:.8,roughness:.35});
  const P=XS.filter((x,i)=>i%4===0).map(x=>V(hx(x),hy(zAt(x))+.05,0));u.curve=new THREE.CatmullRomCurve3(P);const c0=P[0],r0=P[P.length-1];
  /* quebrada: baja del cerro, pasa por el barraje y sigue valle abajo */
  const BX=c0.x-.42;const qp=[];for(let k=0;k<=30;k++){const X=XA-6+k/30*(BX-(XA-6)),Z=-.32+Math.sin(k*.5)*.22*(1-k/30);qp.push(V(X,hgt(X,Z)+.03,Z))}
  const q2=[V(BX+.02,hgt(BX,-.32)+.03,-.32),V(BX+.35,hgt(BX+.35,-.05)-.02,.35),V(BX+.6,0,1.4),V(BX+.4,0,2.8),V(BX+.9,0,4.6)].map(p=>{if(p.y===0)p.y=hgt(p.x,p.z)+.03;return p});
  const qc=new THREE.CatmullRomCurve3(qp),qc2=new THREE.CatmullRomCurve3(q2);
  const ribbon=(cv,w,n,free)=>{const pos=[],uv=[],idx=[];const up=V(0,1,0);for(let i=0;i<=n;i++){const p=cv.getPointAt(i/n),tg=cv.getTangentAt(i/n),sd=new THREE.Vector3().crossVectors(tg,up).normalize().multiplyScalar(w/2);
    [p.clone().add(sd),p.clone().sub(sd)].forEach((q,j)=>{if(!free)q.y=Math.max(q.y,hgt(q.x,q.z)+.012);pos.push(q.x,q.y,q.z);uv.push(i/n,j)});if(i<n){const a=i*2;idx.push(a,a+1,a+2,a+1,a+3,a+2)}}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g};
  const bed=new THREE.MeshStandardMaterial({map:grainT('#857865',.35,9000),roughness:1});u.riv=[];
  const rivM=(rep)=>{const m=new THREE.ShaderMaterial({transparent:true,fog:true,side:THREE.DoubleSide,depthWrite:false,uniforms:THREE.UniformsUtils.merge([THREE.UniformsLib.fog,{uT:{value:0},uR:{value:rep}}]),
    vertexShader:`varying vec2 vU;varying vec3 vW;\n#include <fog_pars_vertex>\nvoid main(){vU=uv;vec4 mvPosition=modelViewMatrix*vec4(position,1.);vW=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*mvPosition;\n#include <fog_vertex>\n}`,
    fragmentShader:`uniform float uT,uR;varying vec2 vU;varying vec3 vW;\n#include <fog_pars_fragment>\nfloat h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    void main(){float ac=abs(vU.y-.5)*2.;vec2 p=vec2(vU.x*uR*7.,vU.y*3.);float r=n(p*vec2(1.,1.)-vec2(uT*1.6,0.))*.6+n(p*vec2(2.3,2.)-vec2(uT*2.7,uT*.3))*.3+n(p*vec2(5.,4.)-vec2(uT*4.,0.))*.15;
      vec3 deep=vec3(.13,.32,.36),shal=vec3(.38,.52,.47),edge=vec3(.46,.43,.34);vec3 c=mix(deep,shal,smoothstep(.15,.75,ac));c=mix(c,edge,smoothstep(.78,1.,ac));
      c+=vec3(.55,.62,.62)*smoothstep(.62,.82,r)*(1.-ac*.6)*.55;float foam=smoothstep(.72,.98,ac+r*.25)*.75+smoothstep(.8,.92,r)*.35;c=mix(c,vec3(.92,.95,.95),clamp(foam,0.,1.)*.7);
      gl_FragColor=vec4(c,mix(.93,.55,smoothstep(.7,1.,ac)));\n#include <fog_fragment>\n}`});m.userData.noCast=true;u.riv.push(m);return m};
  const ribbonW=(cv,w,n,wf)=>{const pos=[],uv=[],idx=[];const up=V(0,1,0);for(let i=0;i<=n;i++){const p=cv.getPointAt(i/n),tg=cv.getTangentAt(i/n),sd=new THREE.Vector3().crossVectors(tg,up).normalize().multiplyScalar(w*wf(i/n)/2);
    [p.clone().add(sd),p.clone().sub(sd)].forEach((q,j)=>{q.y=Math.max(q.y,hgt(q.x,q.z)+.012);pos.push(q.x,q.y,q.z);uv.push(i/n,j)});if(i<n){const a=i*2;idx.push(a,a+1,a+2,a+1,a+3,a+2)}}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g};
  const wfun=v=>1+.38*Math.sin(v*23)+.2*Math.sin(v*61+1);
  [[qc,.26,180,14],[qc2,.24,100,8]].forEach(([cv,w,n,rp])=>{const bm=new THREE.Mesh(ribbonW(cv,w*1.9,n,wfun),bed);bm.position.y=-.004;bm.receiveShadow=true;bm.material.userData.noCast=true;o.add(bm);o.add(new THREE.Mesh(ribbonW(cv,w,n,wfun),rivM(rp)))});
  /* piedras en el cauce y en las orillas */
  {const rg=new THREE.DodecahedronGeometry(1,0),rms=[0x8d8478,0x766d63,0xa39a8c].map(c=>STD(c,{roughness:1}));let sd=11;const rr2=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
    [qc,qc2].forEach((cv,ci)=>{for(let k=0;k<(ci?26:48);k++){const v=rr2(),p=cv.getPointAt(v),tg=cv.getTangentAt(v),sdv=new THREE.Vector3().crossVectors(tg,V(0,1,0)).normalize();const off=(rr2()-.5)*.55;const q=p.clone().addScaledVector(sdv,off);
      const m=new THREE.Mesh(rg,rms[k%3]);const s=.025+rr2()*.05;m.scale.set(s*1.3,s*.7,s);m.position.set(q.x,hgt(q.x,q.z)+s*.25,q.z);m.rotation.set(rr2()*3,rr2()*3,rr2()*3);o.add(m)}})}
  /* captación de manantial de ladera: el agua aflora entre las rocas, las aletas la guían a la cámara húmeda y sale por la canastilla */
  const CZ=-.62,CX=c0.x-.22,CY=hgt(CX,CZ)-.02;const cap=new THREE.Group();cap.position.set(CX,CY,CZ);o.add(cap);u.cap=cap;
  const rockM=[0x8a7f72,0x766c61,0x9b9184].map(c=>STD(c,{roughness:1}));for(let k=0;k<9;k++){const r=new THREE.Mesh(new THREE.DodecahedronGeometry(.09+((k*37)%7)/60,0),rockM[k%3]);r.position.set(-.3+((k*53)%9)/14,.04+((k*29)%5)/40,-.42-((k*17)%5)/30);r.rotation.set(k,k*2,k*.5);cap.add(r)}
  const sprC=new THREE.CatmullRomCurve3([[-.08,-.5],[-.05,-.4],[-.02,-.3],[0,-.18]].map(([x,z])=>{const X=CX+x,Z=CZ+z;return V(X,Math.min(hgt(X,Z),CY+.16)+.015,Z)}));const sm=flowMat('#5aa7cf',.9,2);sm.side=THREE.DoubleSide;o.add(new THREE.Mesh(ribbon(sprC,.1,16,true),sm));
  [[-1,.5],[1,-.5]].forEach(([s,r])=>{const a=new THREE.Mesh(new THREE.BoxGeometry(.03,.14,.3),conc);a.position.set(s*.2,.07,-.28);a.rotation.y=r;cap.add(a)});
  const CW=.34;[[CW,.2,.03,0,.1,-.15],[CW,.2,.03,0,.1,.15],[.03,.2,.3,-CW/2,.1,0],[.03,.2,.3,CW/2,.1,0],[CW,.03,.3,0,.015,0]].forEach(([a,b,c,x,y,z])=>{const m=new THREE.Mesh(new THREE.BoxGeometry(a,b,c),conc);m.position.set(x,y,z);cap.add(m)});
  for(let k=0;k<4;k++){const hole=new THREE.Mesh(new THREE.CircleGeometry(.012,12),STD(0x1d2226));hole.position.set(-.1+k*.065,.07,-.166);hole.rotation.y=Math.PI;cap.add(hole)}
  const hw=new THREE.Mesh(new THREE.BoxGeometry(CW-.06,.02,.24),water);hw.position.set(0,.13,0);cap.add(hw);u.capw=hw;
  const half=new THREE.Mesh(new THREE.BoxGeometry(CW/2,.025,.3),conc);half.position.set(CW/4,.21,0);cap.add(half);const hat=new THREE.Mesh(new THREE.BoxGeometry(.12,.012,.12),metal);hat.position.set(CW/4,.228,0);cap.add(hat);
  const seca=new THREE.Group();seca.position.set(0,0,.27);cap.add(seca);[[.2,.16,.02,0,.08,.09],[.02,.16,.18,-.1,.08,0],[.02,.16,.18,.1,.08,0],[.2,.02,.2,0,.01,0]].forEach(([a,b,c,x,y,z])=>{const m=new THREE.Mesh(new THREE.BoxGeometry(a,b,c),conc);m.position.set(x,y,z);seca.add(m)});
  const vl=new THREE.Mesh(new THREE.TorusGeometry(.03,.007,8,20),STD(0xc0392b,{roughness:.4}));vl.position.set(0,.11,0);vl.rotation.x=Math.PI/2;seca.add(vl);const vs=new THREE.Mesh(new THREE.CylinderGeometry(.005,.005,.06,8),metal);vs.position.set(0,.08,0);seca.add(vs);
  const cn=new THREE.Mesh(new THREE.CylinderGeometry(.018,.018,.06,10),STD(0xd8d4c8,{wireframe:true}));cn.rotation.x=Math.PI/2;cn.position.set(0,.06,.12);cap.add(cn);
  const fp=[];for(let k=0;k<10;k++){const a=k/10*Math.PI*2;fp.push(V(Math.cos(a)*.55,0,Math.sin(a)*.45-.05))}fp.forEach((p,k)=>{const post=new THREE.Mesh(new THREE.CylinderGeometry(.008,.008,.2,6),STD(0x6b5a45,{roughness:.9}));post.position.set(p.x,.1,p.z);cap.add(post)});
  for(let r=0;r<2;r++){const w=new THREE.Line(new THREE.BufferGeometry().setFromPoints(fp.concat([fp[0]]).map(p=>V(p.x,.08+r*.08,p.z))),new THREE.LineBasicMaterial({color:C(0x9aa0a6)}));cap.add(w)}
  const rebC=new THREE.CatmullRomCurve3([V(CW/2,.04,0),V(CW/2+.12,.0,.05),V(CW/2+.2,-.06,.25)].map(p=>p.add(cap.position)));o.add(new THREE.Mesh(new THREE.TubeGeometry(rebC,12,.013,8,false),STD(0xe3e0d6,{roughness:.4})));
  u.reb=new THREE.Mesh(new THREE.CylinderGeometry(.008,.014,.06,8),flowMat('#6fb8e2',.85,1));u.reb.position.copy(rebC.getPointAt(1)).add(V(0,-.03,0));o.add(u.reb);
  /* línea de conducción: tubo de PVC con el agua corriendo adentro */
  o.add(new THREE.Mesh(new THREE.TubeGeometry(u.curve,260,.045,16,false),PHYS(0xe9e5d8,{roughness:.3,transparent:true,opacity:.42,clearcoat:.5})));
  o.add(new THREE.Mesh(new THREE.TubeGeometry(u.curve,260,.032,10,false),flowMat('#2f8fd0',1,60)));
  const lkC=new THREE.CatmullRomCurve3([V(CX,CY+.06,CZ+.28),V(CX+.08,CY+.03,CZ+.45),V(c0.x-.03,c0.y,-.05),c0]);o.add(new THREE.Mesh(new THREE.TubeGeometry(lkC,30,.036,12,false),PHYS(0xe9e5d8,{roughness:.3,transparent:true,opacity:.4})));o.add(new THREE.Mesh(new THREE.TubeGeometry(lkC,30,.026,10,false),flowMat('#2f8fd0',1,4)));
  for(let x=80;x<LT;x+=120){const sp=new THREE.Mesh(new THREE.BoxGeometry(.06,.06,.1),conc);sp.position.set(hx(x),hy(zAt(x))+.01,0);o.add(sp)}
  /* reservorio apoyado: corte para ver el agua, tapa sanitaria, ventilación, escalera y caseta de válvulas */
  const res=new THREE.Group();res.position.set(r0.x+.3,r0.y-.06,0);o.add(res);const ts=.75,tl=Math.PI*2-1.5;
  const wo=new THREE.Mesh(new THREE.CylinderGeometry(.34,.34,.32,56,1,true,ts,tl),conc);wo.position.y=.16;res.add(wo);
  const wi=new THREE.Mesh(new THREE.CylinderGeometry(.31,.31,.32,56,1,true,ts,tl),(()=>{const m=conc.clone();m.side=THREE.BackSide;return m})());wi.position.y=.16;res.add(wi);
  [ts,ts+tl].forEach(th=>{const e=new THREE.Mesh(new THREE.BoxGeometry(.03,.32,.03),conc);e.position.set(.325*Math.sin(th),.16,.325*Math.cos(th));e.rotation.y=th;res.add(e)});
  res.add(new THREE.Mesh(new THREE.CylinderGeometry(.36,.36,.03,56),conc));
  const roof=new THREE.Mesh(new THREE.CylinderGeometry(.35,.35,.03,56,1,false,ts,tl),conc);roof.position.y=.335;res.add(roof);
  const tapa=new THREE.Mesh(new THREE.BoxGeometry(.12,.02,.12),metal);tapa.position.set(-.12,.36,-.08);res.add(tapa);
  const vc=new THREE.CatmullRomCurve3([V(.1,.34,-.15),V(.1,.45,-.15),V(.14,.47,-.15),V(.17,.43,-.15)]);res.add(new THREE.Mesh(new THREE.TubeGeometry(vc,12,.012,8,false),STD(0xe6e9ec,{roughness:.4})));
  [-.04,.04].forEach(dz=>{const r=new THREE.Mesh(new THREE.BoxGeometry(.01,.36,.01),metal);r.position.set(-.35,.18,dz-.12);res.add(r)});for(let k=0;k<6;k++){const g=new THREE.Mesh(new THREE.BoxGeometry(.01,.008,.08),metal);g.position.set(-.35,.04+k*.06,-.12);res.add(g)}
  u.rw=new THREE.Mesh(new THREE.CircleGeometry(.31,56),water);u.rw.rotation.x=-Math.PI/2;u.rw.position.y=.24;res.add(u.rw);
  const cas=new THREE.Group();cas.position.set(.5,0,.18);res.add(cas);const cb=new THREE.Mesh(new THREE.BoxGeometry(.22,.18,.2),conc);cb.position.y=.09;cas.add(cb);
  const cd=new THREE.Mesh(new THREE.PlaneGeometry(.09,.13),metal);cd.position.set(0,.075,.101);cas.add(cd);const ct=new THREE.Mesh(new THREE.BoxGeometry(.25,.02,.23),conc);ct.position.y=.19;cas.add(ct);
  const inl=new THREE.CatmullRomCurve3([V(r0.x,r0.y,0),V(r0.x+.05,r0.y+.2,0),V(r0.x+.12,r0.y+.22,0)]);o.add(new THREE.Mesh(new THREE.TubeGeometry(inl,12,.02,8,false),flowMat('#2f8fd0',1,2)));
  u.jet=new THREE.Mesh(new THREE.CylinderGeometry(.012,.02,.1,10),flowMat('#6fb8e2',.85,1));u.jet.position.set(r0.x+.15,r0.y+.12,0);o.add(u.jet);
  /* centro poblado en damero: plaza de armas con iglesia y municipio, manzanas con casas en fila y algunas casas dispersas */
  const VX=VXV,VZ=.1,PB=1.15,SW=.24;const gy=(x,z)=>hgt(x,z);
  const dirt=new THREE.MeshStandardMaterial({map:grainT('#a08a6b',.25,5000),roughness:1});dirt.map.wrapS=dirt.map.wrapT=THREE.RepeatWrapping;dirt.map.repeat.set(10,1);
  const seg=(a,b,w,m)=>{const c=new THREE.CatmullRomCurve3([V(a[0],gy(a[0],a[1]),a[1]),V(b[0],gy(b[0],b[1]),b[1])]);const r=new THREE.Mesh(ribbon(c,w,10),m);o.add(r);return c};
  const SX=[-1.5,-.5,.5,1.5].map(k=>VX+k*PB),SZ=[-1.5,-.5,.5,1.5].map(k=>VZ+k*PB);
  SX.forEach(x=>seg([x,SZ[0]],[x,SZ[3]],SW,dirt));SZ.forEach(z=>seg([SX[0],z],[SX[3],z],SW,dirt));
  const adobe=STD(0xb89a74,{roughness:1}),adobe2=STD(0xc7aa82,{roughness:1}),plaster=STD(0xe3dccd,{roughness:.9}),paintA=STD(0xd9b45c,{roughness:.9}),paintB=STD(0x9fb7c9,{roughness:.9}),
    brick=new THREE.MeshStandardMaterial({map:canvasTex(128,128,(x,w,h)=>{x.fillStyle='#a45a3c';x.fillRect(0,0,w,h);x.fillStyle='#d9c3a5';for(let r=0;r<16;r++){x.fillRect(0,r*8+7,w,1.2);for(let c=0;c<8;c++)x.fillRect(c*16+(r%2)*8,r*8,1.2,8)}}),roughness:.9}),
    tile=STD(0xa4553a,{roughness:.8}),zinc=STD(0x9aa3a8,{metalness:.7,roughness:.35}),rust=STD(0x8a5a3c,{metalness:.4,roughness:.6}),doorM=STD(0x5b3b2a,{roughness:.8}),winM=STD(0x3c4a55,{roughness:.3}),blk=STD(0x1f2326,{roughness:.6}),steel=STD(0x4a4f55,{metalness:.6,roughness:.5});
  const front=(h,w,d,y)=>{const dd=new THREE.Mesh(new THREE.PlaneGeometry(.05,.1),doorM);dd.position.set(0,.05,d/2+.001);h.add(dd);if(w>.22)[-w/3,w/3].forEach(x=>{const wn=new THREE.Mesh(new THREE.PlaneGeometry(.045,.04),winM);wn.position.set(x,y,d/2+.001);h.add(wn)})};
  const HT=[(h,w,d)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,.17,d),adobe);b.position.y=.085;h.add(b);const rf=new THREE.Mesh(new THREE.BoxGeometry(w+.04,.012,d*.62),tile);rf.position.set(0,.2,d*.2);rf.rotation.x=-.45;h.add(rf);const rf2=rf.clone();rf2.position.z=-d*.2;rf2.rotation.x=.45;h.add(rf2);front(h,w,d,.1)},
    (h,w,d)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,.32,d),brick);b.position.y=.16;h.add(b);const sl=new THREE.Mesh(new THREE.BoxGeometry(w+.02,.02,d+.02),plaster);sl.position.y=.33;h.add(sl);[-1,1].forEach(a=>[-1,1].forEach(c=>{const rb=new THREE.Mesh(new THREE.CylinderGeometry(.003,.003,.07,4),steel);rb.position.set(a*(w/2-.02),.37,c*(d/2-.02));h.add(rb)}));const tk=new THREE.Mesh(new THREE.CylinderGeometry(.035,.04,.07,14),blk);tk.position.set(w/4,.38,-d/5);h.add(tk);front(h,w,d,.24);const w2=new THREE.Mesh(new THREE.PlaneGeometry(.045,.04),winM);w2.position.set(0,.12,d/2+.001);h.add(w2)},
    (h,w,d)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,.16,d),plaster);b.position.y=.08;h.add(b);const rf=new THREE.Mesh(new THREE.BoxGeometry(w+.04,.01,d+.05),Math.random()<.5?zinc:rust);rf.position.y=.18;rf.rotation.x=.16;h.add(rf);front(h,w,d,.1)},
    (h,w,d)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,.18,d),Math.random()<.5?paintA:paintB);b.position.y=.09;h.add(b);const rf=new THREE.Mesh(new THREE.BoxGeometry(w+.03,.012,d*.62),tile);rf.position.set(0,.21,d*.2);rf.rotation.x=-.45;h.add(rf);const rf2=rf.clone();rf2.position.z=-d*.2;rf2.rotation.x=.45;h.add(rf2);front(h,w,d,.1)}];
  let sd2=5;const rn2=()=>{sd2=(sd2*16807)%2147483647;return sd2/2147483647};const conn=[];u.taps=[];
  for(let bx=-1;bx<=1;bx++)for(let bz=-1;bz<=1;bz++){const cx=VX+bx*PB,cz=VZ+bz*PB,half=(PB-SW)/2;
    if(bx===0&&bz===0){/* plaza de armas */const pz=new THREE.Mesh(ribbon(new THREE.CatmullRomCurve3([V(cx-half,gy(cx-half,cz),cz),V(cx+half,gy(cx+half,cz),cz)]),half*2,8),STD(0x6f8f4a,{roughness:1}));o.add(pz);
      [[0,1],[1,0]].forEach(([a,b])=>{const p=new THREE.Mesh(ribbon(new THREE.CatmullRomCurve3([V(cx-a*half,gy(cx,cz)+.003,cz-b*half),V(cx+a*half,gy(cx,cz)+.003,cz+b*half)]),.08,4),STD(0xcbbd9f,{roughness:.9}));o.add(p)});
      const fnt=new THREE.Mesh(new THREE.CylinderGeometry(.08,.09,.04,24),plaster);fnt.position.set(cx,gy(cx,cz)+.02,cz);o.add(fnt);u.fw=new THREE.Mesh(new THREE.CylinderGeometry(.065,.065,.01,24),water);u.fw.position.set(cx,gy(cx,cz)+.045,cz);o.add(u.fw);
      const ch=new THREE.Group();ch.position.set(cx,gy(cx,cz-half),cz-half+.12);o.add(ch);const nave=new THREE.Mesh(new THREE.BoxGeometry(.32,.26,.2),plaster);nave.position.y=.13;ch.add(nave);
      const roof=new THREE.Mesh(new THREE.CylinderGeometry(.01,.2,.1,4),tile);roof.rotation.y=Math.PI/4;roof.scale.set(1.15,1,.75);roof.position.y=.31;ch.add(roof);[-1,1].forEach(a=>{const tw=new THREE.Mesh(new THREE.BoxGeometry(.08,.42,.08),plaster);tw.position.set(a*.13,.21,.09);ch.add(tw);const cp=new THREE.Mesh(new THREE.ConeGeometry(.06,.1,4),tile);cp.position.set(a*.13,.47,.09);cp.rotation.y=Math.PI/4;ch.add(cp)});
      const dr=new THREE.Mesh(new THREE.PlaneGeometry(.07,.12),doorM);dr.position.set(0,.06,.101);ch.add(dr);u.church=ch;
      const mu=new THREE.Group();mu.position.set(cx+half-.1,gy(cx+half,cz),cz);mu.rotation.y=-Math.PI/2;o.add(mu);const mb=new THREE.Mesh(new THREE.BoxGeometry(.36,.26,.16),plaster);mb.position.y=.13;mu.add(mb);for(let k=0;k<4;k++){const ar=new THREE.Mesh(new THREE.PlaneGeometry(.05,.08),STD(0x6b5a45));ar.position.set(-.12+k*.08,.05,.081);mu.add(ar)}u.muni=mu;
      for(let k=0;k<4;k++){const a=k/4*Math.PI*2+.4;const tr=new THREE.Mesh(new THREE.IcosahedronGeometry(.07,1),STD(0x3f6a33,{roughness:.9}));tr.position.set(cx+Math.cos(a)*.3,gy(cx,cz)+.14,cz+Math.sin(a)*.3);o.add(tr)}continue}
    /* manzana: casas en fila mirando a cada calle */
    [[0,1],[0,-1],[1,0],[-1,0]].forEach(([nx,nz])=>{const n=3;for(let k=0;k<n;k++){if(rn2()<.12)continue;const along=-half+(k+.5)*(2*half/n);const w=2*half/n-.02,d=.24;
      const x=cx+nx*(half-d/2)+(nz!==0?along:0),z=cz+nz*(half-d/2)+(nx!==0?along:0);const h=new THREE.Group();h.position.set(x,gy(x,z),z);h.rotation.y=Math.atan2(nx,nz);o.add(h);HT[Math.floor(rn2()*4)](h,w,d);
      const fx=x+nx*(d/2+.03),fz=z+nz*(d/2+.03);const box=new THREE.Mesh(new THREE.BoxGeometry(.03,.012,.03),STD(0x7d8288));box.position.set(fx,gy(fx,fz)+.006,fz);o.add(box);
      const sx=x+nx*(d/2+SW/2),sz=z+nz*(d/2+SW/2);conn.push([V(sx,gy(sx,sz)+.012,sz),V(fx,gy(fx,fz)+.012,fz)])}})}
  /* casas dispersas fuera del damero, servidas por un ramal abierto */
  const DSP=[[7.0,-2.3,0],[7.1,2.4,2],[10.8,2.3,0],[11.0,-2.2,3],[11.5,.3,2]];const dsp=[];DSP.forEach(([x,z,k])=>{const h=new THREE.Group();h.position.set(x,gy(x,z),z);h.rotation.y=Math.atan2(VX-x,VZ-z);o.add(h);HT[k](h,.3,.24);dsp.push(V(x,gy(x,z)+.015,z))});
  [[11.7,1.5,1.1,.8,0x6f8a3a],[11.6,-1.3,1.2,.9,0x8c7a45],[5.9,-1.6,1.1,.8,0x7a9440],[6.0,1.9,1.2,.9,0x96844f]].forEach(([x,z,w,d,c])=>{const f=new THREE.Mesh(ribbon(new THREE.CatmullRomCurve3([V(x-w/2,gy(x-w/2,z),z),V(x+w/2,gy(x+w/2,z),z)]),d,6),STD(c,{roughness:1}));o.add(f);
    for(let k=0;k<5;k++){const rz=z-d/2.6+k*d/5.4,xa=x-w*.45,xb=x+w*.45;o.add(new THREE.Mesh(ribbon(new THREE.CatmullRomCurve3([V(xa,gy(xa,rz)+.01,rz),V(x,gy(x,rz)+.01,rz),V(xb,gy(xb,rz)+.01,rz)]),.035,10),STD(0x5d4a33,{roughness:1})))}});
  /* red de distribución: aducción desde el reservorio, red cerrada bajo las calles, válvulas y conexiones domiciliarias */
  const resP=V(r0.x+.8,r0.y-.02,.18);const FL=(pts,r,rep)=>{const c=new THREE.CatmullRomCurve3(pts);o.add(new THREE.Mesh(new THREE.TubeGeometry(c,Math.max(8,pts.length*8),r,8,false),flowMat('#2f8fd0',1,rep)));return c};
  const ent=V(SX[0],gy(SX[0],VZ)+.03,VZ);const adP=[resP];for(let k=1;k<=6;k++){const x=resP.x+(ent.x-resP.x)*k/6,z=resP.z+(VZ-resP.z)*k/6;adP.push(V(x,gy(x,z)+.035,z))}const adC=FL(adP,.02,10);o.add(new THREE.Mesh(new THREE.TubeGeometry(adC,60,.03,10,false),PHYS(0xe9e5d8,{roughness:.3,transparent:true,opacity:.42,clearcoat:.5})));u.adC=adC;
  const py=(x,z)=>gy(x,z)+.03;const mains=[];SX.forEach(x=>mains.push(FL([V(x,py(x,SZ[0]),SZ[0]),V(x,py(x,VZ),VZ),V(x,py(x,SZ[3]),SZ[3])],.013,8)));SZ.forEach(z=>mains.push(FL([V(SX[0],py(SX[0],z),z),V(VX,py(VX,z),z),V(SX[3],py(SX[3],z),z)],.013,8)));
  SX.forEach(x=>SZ.forEach(z=>{const vb=new THREE.Mesh(new THREE.BoxGeometry(.05,.02,.05),STD(0x6b7076,{metalness:.6,roughness:.4}));vb.position.set(x,gy(x,z)+.02,z);o.add(vb)}));
  const cg=[];conn.forEach(([a,b])=>cg.push(a.x,a.y,a.z,b.x,b.y,b.z));const cl=new THREE.LineSegments(new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute(cg,3)),new THREE.LineBasicMaterial({color:C(0x38bdf8)}));o.add(cl);
  const near=p=>{let best=V(SX[0],0,SZ[0]),bd=1e9;SX.forEach(x=>SZ.forEach(z=>{const d=Math.hypot(p.x-x,p.z-z);if(d<bd){bd=d;best=V(x,py(x,z),z)}}));return best};
  dsp.forEach(p=>{const a=near(p);FL([a,V((a.x+p.x)/2,py((a.x+p.x)/2,(a.z+p.z)/2),(a.z+p.z)/2),p],.01,4)});
  const dist=[V(SX[1]+.2,0,SZ[1]+.12)].map(p=>(p.y=gy(p.x,p.z),p));
  /* árboles: pinos y eucaliptos en manchas, queñuas y arbustos, y bosque de ribera junto a la quebrada */
  {let seed=3;const rn=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};const RIV=[];for(let k=0;k<=60;k++){RIV.push(qc.getPointAt(k/60));if(k<=30)RIV.push(qc2.getPointAt(k/30))}
    const dRiv=(X,Z)=>Math.min(...RIV.map(p=>Math.hypot(p.x-X,p.z-Z)));
    const bad=(X,Z)=>(Math.abs(Z)<.45&&X>XA-.3&&X<XB+.5)||(Math.abs(X-VXV)<2.5&&Math.abs(Z)<2.3)||(X>XB&&X<VXV&&Math.abs(Z-.15)<.35)||(X>XB-.2&&X<XB+1.6&&Math.abs(Z)<1)||(Math.abs(X-u.cap.position.x)<.75&&Math.abs(Z-u.cap.position.z)<.7);
    const T={pine:[],euc:[],shr:[]};
    for(let k=0;k<5200&&(T.pine.length+T.euc.length+T.shr.length)<1500;k++){const X=-14+rn()*30,Z=-11+rn()*15;if(bad(X,Z))continue;if(Z>.4&&Z<5&&X>XA-1.5&&X<VXV+3&&rn()<.8)continue;const y=hgt(X,Z);if(y>5.2)continue;const dr=dRiv(X,Z);if(dr<.2)continue;
      const den=NZ(X*.28+3,Z*.28+8,4),near=dr<.7;const pick=rn();
      if(near&&pick<.75)T.euc.push([X,y,Z,.5+rn()*.35]);else if(den>.5&&pick<.85)(pick<.5?T.pine:T.euc).push([X,y,Z,.45+rn()*.45]);else if(pick<.18)T.shr.push([X,y,Z,.5+rn()*.6]);else if(den>.42&&pick<.3)T.pine.push([X,y,Z,.4+rn()*.4])}
    const M4=new THREE.Matrix4(),Q=new THREE.Quaternion(),Sv=V(1,1,1),Pv=V(),E=new THREE.Euler(),cc=new THREE.Color();
    const inst=(geo,mat,list,place,cols)=>{const im=new THREE.InstancedMesh(geo,mat,list.length);list.forEach((it,i)=>{place(it,i);im.setMatrixAt(i,M4.compose(Pv,Q,Sv));if(cols){cc.set(cols[i%cols.length]).offsetHSL(0,0,(rn()-.5)*.06).convertSRGBToLinear();im.setColorAt(i,cc)}});im.instanceMatrix.needsUpdate=true;im.castShadow=true;im.receiveShadow=true;o.add(im);return im};
    const trM=STD(0x5b4636,{roughness:.9}),gM=STD(0xffffff,{roughness:.9});
    /* pinos: tronco y dos conos */
    inst(new THREE.CylinderGeometry(.014,.02,.12,6).translate(0,.06,0),trM,T.pine,([X,y,Z,s])=>{Pv.set(X,y,Z);Q.identity();Sv.setScalar(s)});
    inst(new THREE.ConeGeometry(.085,.26,8).translate(0,.2,0),gM,T.pine,([X,y,Z,s])=>{Pv.set(X,y,Z);E.set(0,X*7,0);Q.setFromEuler(E);Sv.setScalar(s)},['#2f4f2a','#36572e','#2b4a2c']);
    inst(new THREE.ConeGeometry(.06,.2,8).translate(0,.34,0),gM,T.pine,([X,y,Z,s])=>{Pv.set(X,y,Z);Q.identity();Sv.setScalar(s)},['#35592f','#3b5f33']);
    /* eucaliptos: tronco alto y copa irregular */
    inst(new THREE.CylinderGeometry(.012,.022,.42,6).translate(0,.21,0),STD(0x9b8a76,{roughness:.8}),T.euc,([X,y,Z,s])=>{Pv.set(X,y,Z);E.set((rn()-.5)*.12,0,(rn()-.5)*.12);Q.setFromEuler(E);Sv.setScalar(s)});
    const cg=new THREE.IcosahedronGeometry(.11,1);{const p=cg.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),f=1+.25*Math.sin(x*41+z*23)+.15*Math.sin(y*37);p.setXYZ(i,x*f,y*f*1.25,z*f)}cg.computeVertexNormals();cg.translate(0,.46,0)}
    inst(cg,gM,T.euc,([X,y,Z,s])=>{Pv.set(X,y,Z);E.set(0,rn()*6,0);Q.setFromEuler(E);Sv.set(s*(.9+rn()*.3),s,s*(.9+rn()*.3))},['#5d7d4a','#6b8a55','#56744a','#7a9460']);
    /* queñuas y arbustos */
    const sg=new THREE.IcosahedronGeometry(.06,1);sg.translate(0,.04,0);
    inst(sg,gM,T.shr,([X,y,Z,s])=>{Pv.set(X,y,Z);E.set(0,rn()*6,0);Q.setFromEuler(E);Sv.set(s*1.3,s*.8,s*1.1)},['#6f7d45','#7f8a4f','#5f6e3c','#8a8556']);
    /* rocas sueltas en las laderas */
    const rk=[];for(let k=0;k<600&&rk.length<140;k++){const X=-14+rn()*30,Z=-11+rn()*12;if(bad(X,Z))continue;const y=hgt(X,Z);if(y<.9||y>6)continue;rk.push([X,y,Z,.025+rn()*.06])}
    inst(new THREE.DodecahedronGeometry(1,0),STD(0xffffff,{roughness:1}),rk,([X,y,Z,s])=>{Pv.set(X,y+s*.2,Z);E.set(rn()*3,rn()*3,rn()*3);Q.setFromEuler(E);Sv.set(s*1.4,s*.7,s)},['#8a8176','#7a7168','#9a9184'])}
  /* piezómetros y línea de energía */
  const gl=PHYS(0xffffff,{roughness:.05,transparent:true,opacity:.25,clearcoat:1});u.pz=[];
  [250,550,850,1150,1450].forEach(x=>{const yb=hy(zAt(x))+.05,yt=hy(HG(x)),h=yt-yb;const tb=new THREE.Mesh(new THREE.CylinderGeometry(.022,.022,h+.14,16,1,true),gl);tb.position.set(hx(x),yb+(h+.14)/2,0);o.add(tb);
    const wc=new THREE.Mesh(new THREE.CylinderGeometry(.016,.016,1,16),water);wc.geometry.translate(0,.5,0);wc.position.set(hx(x),yb,0);wc.scale.y=h;o.add(wc);u.pz.push({wc,h})});
  const hp=[0,250,550,850,1150,1450,1600].map(x=>V(hx(x),hy(HG(x)),0));const hl=new THREE.Line(new THREE.BufferGeometry().setFromPoints(hp),new THREE.LineDashedMaterial({color:C(0x0ea5e9),dashSize:.08,gapSize:.05}));hl.computeLineDistances();o.add(hl);
  /* detalles de la línea: hitos cada 400 m, válvula de aire en el punto alto y válvula de purga en el punto bajo */
  [400,800,1200].forEach(x=>{const p=V(hx(x),hy(zAt(x))+.0,.18);const pst=new THREE.Mesh(new THREE.BoxGeometry(.04,.16,.04),STD(0xe5e1d6,{roughness:.8}));pst.position.copy(p).add(V(0,.08,0));o.add(pst);
    const tag=new THREE.Mesh(new THREE.PlaneGeometry(.16,.07),new THREE.MeshBasicMaterial({map:canvasTex(160,70,(c,w,hh)=>{c.fillStyle='#f4f1e8';c.fillRect(0,0,w,hh);c.fillStyle='#14324a';c.font='700 34px Outfit, sans-serif';c.textAlign='center';c.fillText('0+'+String(x).padStart(3,'0'),w/2,47)}),toneMapped:false}));tag.position.copy(p).add(V(0,.2,.0));o.add(tag)});
  const vbox=(x,col)=>{const p=V(hx(x),hy(zAt(x))-.01,0);const b=new THREE.Mesh(new THREE.BoxGeometry(.16,.1,.16),conc);b.position.copy(p).add(V(0,.03,.0));o.add(b);const t=new THREE.Mesh(new THREE.BoxGeometry(.1,.012,.1),metal);t.position.copy(p).add(V(0,.085,0));o.add(t);const w=new THREE.Mesh(new THREE.TorusGeometry(.025,.006,8,18),STD(col,{roughness:.4}));w.rotation.x=Math.PI/2;w.position.copy(p).add(V(0,.11,0));o.add(w);return p};
  const pAire=vbox(420,0x2563eb),pPurga=vbox(700,0xc0392b);
  /* reservorio: cerco perimétrico y clorador por goteo sobre el techo */
  const rc=V(r0.x+.3,r0.y-.06,0);const fpR=[];for(let k=0;k<14;k++){const a=k/14*Math.PI*2;fpR.push(V(rc.x+.25+Math.cos(a)*.8,0,Math.sin(a)*.62+.05))}fpR.forEach(p=>{p.y=hgt(p.x,p.z);const post=new THREE.Mesh(new THREE.CylinderGeometry(.009,.009,.24,6),STD(0x6b5a45,{roughness:.9}));post.position.copy(p).add(V(0,.12,0));o.add(post)});
  [.1,.2].forEach(hh=>o.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(fpR.concat([fpR[0]]).map(p=>p.clone().add(V(0,hh,0)))),new THREE.LineBasicMaterial({color:C(0x9aa0a6)}))));
  const clo=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,.1,16),STD(0x1f6fb5,{roughness:.5}));clo.position.set(rc.x+.12,rc.y+.41,.12);o.add(clo);
  /* recorrido: la cámara se acerca a cada parte y muestra sus nombres */
  const st=$('heroStage'),bar=document.createElement('div');bar.className='tour';st.appendChild(bar);bar.addEventListener('pointerdown',e=>e.stopPropagation());
  const yl=x=>hy(zAt(x));const cp0=u.cap.position;const STOPS=[['All',null,null,'Water springs from the hillside and flows by gravity to the reservoir, which sits above and outside the village, and from there the supply line takes it to the network.'],
   ['Intake',[cp0.x+.05,cp0.y+.06,cp0.z-.05],[.8,.62,1.2],'The water comes out between the rocks. Wing walls guide it into the wet chamber, and it leaves through the strainer basket into the pipe. Any extra goes back to the stream through the overflow.'],
   ['Pipeline',[hx(560),yl(560)+.2,0],[.85,.65,1.9],'The PVC pipe runs down the hillside. The air valve lets air out at the high point and the drain valve cleans out the low point. In each piezometer the water rises up to the hydraulic grade line.'],
   ['Reservoir',[r0.x+.55,r0.y+.18,0],[1.3,.95,1.9],'The reservoir stores the water, with chlorine dripping in from the roof. It has a sanitary hatch, ventilation, a ladder, a valve house and a fence.'],
   ['Village and network',[VXV-.9,hgt(VXV,.1)+.1,.1],[.3,2.6,4.1],'The supply line comes down from the reservoir and enters the network. The village is laid out in a grid around the main square. A looped network runs under every street with its valves, and each house has its own service connection. Scattered houses are served by an open branch line.']];
  bar.innerHTML='<div class="tb">'+STOPS.map((s,i)=>`<button data-i="${i}" aria-pressed="${i===0}">${s[0]}</button>`).join('')+'</div><p class="tt"></p>';
  const G=STOPS.map(()=>[]);const L=.24,Ls=.055,c1='#0e7490',c2='#0284c7';const co=(g,...a)=>{const r=callout(o,...a);G[g].push(r);return r};
  co(0,'Hillside spring intake',V(cp0.x,cp0.y+.22,cp0.z),V(.5,.75,.3),c1,L);co(0,'Reservoir',V(r0.x+.3,r0.y+.36,0),V(-.3,.85,.3),c1,L);
  co(0,'Supply line: reservoir to village',u.adC.getPointAt(.5),V(0,.5,.5),c2,L);co(0,'Village with its water network',V(VXV,hgt(VXV,.1)+.4,.1),V(-.2,1.05,-.2),c1,L);co(0,'Piezometer: the pressure',V(hx(550),hy(HG(550)),0),V(.1,.65,.3),c2,L);co(0,'Hydraulic grade line',V(hx(1150),hy(HG(1150)),0),V(.2,.55,.1),c2,L);co(0,'PVC pipe',V(hx(1000),hy(zAt(1000))+.05,0),V(.1,-.15,.9),c2,L);
  const cw0=V(cp0.x,cp0.y,cp0.z);co(1,'Spring between the rocks',cw0.clone().add(V(-.05,.14,-.42)),V(-.12,.2,-.05),c1,Ls);co(1,'Wing walls',cw0.clone().add(V(-.2,.12,-.28)),V(-.25,-.02,.15),c1,Ls);co(1,'Wet chamber',cw0.clone().add(V(-.06,.14,0)),V(-.2,.14,.2),c1,Ls);
  co(1,'Dry chamber with valve',cw0.clone().add(V(0,.13,.27)),V(.02,-.08,.2),c1,Ls);co(1,'Overflow to the stream',cw0.clone().add(V(.37,-.04,.25)),V(.18,-.04,.12),c1,Ls);co(1,'Fence',cw0.clone().add(V(.5,.12,-.15)),V(.12,.18,-.1),c1,Ls);
  co(2,'Air valve',pAire.clone().add(V(0,.11,0)),V(-.1,.25,.2),c2,.07);co(2,'Drain valve',pPurga.clone().add(V(0,.11,0)),V(.05,.25,.2),c2,.07);co(2,'Piezometer',V(hx(550),hy(HG(550))-.1,0),V(.2,.15,.2),c2,.07);co(2,'Marker 0+400',V(hx(400),yl(400)+.24,.18),V(-.05,-.12,.25),c2,.07);
  const rr=V(r0.x+.3,r0.y-.06,0);co(3,'Sanitary hatch',rr.clone().add(V(-.12,.37,-.08)),V(-.25,.2,0),c1,.07);co(3,'Ventilation',rr.clone().add(V(.14,.47,-.15)),V(.1,.22,-.1),c1,.07);co(3,'Drip chlorinator',rr.clone().add(V(.12,.47,.12)),V(.25,.2,.15),c1,.07);
  co(3,'Valve house',rr.clone().add(V(.5,.19,.18)),V(.3,.12,.2),c1,.07);co(3,'Ladder',rr.clone().add(V(-.35,.3,-.12)),V(-.25,.1,0),c1,.07);
  co(4,'Main square and church',V(VXV,hgt(VXV,.1)+.5,-.35),V(-.1,.35,0),c1,.1);co(4,'Looped network under the streets',V(SX[2],py(SX[2],SZ[0]+.4),SZ[0]+.4),V(.3,.3,-.1),c2,.1);co(4,'Control valve',V(SX[3],py(SX[3],SZ[1]),SZ[1]),V(.3,.25,.1),c2,.1);co(4,'Service connection for each house',conn[5][1].clone(),V(-.3,.3,.2),c2,.1);co(4,'Supply line from the reservoir',u.adC.getPointAt(.75),V(-.1,.35,.25),c2,.1);co(4,'Branch line to scattered houses',dsp[2].clone().add(V(0,.15,0)),V(.1,.3,.1),c2,.1);co(4,'Adobe, brick and tin-roof houses',V(SX[1]-.3,py(SX[1],SZ[3]),SZ[3]-.2),V(-.2,.45,.3),c1,.1);
  const tt=bar.querySelector('.tt');let cur=0,auto=true,t0=0;const cp=new THREE.Vector3(),lk=new THREE.Vector3();let init=false;
  const go=i=>{cur=i;tt.textContent=STOPS[i][3];G.forEach((g,k)=>g.forEach(({lb,ln,d})=>{lb.visible=ln.visible=d.visible=k===i}));bar.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.i===i))};go(0);
  bar.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{auto=false;go(+b.dataset.i)}));
  u.tour=(t,dt)=>{if(auto&&!RM&&t-t0>8){t0=t;go((cur+1)%STOPS.length)}const s=STOPS[cur];const Cm=u.C;
    const tc=s[1]?o.localToWorld(V(...s[1]).add(V(...s[2]).multiplyScalar(Cm.aspect<1?1.6:1))):Cm.position.clone(),tl=s[1]?o.localToWorld(V(...s[1])):u.look0;
    if(!init){cp.copy(Cm.position);lk.copy(u.look0);init=true}const k=1-Math.pow(.04,dt);cp.lerp(tc,k);lk.lerp(tl,k);Cm.position.copy(cp);Cm.lookAt(lk)};
},(u,t,sp)=>{const dt=Math.min(.05,t-(u.lt||t));u.lt=t;if(!RM)u.flow.forEach(tx=>{tx.offset.x-=dt*.35});if(!RM&&u.riv)u.riv.forEach(m=>m.uniforms.uT.value=t);
  u.jet.scale.y=1+.15*Math.sin(t*9);u.reb.scale.y=1+.2*Math.sin(t*11);if(u.fw)u.fw.position.y+=Math.sin(t*3)*.0002;u.capw.position.y=.13+.004*Math.sin(t*2);if(u.tour)u.tour(t,dt);
  u.pz.forEach((p,i)=>p.wc.scale.y=p.h*(1+.012*Math.sin(t*3+i)*sp));u.rw.position.y=.24+.005*Math.sin(t*1.5)},
 {world:{sky:['#86b4dc','#dfe9ef','#dfe9ef'],fog:['#dfe9ef',16,70]},cam:[3.6,2.6,10.2],look:[3.1,1.05,-.6],fitW:17.6,far:150,noPed:true,spin:0,ry:0,scale:1,par:.6,fov:34,shadowBox:14,shadowFar:80,shadowMap:4096,sunTarget:[2.5,0,-1.5],sunPos:[-16,14,7],sun:2.5,exposure:.92,narrowLabel:2.6}));
