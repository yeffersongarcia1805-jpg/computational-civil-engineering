Object.assign(TH,{acc:'#7dd3fc',accHex:0x7dd3fc,sub:'#fbbf24',grid1:0x2c5a92,grid2:0x173a66,star:0xb8cdea,ped:0x0d2a50,ink:'#f2f8ff',font:'Barlow Condensed'});
cap3d('TrazaCAD\'s AI writes the script on the computer, with nobody drawing by hand. Each command travels down the cable and the plotter draws it: first the grid lines, then the columns at each intersection, the beams and the dimensions, in the same order as the script.');
stats($('stats'),[['6','inputs to build the drawing'],['4','layers: grid lines, beams, columns and dimensions'],['.scr','script ready for your CAD program'],['0','lines drawn by hand']]);
summary($('sum'),[['Drawing by hand takes forever','Every time a dimension changed, I had to erase and redraw grid lines, columns and dimensions one by one.'],['The drawing is described with numbers','TrazaCAD turns a few dimensions into a command script that the CAD program runs on its own.'],['Change one number and the drawing redraws itself','Everything comes out sorted into layers, always with the same dimensions, and I can rerun it whenever I want.']],['Grid lines with numbers and letters','A column at every grid intersection','Dimensions for each bay and the total','Separate layers, ready to print'],['JavaScript','Scripts .scr','CAD program']);
cards($('cards'),[
 ['pencil','Input dimensions','Length, width, number of bays and column size.'],
 ['list','Writes the script','Generates LINE, CIRCLE, TEXT, RECTANG and DIMLINEAR commands in order.'],
 ['layers','Organized layers','Each type of element goes on its own layer, with its own color.'],
 ['target','Grid bubbles','Numbers the grid lines one way and letters them the other way.'],
 ['scan','Automatic dimensions','Dimensions each bay plus the overall size.'],
 ['bolt','Reruns instantly','Change a dimension and the drawing is redrawn.']]);
flow($('flow'),$('fdet'),[["pencil", "You type in the dimensions", "Length, width, how many bays each way and the column size. Just a few numbers, the same ones I would write on a hand sketch."], ["split", "The positions are calculated", "It splits the length and width into equal bays and finds the X and Y coordinates of every grid line and intersection. Each column is centered on an intersection."], ["list", "The script is written", "Each element becomes one command line, exactly as you would type it in the command bar: LINE for grid lines and beams, RECTANG for columns, DIMLINEAR for dimensions."], ["layers", "It gets sorted into layers", "Before each group, the script switches layers (grid lines, beams, columns, dimensions). That way the drawing comes out organized, with a color per layer, ready to print."], ["file", "The CAD program runs it", "When you load the .scr file with the SCRIPT command, the program runs the commands one by one and draws the whole plan in seconds. If I change a dimension, I just generate the script again."]],9000);

/* ---------- parámetros ---------- */
const P={L:9,W:6,nx:3,ny:2,c:30,dim:1};
const LAY={AXES:'#f87171',BEAMS:'#7dd3fc',COLUMNS:'#e8f1ff',DIMS:'#fbbf24'};
$('ctl').innerHTML=`<label>Length <b id="lv"></b><input type="range" id="iL" min="6" max="15" step="0.5" value="${P.L}"></label>
<label>Width <b id="wv"></b><input type="range" id="iW" min="4" max="10" step="0.5" value="${P.W}"></label>
<div><label>Bays along the length</label><div class="seg" style="--n:4" data-k="nx">${[2,3,4,5].map(v=>`<button data-v="${v}">${v}</button>`).join('')}</div></div>
<div><label>Bays along the width</label><div class="seg" style="--n:4" data-k="ny">${[1,2,3,4].map(v=>`<button data-v="${v}">${v}</button>`).join('')}</div></div>
<div><label>Column</label><div class="seg" style="--n:3" data-k="c">${[25,30,40].map(v=>`<button data-v="${v}">${v} cm</button>`).join('')}</div></div>
<div><label>Dimensions</label><div class="seg" style="--n:2" data-k="dim"><button data-v="1">Yes</button><button data-v="0">No</button></div></div>
<div class="layers">${Object.entries(LAY).map(([n,c])=>`<div><i style="background:${c}"></i>${n}</div>`).join('')}</div>`;
const segs=()=>$('ctl').querySelectorAll('.seg').forEach(g=>g.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.v===P[g.dataset.k])));
$('ctl').querySelectorAll('.seg').forEach(g=>g.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{P[g.dataset.k]=+b.dataset.v;segs();build(true)})));
let deb=null;[['iL','L'],['iW','W']].forEach(([i,k])=>$(i).addEventListener('input',()=>{P[k]=+$(i).value;$('lv').textContent=P.L.toFixed(1)+' m';$('wv').textContent=P.W.toFixed(1)+' m';clearTimeout(deb);deb=setTimeout(()=>build(true),180)}));
$('lv').textContent=P.L.toFixed(1)+' m';$('wv').textContent=P.W.toFixed(1)+' m';segs();

/* ---------- generar comandos ---------- */
const f2=v=>(Math.round(v*100)/100).toString();
function commands(){const {L,W,nx,ny,c,dim}=P,cm=c/100,C=[];const xs=Array.from({length:nx+1},(_,i)=>i*L/nx),ys=Array.from({length:ny+1},(_,j)=>j*W/ny);const LET='ABCDEFGH';
  C.push({t:'; TrazaCAD · sample floor plan',k:'cm'});
  C.push({t:'-LAYER M AXES C 1 AXES ',k:'ly',lay:'AXES'});
  xs.forEach((x,i)=>{C.push({t:`LINE ${f2(x)},-0.8 ${f2(x)},${f2(W+.8)} `,g:['axis',x,-.8,x,W+.8]});C.push({t:`CIRCLE ${f2(x)},${f2(W+1.3)} 0.35`,g:['bub',x,W+1.3,String(i+1)]});C.push({t:`TEXT J MC ${f2(x)},${f2(W+1.3)} 0.3 0 ${i+1}`})});
  ys.forEach((y,j)=>{C.push({t:`LINE -0.8,${f2(y)} ${f2(L+.8)},${f2(y)} `,g:['axis',-.8,y,L+.8,y]});C.push({t:`CIRCLE -1.3,${f2(y)} 0.35`,g:['bub',-1.3,y,LET[j]]});C.push({t:`TEXT J MC -1.3,${f2(y)} 0.3 0 ${LET[j]}`})});
  C.push({t:'-LAYER M BEAMS C 5 BEAMS ',k:'ly',lay:'BEAMS'});
  ys.forEach(y=>C.push({t:`LINE 0,${f2(y)} ${f2(L)},${f2(y)} `,g:['beam',0,y,L,y]}));
  xs.forEach(x=>C.push({t:`LINE ${f2(x)},0 ${f2(x)},${f2(W)} `,g:['beam',x,0,x,W]}));
  C.push({t:'-LAYER M COLUMNS C 7 COLUMNS ',k:'ly',lay:'COLUMNS'});
  ys.forEach(y=>xs.forEach(x=>C.push({t:`RECTANG ${f2(x-cm/2)},${f2(y-cm/2)} ${f2(x+cm/2)},${f2(y+cm/2)}`,g:['col',x,y,cm]})));
  if(dim){C.push({t:'-LAYER M DIMS C 2 DIMS ',k:'ly',lay:'DIMS'});
    xs.slice(1).forEach((x,i)=>C.push({t:`DIMLINEAR ${f2(xs[i])},0 ${f2(x)},0 @0,-1.4`,g:['dimx',xs[i],x,-1.4]}));
    C.push({t:`DIMLINEAR 0,0 ${f2(L)},0 @0,-2.3`,g:['dimx',0,L,-2.3]});
    ys.slice(1).forEach((y,j)=>C.push({t:`DIMLINEAR 0,${f2(ys[j])} 0,${f2(y)} @-1.9,0`,g:['dimy',ys[j],y,-2.2]}));
    C.push({t:`DIMLINEAR 0,0 0,${f2(W)} @-2.8,0`,g:['dimy',0,W,-3.1]})}
  C.push({t:'ZOOM E',k:'cmd'});return C}
/* ---------- dibujo ---------- */
const dwg=$('dwg');let S,OX,OY;
const X=x=>OX+x*S,Y=y=>OY-y*S;
function frame(){const {L,W}=P;S=Math.min((520-70)/(L+3.4),(470-96)/(W+3.9))*1.0;OX=60+3.1*S*.55;OY=470-50-2.4*S*.6;
  const tw=(L+3.2)*S,th=(W+3.8)*S;OX=(520-tw)/2+2.4*S;OY=470-34-(470-34-th)/2-2.6*S}
let CUR=null,CL=null,cp=[260,235];
function cursorTo(x,y,txt){if(CL)CL.textContent='Command: '+txt.slice(0,46);if(!CUR)return;const [a,b]=cp;cp=[x,y];if(RM){CUR.setAttribute('transform',`translate(${x} ${y})`);return}tween(200,u=>CUR.setAttribute('transform',`translate(${lerp(a,x,u)} ${lerp(b,y,u)})`))}
function drawCmd(c){const g=c.g;if(!g){if(CL)CL.textContent='Command: '+c.t.slice(0,46);return}let els=[];
  if(g[0]==='axis'){const e=svgEl('line',{x1:X(g[1]),y1:Y(g[2]),x2:X(g[3]),y2:Y(g[4]),stroke:LAY.AXES,'stroke-width':1,'stroke-dasharray':'10 4 2 4'},dwg);els.push(e)}
  else if(g[0]==='bub'){const e=svgEl('circle',{cx:X(g[1]),cy:Y(g[2]),r:Math.max(8,.35*S),fill:'#071a33',stroke:LAY.AXES,'stroke-width':1.3},dwg);const t=svgText(dwg,X(g[1]),Y(g[2])+4,g[3],{'text-anchor':'middle','font-size':11,'font-weight':600,fill:'#fff','font-family':'IBM Plex Mono'});els.push(e)}
  else if(g[0]==='beam'){const e=svgEl('line',{x1:X(g[1]),y1:Y(g[2]),x2:X(g[3]),y2:Y(g[4]),stroke:LAY.BEAMS,'stroke-width':Math.max(3,.25*S),'stroke-linecap':'butt',opacity:.85},dwg);els.push(e)}
  else if(g[0]==='col'){const s=Math.max(6,g[3]*S);const e=svgEl('rect',{x:X(g[1])-s/2,y:Y(g[2])-s/2,width:s,height:s,fill:LAY.COLUMNS,stroke:'#071a33','stroke-width':1},dwg);if(!RM){e.style.transformOrigin=`${X(g[1])}px ${Y(g[2])}px`;e.style.transform='scale(0)';e.style.transition='transform .25s';requestAnimationFrame(()=>requestAnimationFrame(()=>e.style.transform='scale(1)'))}}
  else if(g[0]==='dimx'){const y=Y(g[3]),x1=X(g[1]),x2=X(g[2]);const gg=svgEl('g',{stroke:LAY.DIMS,'stroke-width':1},dwg);svgEl('line',{x1,x2,y1:y,y2:y},gg);[x1,x2].forEach(x=>{svgEl('line',{x1:x,x2:x,y1:y-5,y2:y+5},gg);svgEl('line',{x1:x-3,x2:x+3,y1:y+3,y2:y-3},gg)});svgText(dwg,(x1+x2)/2,y-5,f2(g[2]-g[1]),{'text-anchor':'middle','font-size':11,fill:LAY.DIMS,'font-family':'IBM Plex Mono'});els.push(gg.firstChild)}
  else if(g[0]==='dimy'){const x=X(g[3]),y1=Y(g[1]),y2=Y(g[2]);const gg=svgEl('g',{stroke:LAY.DIMS,'stroke-width':1},dwg);svgEl('line',{x1:x,x2:x,y1,y2},gg);[y1,y2].forEach(y=>{svgEl('line',{x1:x-5,x2:x+5,y1:y,y2:y},gg);svgEl('line',{x1:x-3,x2:x+3,y1:y+3,y2:y-3},gg)});svgText(dwg,x-6,(y1+y2)/2+4,f2(g[2]-g[1]),{'text-anchor':'end','font-size':11,fill:LAY.DIMS,'font-family':'IBM Plex Mono'});els.push(gg.firstChild)}
  {const e0=els[0];let ex=null,ey=null;if(g[0]==='col'||g[0]==='bub'){ex=X(g[1]);ey=Y(g[2])}else if(g[0]==='dimx'){ex=X(g[2]);ey=Y(g[3])}else if(g[0]==='dimy'){ex=X(g[3]);ey=Y(g[2])}else{ex=X(g[3]);ey=Y(g[4])}cursorTo(ex,ey,c.t);els.forEach(e=>{if(e.tagName==='line')e.setAttribute('filter','url(#glw)')})}
  els.forEach(e=>{if(e.tagName==='line'&&!RM){const L=Math.hypot(e.getAttribute('x2')-e.getAttribute('x1'),e.getAttribute('y2')-e.getAttribute('y1'));const da=e.getAttribute('stroke-dasharray');e.style.strokeDasharray=L;e.style.strokeDashoffset=L;tween(260,u=>e.style.strokeDashoffset=L*(1-u)).then(()=>{e.style.strokeDasharray=da||'';e.style.strokeDashoffset=''})}})}
let CMD=[],run=null,shownCnt={};
function counts(){const n={cmd:CMD.length,ax:CMD.filter(c=>c.g&&c.g[0]==='axis').length,col:CMD.filter(c=>c.g&&c.g[0]==='col').length,dim:CMD.filter(c=>c.g&&/^dim/.test(c.g[0])).length};
  $('cnt').innerHTML=[['cmd','commands in the script'],['ax','grid lines'],['col','columns'],['dim','dimensions']].map(([k,s])=>`<div><b id="n${k}">0</b><span>${s}</span></div>`).join('');
  Object.entries(n).forEach(([k,v])=>{const a=shownCnt[k]||0;tween(700,u=>$('n'+k).textContent=Math.round(lerp(a,v,u)));shownCnt[k]=v})}
function build(fast){clearInterval(run);CMD=commands();frame();dwg.innerHTML='';
  dwg.insertAdjacentHTML('beforeend','<defs><filter id="glw" filterUnits="userSpaceOnUse" x="0" y="0" width="520" height="470"><feGaussianBlur stdDeviation="2.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>');svgEl('rect',{x:0,y:0,width:520,height:470,fill:'#071a33'},dwg);
  for(let x=0;x<=520;x+=26)svgEl('line',{x1:x,x2:x,y1:0,y2:470,stroke:'#ffffff',opacity:.04},dwg);for(let y=0;y<=470;y+=26)svgEl('line',{x1:0,x2:520,y1:y,y2:y,stroke:'#ffffff',opacity:.04},dwg);
  const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
  $('scr').innerHTML=CMD.map((c,i)=>{const w=c.t.split(' ')[0];return `<div data-i="${i}">${c.k==='cm'?`<span class="cm">${esc(c.t)}</span>`:c.k==='ly'?`<span class="ly">${esc(c.t)}</span>`:`<span class="cmd">${esc(w)}</span>${esc(c.t.slice(w.length))}`}</div>`}).join('');
  counts();const rows=[...$('scr').children];
  const cl=svgEl('rect',{x:0,y:436,width:520,height:34,fill:'#04101f',opacity:.92},dwg);CL=svgText(dwg,12,458,'Command:',{'font-size':13,fill:'#9fb3c8','font-family':'IBM Plex Mono'});
  CUR=svgEl('g',{transform:`translate(${cp[0]} ${cp[1]})`,style:'pointer-events:none'},dwg);svgEl('line',{x1:-26,x2:26,y1:0,y2:0,stroke:'#e8f1ff','stroke-width':1,opacity:.8},CUR);svgEl('line',{x1:0,x2:0,y1:-26,y2:26,stroke:'#e8f1ff','stroke-width':1,opacity:.8},CUR);svgEl('rect',{x:-5,y:-5,width:10,height:10,fill:'none',stroke:'#e8f1ff','stroke-width':1},CUR);svgEl('circle',{r:4,fill:'#fbbf24',filter:'url(#glw)'},CUR);
  if(RM){CMD.forEach(drawCmd);rows.forEach(r=>r.classList.add('done'));return}
  let i=0;const step=()=>{if(i>=CMD.length){clearInterval(run);rows.forEach(r=>r.classList.remove('on'));if(CL)CL.textContent='Drawing done: '+CMD.length+' commands run';return}
    dwg.appendChild(CUR);
    rows.forEach(r=>r.classList.remove('on'));rows[i].classList.add('on','done');const sc=$('scr');sc.scrollTop=Math.max(0,rows[i].offsetTop-sc.clientHeight/2);drawCmd(CMD[i]);i++};
  run=setInterval(step,fast?45:140)}
$('replay').addEventListener('click',()=>build(false));
$('copy').addEventListener('click',()=>{const txt=CMD.map(c=>c.t).join('\n')+'\n';const done=m=>{$('cmsg').textContent=m;setTimeout(()=>$('cmsg').textContent='',3000)};
  try{navigator.clipboard.writeText(txt).then(()=>done('Script copied.'),()=>done('Could not copy here; you can select the script text instead.'))}catch(e){done('Could not copy here; you can select the script text instead.')}});
build(true);
onView(dwg,()=>build(false));

/* ---------- 3D: el plano se levanta ---------- */

/* laptop: el programa de dibujo traza el plano con los comandos del script */
/* ---------- escena: el script se escribe en una mesa y el plano se traza en la otra ---------- */
const SCR=(()=>{const L=[
 ['; frame.scr  12 x 10 m, 3 x 2 bays','c'],
 ['-LAYER M AXES','lay','AXES'],
 ['LINE 0,0 0,10','ax',0],['LINE 4,0 4,10','ax',1],['LINE 8,0 8,10','ax',2],['LINE 12,0 12,10','ax',3],
 ['LINE 0,0 12,0','ax',4],['LINE 0,5 12,5','ax',5],['LINE 0,10 12,10','ax',6],
 ['-LAYER M COLUMNS','lay','COLUMNS'],
 ['RECTANG -0.15,-0.15 0.15,0.15','col1'],
 ['-ARRAY L  R 3 4 5 4','arr'],
 ['-LAYER M BEAMS','lay','BEAMS'],
 ['PLINE 0,0 12,0 12,10 0,10 C','per'],
 ['LINE 4,0 4,10','bm',4],['LINE 8,0 8,10','bm',5],['LINE 0,5 12,5','bm',1],
 ['-LAYER M DIMS','lay','DIMS'],
 ['DIMLINEAR 0,0 4,0 0,-1.4','dim',0],['DIMCONTINUE 8,0 12,0','dim',1],['DIMLINEAR 12,0 12,5 13.4,0','dim',2],['DIMCONTINUE 12,10','dim',3],
 ['EXTRUDE C -1,-1 13,11  3','ext'],
 ['ZOOM E','zoom']];
 const DUR={c:.2,lay:.35,ax:.7,col1:.5,arr:1.3,per:1.8,bm:.7,dim:.8,ext:1.6,zoom:.8};
 let t=.6;return L.map(([c,k,i])=>{const t0=t,t1=t0+c.length/30,ta=t1+.5,te=ta+(DUR[k]||.5);t=t1+.22;return{c,k,i,t0,t1,ta,te}})})();
const LOOP=SCR[SCR.length-1].te+3.2,TOFF=+((location.hash.match(/t=([\d.]+)/)||[0,0])[1]);
const clp=(v)=>Math.max(0,Math.min(1,v));
const PX=x=>-1.2+x*.2,PZ=y=>1-y*.2;
const AX=[[0,0,0,10],[4,0,4,10],[8,0,8,10],[12,0,12,10],[0,0,12,0],[0,5,12,5],[0,10,12,10]];
/* vigas: 0 y=0, 1 y=5, 2 y=10 (a lo largo de x); 3 x=0, 4 x=4, 5 x=8, 6 x=12 (a lo largo de y) */
const BM=[[0,0,12,0],[0,5,12,5],[0,10,12,10],[0,0,0,10],[4,0,4,10],[8,0,8,10],[12,0,12,10]];
const PER=[[0,0,12,0,0],[12,0,12,10,6],[12,10,0,10,2],[0,10,0,0,3]];
function drawCode(x,w,h,t){const T=RM?LOOP-1:(t+TOFF)%LOOP;x.fillStyle='#14171d';x.fillRect(0,0,w,h);
  x.fillStyle='#1d2129';x.fillRect(0,0,w,40);x.fillStyle='#262b35';x.fillRect(8,4,200,36);x.fillStyle='#e6edf3';x.font='600 21px IBM Plex Mono, monospace';x.fillText('portico.scr',22,30);
  x.fillStyle='#7d8590';x.font='500 17px IBM Plex Mono, monospace';x.textAlign='right';x.fillStyle='#4ade80';x.fillText('● AI typing',w-14,28);x.textAlign='left';
  const LH=27,top=48,body=h-top-104,vis=Math.floor(body/LH);let cur=0;SCR.forEach((l,i)=>{if(T>=l.t0)cur=i});const first=Math.max(0,cur-vis+2);
  x.font='500 21px IBM Plex Mono, monospace';
  for(let i=first;i<SCR.length&&i<first+vis;i++){const l=SCR[i],y=top+(i-first+1)*LH;if(T<l.t0)break;
    if(i===cur){x.fillStyle='#232a36';x.fillRect(0,y-20,w,LH)}
    x.fillStyle=i===cur?'#c9d1d9':'#4b5563';x.textAlign='right';x.fillText(String(i+1),40,y);x.textAlign='left';
    const n=T>=l.t1?l.c.length:Math.floor((T-l.t0)/(l.t1-l.t0)*l.c.length),txt=l.c.slice(0,n);
    if(l.k==='c'){x.fillStyle='#6a9955';x.fillText(txt,54,y)}
    else{const sp=txt.indexOf(' ');const cmd=sp<0?txt:txt.slice(0,sp),rest=sp<0?'':txt.slice(sp);x.fillStyle=l.k==='lay'?'#c586c0':'#7dd3fc';x.fillText(cmd,54,y);const cw=x.measureText(cmd).width;
      x.fillStyle=l.k==='lay'?({AXES:'#f87171',COLUMNS:'#e8f1ff',BEAMS:'#38bdf8',DIMS:'#fbbf24'}[l.i]):'#e2c08d';x.fillText(rest,54+cw,y)}
    if(i===cur&&T<l.t1+.3&&(T*3|0)%2===0){x.fillStyle='#e6edf3';x.fillRect(54+x.measureText(txt).width+2,y-18,11,22)}
    if(T>=l.t1&&T<l.ta){x.fillStyle='#22c55e';x.fillText(' ➜',54+x.measureText(l.c).width,y)}}
  x.fillStyle='#0d1015';x.fillRect(0,h-104,w,104);x.fillStyle='#22c55e';x.fillRect(0,h-104,w,3);
  const l=SCR[cur],sent=T>=l.t1;x.fillStyle='#7d8590';x.font='600 16px IBM Plex Mono, monospace';x.fillText('AUTOCAD COMMAND LINE',14,h-78);
  x.fillStyle='#e6edf3';x.font='500 20px IBM Plex Mono, monospace';x.fillText('Command: '+(sent?l.c:'…').slice(0,40),14,h-48);
  const done=SCR.filter(q=>T>=q.te).length;x.fillStyle='#22c55e';x.fillText(T>SCR[SCR.length-1].te?'Drawing done: '+SCR.length+' commands':'Sent '+SCR.filter(q=>T>=q.t1).length+' / '+SCR.length,14,h-16);
  x.fillStyle='#2a3140';x.fillRect(w-174,h-30,160,12);x.fillStyle='#22c55e';x.fillRect(w-174,h-30,160*done/SCR.length,12)}
start3D(()=>heroScene($('heroStage'),(o,u)=>{
  const tex=canvasTex(512,512,(x,w,h)=>{x.fillStyle='#0b2a52';x.fillRect(0,0,w,h);for(let i=0;i<=w;i+=16){x.strokeStyle=i%80?'#ffffff12':'#ffffff2e';x.lineWidth=i%80?1:1.5;x.beginPath();x.moveTo(i,0);x.lineTo(i,h);x.stroke();x.beginPath();x.moveTo(0,i);x.lineTo(w,i);x.stroke()}
    x.strokeStyle='#ffffff55';x.lineWidth=2;x.strokeRect(8,8,w-16,h-16);x.fillStyle='#ffffff20';x.fillRect(w-150,h-70,142,62);x.fillStyle='#ffffffaa';x.font='600 15px IBM Plex Mono, monospace';x.fillText('PLAN',w-138,h-44);x.font='500 12px IBM Plex Mono, monospace';x.fillText('SCALE 1:100',w-138,h-24)});
  const sheet=new THREE.Mesh(new THREE.PlaneGeometry(3.4,2.6),new THREE.MeshStandardMaterial({map:tex,roughness:.8}));sheet.rotation.x=-Math.PI/2;sheet.position.y=.008;o.add(sheet);
  const glowM=c=>new THREE.MeshBasicMaterial({color:c,toneMapped:false});
  u.ax=AX.map(([x1,y1,x2,y2])=>{const vx=x1===x2,m=new THREE.Mesh(new THREE.BoxGeometry(vx?.014:2.4,.004,vx?2.0:.014),glowM(0xf87171));m.position.set(vx?PX(x1):0,.016,vx?0:PZ(y1));m.userData.vx=vx;o.add(m);return m});
  u.cols=[];[0,5,10].forEach(y=>[0,4,8,12].forEach(x=>{const m=new THREE.Mesh(new THREE.BoxGeometry(.075,1,.075),new THREE.MeshStandardMaterial({color:0xe8f1ff,emissive:0x000000,roughness:.4}));m.geometry.translate(0,.5,0);m.position.set(PX(x),.012,PZ(y));o.add(m);u.cols.push(m)}));
  u.beams=BM.map(([x1,y1,x2,y2])=>{const vx=x1===x2,m=new THREE.Mesh(new THREE.BoxGeometry(vx?.05:2.4,.012,vx?2.0:.05),glowM(0x38bdf8));m.position.set(vx?PX(x1):0,.02,vx?0:PZ(y1));m.userData.vx=vx;o.add(m);return m});
  const dimTex=t=>canvasTex(256,96,(x,w,h)=>{x.fillStyle='#fbbf24';x.font='700 58px IBM Plex Mono, monospace';x.textAlign='center';x.fillText(t,w/2,66)});
  u.dims=[[0,4,'4.00',0],[4,8,'4.00',0],[8,12,'4.00',0],[0,5,'5.00',1],[5,10,'5.00',1]].map(([a,b,tx,v])=>{const g=new THREE.Group();o.add(g);
    const ln=new THREE.Mesh(new THREE.BoxGeometry(v?.01:(b-a)*.2,.003,v?(b-a)*.2:.01),glowM(0xfbbf24));g.add(ln);
    const lab=new THREE.Mesh(new THREE.PlaneGeometry(.34,.13),new THREE.MeshBasicMaterial({map:dimTex(tx),transparent:true,toneMapped:false,depthWrite:false}));lab.rotation.x=-Math.PI/2;if(v)lab.rotation.z=Math.PI/2;g.add(lab);
    if(v){g.position.set(PX(13.4),.018,PZ((a+b)/2));lab.position.set(.11,0,0)}else{g.position.set(PX((a+b)/2),.018,PZ(-1.4));lab.position.set(0,0,.1)}g.userData.v=v;return g});
  /* trazador: rieles, puente, carro y rayo */
  const rail=STD(0x9aa3ad,{metalness:.8,roughness:.3});[-1.42,1.42].forEach(z=>{const r=new THREE.Mesh(new THREE.BoxGeometry(3.6,.05,.06),rail);r.position.set(0,.03,z);o.add(r)});
  u.gan=new THREE.Group();o.add(u.gan);const br=new THREE.Mesh(new THREE.BoxGeometry(.045,.04,3.0),STD(0xc9d1da,{metalness:.7,roughness:.3}));br.position.y=.42;u.gan.add(br);
  [-1.42,1.42].forEach(z=>{const p=new THREE.Mesh(new THREE.BoxGeometry(.05,.4,.05),STD(0xc9d1da,{metalness:.7,roughness:.3}));p.position.set(0,.22,z);u.gan.add(p)});
  u.car=new THREE.Group();u.gan.add(u.car);const cb=new THREE.Mesh(new THREE.BoxGeometry(.12,.09,.12),STD(0xf59e0b,{roughness:.4}));cb.position.y=.4;u.car.add(cb);
  u.ray=new THREE.Mesh(new THREE.CylinderGeometry(.006,.006,.36,8),glowM(0xfff1c1));u.ray.position.y=.18;u.car.add(u.ray);
  u.pen=new THREE.Mesh(new THREE.SphereGeometry(.025,12,8),glowM(0xffffff));u.pen.position.y=.012;u.pen.add(glowSprite('#fbbf24',.45));u.car.add(u.pen);
  u.flash=glowSprite('#7dd3fc',.9);u.flash.position.y=.05;o.add(u.flash);
  /* mesa del script y cable que lleva cada orden al plano (en coordenadas de la sala) */
  const room=o.parent,inv=1/o.scale.x;
  const path=new THREE.CatmullRomCurve3([V(3.45,.05,-1.0),V(3.45,-.4,-1.0),V(3.3,-1.47,-.75),V(2.8,-1.47,-.2),V(2.42,-1.4,.1),V(2.42,-.4,.15),V(2.38,.04,.15),V(2.0,.05,.15)]);
  const cable=new THREE.Mesh(new THREE.TubeGeometry(path,90,.022,8,false),STD(0x1f2937,{roughness:.6}));room.add(cable);
  u.path=path;u.puls=[0,1,2].map(()=>{const m=new THREE.Mesh(new THREE.SphereGeometry(.04,12,8),glowM(0x4ade80));m.add(glowSprite('#22c55e',.5));m.visible=false;room.add(m);return m});
  callout(o,'Grid lines',V(PX(0),.03,PZ(10)),V(-.35,.35,0),'#f87171');callout(o,'Columns',V(PX(12),.3,PZ(10)),V(.25,.45,-.1),'#e8f1ff');callout(o,'Beams',V(PX(6),.03,PZ(5)),V(0,.55,-.2),'#38bdf8');
  callout(o,'Dimensions',V(PX(2),.03,PZ(-1.4)),V(-.4,.3,.25),'#fbbf24');
  /* la IA de TrazaCAD: un núcleo que escribe el script, en lugar de una persona */
  const CP=V(3.02,.2,.42);u.core=new THREE.Group();u.core.position.copy(CP);room.add(u.core);
  u.coreIn=new THREE.Mesh(new THREE.IcosahedronGeometry(.13,1),new THREE.MeshBasicMaterial({color:0x4ade80,toneMapped:false}));u.core.add(u.coreIn);u.core.add(glowSprite('#22c55e',1.1));
  u.coreW=new THREE.Mesh(new THREE.IcosahedronGeometry(.21,1),new THREE.MeshBasicMaterial({color:0x86efac,wireframe:true,transparent:true,opacity:.5,toneMapped:false}));u.core.add(u.coreW);
  u.rings=[0,1].map(k=>{const r=new THREE.Mesh(new THREE.TorusGeometry(.3+k*.08,.008,8,80),new THREE.MeshBasicMaterial({color:k?0x38bdf8:0x4ade80,toneMapped:false,transparent:true,opacity:.8}));r.rotation.x=Math.PI/2+(k?.5:-.3);u.core.add(r);return r});
  const base=new THREE.Mesh(new THREE.CylinderGeometry(.16,.22,.06,32),STD(0x2b3038,{metalness:.7,roughness:.3}));base.position.set(CP.x,-1.47,CP.z);room.add(base);
  const beam=new THREE.Mesh(new THREE.CylinderGeometry(.02,.02,1.55,8),new THREE.MeshBasicMaterial({color:0x4ade80,transparent:true,opacity:.25,toneMapped:false}));beam.position.set(CP.x,-.65,CP.z);room.add(beam);
  const scr=V(3.7,1.05,-1.05).add(V(Math.sin(-.38),0,Math.cos(-.38)).multiplyScalar(.05));u.stream=new THREE.CatmullRomCurve3([CP.clone(),V((CP.x+scr.x)/2,.95,(CP.z+scr.z)/2),scr]);
  u.bits=Array.from({length:14},(_,k)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(.035,.035,.035),new THREE.MeshBasicMaterial({color:k%3?0x86efac:0x7dd3fc,toneMapped:false}));m.userData.o=k/14;room.add(m);return m});
  callout(room,'TrazaCAD\'s AI writes the script',CP.clone().add(V(0,.32,0)),V(-.45,.42,.2),'#4ade80');callout(room,'Each command travels to the plan',V(3.0,-1.45,-.25),V(.4,.55,.5),'#4ade80');
},(u,t,sp)=>{const T=RM?LOOP-1:(t+TOFF)%LOOP;
  const P=(k,i)=>SCR.find(l=>l.k===k&&(i===undefined||l.i===i));
  let pen=null;const act=l=>clp((T-l.ta)/(l.te-l.ta));
  const fresh=(m,l,base)=>{const g=clp(1-(T-l.te)/1.2);m.material.color.set(base).lerp(new THREE.Color(0xffffff),T>=l.ta?g*.7:0)};
  AX.forEach(([x1,y1,x2,y2],i)=>{const l=P('ax',i),v=act(l),m=u.ax[i];m.visible=v>0;const vx=m.userData.vx;
    if(vx){m.scale.z=Math.max(.001,v);m.position.z=PZ(y1)-(1-0)*v*1.0+ (1-v)*0}else{m.scale.x=Math.max(.001,v);m.position.x=PX(x1)+v*1.2}
    if(vx)m.position.z=PZ(y1)-v*1.0;fresh(m,l,0xf87171);if(v>0&&v<1)pen=vx?[PX(x1),PZ(y1)-v*2]:[PX(x1)+v*2.4,PZ(y1)]});
  const c1=P('col1'),ar=P('arr'),ex=P('ext');const eh=ease(act(ex));
  u.cols.forEach((m,i)=>{let v=i===0?act(c1):clp((T-ar.ta-(i-1)*.1)/.25);m.visible=v>0;m.scale.set(.4+.6*ease(v),.03+eh*.6,.4+.6*ease(v));
    const g=i===0?clp(1-(T-c1.te)/1):clp(1-(T-ar.ta-(i-1)*.1-.25)/1);m.material.emissive.setRGB(.2*g,.5*g,.9*g)});
  if(T>=c1.ta&&T<c1.te)pen=[u.cols[0].position.x,u.cols[0].position.z];
  if(T>=ar.ta&&T<ar.te){const k=Math.min(11,1+Math.floor((T-ar.ta)/.1));pen=[u.cols[k].position.x,u.cols[k].position.z]}
  const pe=P('per');const pv=act(pe)*4;
  BM.forEach(([x1,y1,x2,y2],i)=>{const m=u.beams[i],vx=m.userData.vx;let v=0,l=null,rev=false;
    const pi=PER.findIndex(q=>q[4]===i);if(pi>=0){v=clp(pv-pi);l=pe;rev=PER[pi][0]>PER[pi][2]||PER[pi][1]>PER[pi][3]}else{l=P('bm',i);v=act(l)}
    m.visible=v>0;if(vx){m.scale.z=Math.max(.001,v);m.position.z=rev?PZ(10)+v*1.0:PZ(0)-v*1.0;if(v>0&&v<1)pen=[PX(x1),rev?PZ(10)+v*2:PZ(0)-v*2]}
    else{m.scale.x=Math.max(.001,v);m.position.x=rev?PX(12)-v*1.2:PX(0)+v*1.2;if(v>0&&v<1)pen=[rev?PX(12)-v*2.4:PX(0)+v*2.4,PZ(y1)]}
    m.position.y=.02+eh*.6;fresh(m,l,0x38bdf8)});
  const dl=[P('dim',0),P('dim',1),P('dim',2),P('dim',3)],dmap=[0,1,1,2,3];
  u.dims.forEach((g,i)=>{const l=dl[dmap[i]],v=ease(act(l));g.visible=v>0;g.scale.setScalar(Math.max(.001,v))});
  const zm=P('zoom'),zv=act(zm);u.flash.visible=zv>0&&zv<1;if(u.flash.visible){u.flash.position.set(-1.7+zv*3.4,.06,0);u.flash.scale.set(1.2,3.2,1)}
  /* trazador */
  const tgt=pen||[1.75,-1.0];u.gan.position.x+=(tgt[0]-u.gan.position.x)*(pen?.5:.06);u.car.position.z+=(tgt[1]-u.car.position.z)*(pen?.5:.06);u.ray.visible=u.pen.visible=!!pen;
  /* núcleo de IA: brilla y manda datos a la pantalla mientras escribe */
  if(u.core){const typing=SCR.some(l=>T>=l.t0&&T<l.t1),glow=typing?1:.45;u.core.position.y=.2+Math.sin(t*1.6)*.04;u.coreW.rotation.y=t*.6;u.coreW.rotation.x=t*.35;u.coreIn.rotation.y=-t*.9;u.rings[0].rotation.z=t*1.2;u.rings[1].rotation.z=-t*.9;
    u.coreIn.scale.setScalar(.9+.15*glow+.05*Math.sin(t*9));u.bits.forEach(b=>{b.visible=typing&&!RM;if(b.visible){const v=(b.userData.o+t*.9)%1;b.position.copy(u.stream.getPointAt(v));b.rotation.set(t*3,t*2,0)}})}
  /* pulsos por el cable */
  let k=0;u.puls.forEach(p=>p.visible=false);SCR.forEach(l=>{if(T>=l.t1&&T<l.ta&&k<3){const p=u.puls[k++];p.visible=true;p.position.copy(u.path.getPointAt(clp((T-l.t1)/(l.ta-l.t1))))}});
},{world:{sky:['#e7e4dc','#e7e4dc']},spin:0,par:.4,shadowBox:7,room:{wall:0xe3e0d8,tw:4.4,td:3.4,plant:[-2.0,0,-1.25],winX:-1.4},screens:[{kind:'monitor',px:[640,400],w:1.75,neck:.5,pos:[3.7,0,-1.05],ry:-.38,draw:drawCode,table:1.5,tw:2.1,td:.9}],scale:1.15,cam:[.9,3.4,5.6],look:[.9,.1,-.2],noPed:true,fitW:8.6,narrow:{fitW:6.6,cam:[1.6,4,5.2],look:[1.4,0,-.3]}}));

/* ---------- la idea, con calma ---------- */
{idea($('idea'),[
 ['A drawing is just coordinates','Every line in a drawing goes from one point to another, and every point has an X and a Y coordinate. If I know the dimensions, I can work out all those coordinates without drawing anything.'],
 ['CAD programs accept written commands','A script file (<b>.scr</b>) is a list of commands, one after another, as if I were typing them. When you run it with the SCRIPT command, the program replays them and draws everything by itself.'],
 ['The dimensions are in charge','The length, width and number of bays give the grid line positions; from those come the columns at each intersection and the dimensions between grid lines. It is a <b>parametric</b> drawing: change one number and everything is recalculated.'],
 ['Organized from the start','The script switches layers before each group of elements, so the drawing comes out organized without moving anything afterwards.'],
 ['Repeatable, no typos','Drawing a repetitive plan by hand makes it easy to get a dimension wrong. With the script, the same input always gives the same drawing.']],
 [['Draw in seconds','Go from a few dimensions to a full plan in one step.'],['Change without redrawing','Edit one number and generate the drawing again.'],['Tidy drawings','Separate layers for grid lines, beams, columns and dimensions.'],['Zero typing mistakes','The coordinates come from the dimensions, not from copying by hand.']],'Tap the grid and see the command');
const F=$('ideaF');F.classList.add('fx');F.innerHTML=`<p class="note" style="margin:0 0 8px">Tap points on the grid to draw a polyline. The command the script would write shows up below.</p><svg id="tg" viewBox="0 0 400 260" role="img" aria-label="Coordinate grid for drawing a line" style="touch-action:none;cursor:crosshair"></svg><div class="irow"><button class="btn sm" id="tgU">Undo point</button><button class="btn sm" id="tgC">Clear</button><button class="btn sm" id="tgR">Example: a frame</button></div><pre class="code" id="tgO"></pre><p class="note" id="tgN"></p>`;
const sv=$('tg'),S=36,OX=34,OY=224,NX=10,NY=6;for(let i=0;i<=NX;i++){svgEl('line',{x1:OX+i*S,x2:OX+i*S,y1:OY,y2:OY-NY*S,style:'stroke:var(--line)'},sv);svgText(sv,OX+i*S,OY+16,i,{'text-anchor':'middle','font-size':10.5,style:'fill:var(--mut)'})}
for(let j=0;j<=NY;j++){svgEl('line',{x1:OX,x2:OX+NX*S,y1:OY-j*S,y2:OY-j*S,style:'stroke:var(--line)'},sv);svgText(sv,OX-8,OY-j*S+4,j,{'text-anchor':'end','font-size':10.5,style:'fill:var(--mut)'})}
svgText(sv,OX+NX*S,OY+32,'X (m)',{'text-anchor':'end','font-size':11,style:'fill:var(--mut)'});
const pl=svgEl('polyline',{style:'fill:none;stroke:var(--acc);stroke-width:3;stroke-linejoin:round'},sv),dg=svgEl('g',{},sv);let pts=[[1,0],[1,4],[6,4],[6,0]];
const draw=()=>{pl.setAttribute('points',pts.map(([x,y])=>`${OX+x*S},${OY-y*S}`).join(' '));dg.innerHTML='';pts.forEach(([x,y])=>svgEl('circle',{cx:OX+x*S,cy:OY-y*S,r:5,style:'fill:var(--acc)'},dg));
  $('tgO').textContent=pts.length<2?'Tap at least two points.':'-LAYER M AXES\n\nLINE '+pts.map(([x,y])=>`${x},${y}`).join(' ')+'\n';$('tgN').textContent=pts.length<2?'':`The first line creates the AXES layer and makes it current. LINE takes the ${pts.length} points in order, and the empty line at the end is like pressing Enter to finish.`};
sv.addEventListener('pointerdown',e=>{const p=sv.createSVGPoint();p.x=e.clientX;p.y=e.clientY;const q=p.matrixTransform(sv.getScreenCTM().inverse());const x=Math.round((q.x-OX)/S),y=Math.round((OY-q.y)/S);if(x<0||x>NX||y<0||y>NY)return;pts.push([x,y]);draw()});
$('tgU').addEventListener('click',()=>{pts.pop();draw()});$('tgC').addEventListener('click',()=>{pts=[];draw()});$('tgR').addEventListener('click',()=>{pts=[[1,0],[1,4],[6,4],[6,0]];draw()});draw();
}
