const Q=new URLSearchParams(location.search),REC=Q.has('render')||Q.has('rec'),W=1080,H=1350,D=REC?1:Math.min(devicePixelRatio||1,1.5),LOOP=10,TAU=Math.PI*2;
const cv=document.getElementById('cv');cv.width=W*D;cv.height=H*D;cv.style.width=W+'px';cv.style.height=H+'px';const X=cv.getContext('2d');
const fit=()=>{const s=Math.min(innerWidth/W,innerHeight/H);cv.style.transform=`translate(-50%,-50%) scale(${s})`};fit();addEventListener('resize',fit);
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),lerp=(a,b,k)=>a+(b-a)*k,ss=k=>{k=clamp(k);return k*k*k*(k*(k*6-15)+10)};
const ex=k=>{k=clamp(k);return k>=1?1:1-Math.pow(2,-10*k)},eio=k=>{k=clamp(k);return k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2};
const bump=(t,a,d)=>Math.sin(clamp((t-a)/d)*Math.PI);
const ICONS={"adjustments-horizontal": ["M12 6a2 2 0 1 0 4 0a2 2 0 1 0 -4 0", "M4 6l8 0", "M16 6l4 0", "M6 12a2 2 0 1 0 4 0a2 2 0 1 0 -4 0", "M4 12l2 0", "M10 12l10 0", "M15 18a2 2 0 1 0 4 0a2 2 0 1 0 -4 0", "M4 18l11 0", "M19 18l1 0"], "plus": ["M12 5l0 14", "M5 12l14 0"], "chev-left": ["M15 6l-6 6l6 6"], "chev-right": ["M9 6l6 6l-6 6"]};const IP={};for(const k in ICONS)IP[k]=ICONS[k].map(d=>new Path2D(d));
function icon(n,x,y,s,col,lw=1.8){X.save();X.translate(x-s/2,y-s/2);X.scale(s/24,s/24);X.strokeStyle=col;X.lineWidth=lw*24/s;X.lineCap='round';X.lineJoin='round';IP[n].forEach(p=>X.stroke(p));X.restore()}
function path(x,y,w,h,r){X.beginPath();X.roundRect(x,y,w,h,Math.max(0,Math.min(r,w/2,h/2)))}
function txt(s,x,y,f,c,al='left',ls=0){X.font=f;X.fillStyle=c;X.textAlign=al;X.textBaseline='alphabetic';const v=ls+'px';if(X.letterSpacing!==v)X.letterSpacing=v;X.fillText(s,x,y)}
function tw(s,f,ls=0){X.font=f;const v=ls+'px';if(X.letterSpacing!==v)X.letterSpacing=v;return X.measureText(s).width}
const BGC='#e4e7ec',DK='rgba(148,158,178,.62)',LT='rgba(255,255,255,.95)',INK='#49505c',MUT='#8f97a5',FNT='#b3b9c4',ACC='#ff7440';
// ---- neumorphic primitives ----
function raised(x,y,w,h,r,d,press=0){const dd=d*(1-press*.85);X.save();path(x,y,w,h,r);X.fillStyle=BGC;
  X.shadowColor=LT;X.shadowBlur=dd*2;X.shadowOffsetX=-dd;X.shadowOffsetY=-dd;X.fill();X.shadowColor=DK;X.shadowOffsetX=dd;X.shadowOffsetY=dd;X.fill();X.restore();
  X.save();path(x,y,w,h,r);const g=X.createLinearGradient(x,y,x+w,y+h);g.addColorStop(0,press>0?`rgba(214,219,227,${press})`:'rgba(255,255,255,.55)');g.addColorStop(1,press>0?'rgba(240,242,246,0)':'rgba(205,211,221,.35)');X.fillStyle=g;X.fill();
  path(x+.5,y+.5,w-1,h-1,r);const b=X.createLinearGradient(x,y,x+w,y+h);b.addColorStop(0,'rgba(255,255,255,.9)');b.addColorStop(1,'rgba(255,255,255,0)');X.strokeStyle=b;X.lineWidth=1;X.stroke();X.restore()}
function inset(x,y,w,h,r,d){X.save();path(x,y,w,h,r);X.fillStyle='#dfe2e8';X.fill();X.clip();
  X.beginPath();X.rect(x-200,y-200,w+400,h+400);X.roundRect(x,y,w,h,Math.min(r,w/2,h/2));
  X.fillStyle='#e4e7ec';X.shadowColor='rgba(140,150,170,.6)';X.shadowBlur=d*2;X.shadowOffsetX=d*.9;X.shadowOffsetY=d*.9;X.fill('evenodd');
  X.shadowColor='rgba(255,255,255,.95)';X.shadowOffsetX=-d*.8;X.shadowOffsetY=-d*.8;X.fill('evenodd');X.restore();
  X.save();path(x+.5,y+.5,w-1,h-1,r);const b=X.createLinearGradient(x,y,x+w,y+h);b.addColorStop(0,'rgba(160,168,184,.25)');b.addColorStop(1,'rgba(255,255,255,.9)');X.strokeStyle=b;X.lineWidth=1;X.stroke();X.restore()}
function emboss(s,x,y,f,al='left',ls=0,a=1){X.save();X.globalAlpha*=a;X.font=f;X.textAlign=al;X.textBaseline='alphabetic';const v=ls+'px';if(X.letterSpacing!==v)X.letterSpacing=v;
  X.fillStyle=BGC;X.shadowColor='rgba(140,150,170,.7)';X.shadowBlur=8;X.shadowOffsetX=5;X.shadowOffsetY=5;X.fillText(s,x,y);X.shadowColor='rgba(255,255,255,1)';X.shadowOffsetX=-4;X.shadowOffsetY=-4;X.fillText(s,x,y);
  X.shadowColor='transparent';const g=X.createLinearGradient(0,y-150,0,y);g.addColorStop(0,'#f2f4f7');g.addColorStop(1,'#dde1e7');X.fillStyle=g;X.fillText(s,x,y);X.restore()}
// ---- data ----
const EV={3:1,7:2,9:1,11:1,14:2,16:1,18:3,21:1,22:1,23:2,25:1,26:1,28:1,30:1,31:1};
const WD=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
const PV={25:['18:00','Christmas dinner','Home'],23:['09:00','Flight to Tbilisi','3h'],27:null,31:['23:30','New Year’s Eve','Rooftop']};
const MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
const BASE_Y=2026,BASE_M=11; // the month the loop plays
let WS=1,WOPEN=false; // WS: first day of the week (1 = Monday, 0 = Sunday); WOPEN: settings panel open
// one month: its length, the column of its 1st (depends on WS), grid rows, the previous month's length, its events and previews
function monthData(y,mo){const days=new Date(y,mo+1,0).getDate(),off=(new Date(y,mo,1).getDay()-WS+7)%7,base=y===BASE_Y&&mo===BASE_M;
  return{y,mo,days,off,rows:Math.ceil((off+days)/7),pd:new Date(y,mo,0).getDate(),ev:base?EV:{},pv:base?PV:{},name:MONTHS[mo]+' '+y}}
let CM=monthData(BASE_Y,BASE_M);
// ---- layout ----
const CW=760,CX=(W-CW)/2,P=56,TW=CW-P*2,COLW=TW/7,ROWH=84,TRH=152;
const HW=376+TRH+32+92+P;
const TA=1.2,TB=2.7,TM=4.2,TC=5.9,TD=7.3,TWK=8.5;
const monK=t=>t<TWK?eio((t-TM-.05)/1.05):1-eio((t-TWK-.05)/1.0);
const SEL=[[0,25],[TA,23],[TB,27],[TC,31],[TD,25]];
const SEG={w:400,h:68};
// m: 0 = week, 1 = month; wk: the grid row of the selected week; R: grid rows of the month
function geoM(m,wk,R){const HM=HW+(R-1)*ROWH,h=lerp(HW,HM,m),y=(H-h)/2,ty=y+376,th=TRH+(R-1)*ROWH*m;return{m,wk,h,y,ty,th}}
function rowY(r,g){return g.ty+92+ROWH*(r-g.wk*(1-g.m))}
function cellC(d,g){const i=CM.off+d-1,r=Math.floor(i/7),c=i%7;return{x:CX+P+c*COLW+COLW/2,y:rowY(r,g),r,c}}
function rowA(r,g){const dist=Math.abs(r-g.wk);if(dist<.5)return 1;return ss((g.m-.15-(Math.min(Math.max(dist,1),3)-1)*.12)/.5)}
function wkOf(d){return Math.floor((CM.off+d-1)/7)}
function xfade(a,b,k,x,y,f,c,al,ls,d){if(k<=0||a===b||k>=1){txt(k<=0?a:b,x,y,f,c,al,ls);return}
  const ko=clamp(k/.32),ki=clamp((k-.3)/.6);X.save();X.globalAlpha=1-ss(ko);txt(a,x,y-d*eio(ko),f,c,al,ls);X.globalAlpha=ss(ki);txt(b,x,y+d*(1-eio(ki)),f,c,al,ls);X.restore()}
function rollE(a,b,k,x,y,f,ls){xfade(a,b,k,x,y,f,'#2f343c','left',ls,26)}
function roll(a,b,k,x,y,f,c,al,ls=0){xfade(a,b,k,x,y,f,c,al,ls,12)}

// ---- state: the loop timeline, or what the user did (both are functions of time) ----
function loopState(t){let sp=25,sq=25,sa=-9;SEL.forEach(([a,d])=>{if(t>=a){sq=sp;sp=d;sa=a}});const sk=sa<0?1:ex((t-sa)/.65);
  return{m:monK(t),wk:lerp(wkOf(sq),wkOf(sp),sk),sq,sp,sa,sk,dk:sa<0?1:clamp((t-sa)/.9),pr:Math.max(bump(t,TM-.05,.32),bump(t,TWK-.05,.32))}}
// user: MS = mode ramp (from -> to, started at .at), DS = day change (from -> to, started at .at); at=-99 means "settled"
let MS={from:0,to:0,at:-99},DS={from:25,to:25,at:-99},USER=false,DRAG=false;
function userState(u){const sa=DS.at,sk=sa<0?1:ex((u-sa)/.65);
  return{m:lerp(MS.from,MS.to,eio((u-MS.at)/1.05)),wk:lerp(wkOf(DS.from),wkOf(DS.to),sk),sq:DS.from,sp:DS.to,sa,sk,dk:sa<0?1:clamp((u-sa)/.9),pr:bump(u,MS.at-.05,.32)}}
let LS=loopState(0),LG=geoM(LS.m,LS.wk,CM.rows);
// ---- user events: the + button opens a form and adds the event to the selected day ----
const UE={};
let PLUS_AT=-99;
// events are kept in this browser (localStorage); the render mode (?rec) never reads or writes them
const STORE='soft-calendar-events';
if(!REC){try{Object.assign(UE,JSON.parse(localStorage.getItem(STORE)||'{}'))}catch(e){}}
function saveEvents(){if(REC)return;try{localStorage.setItem(STORE,JSON.stringify(UE))}catch(e){}}
const dayKey=d=>CM.y+'-'+CM.mo+'-'+d;
const userEv=d=>UE[dayKey(d)]||[];
const evCount=d=>(CM.ev[d]||0)+userEv(d).length;
const pvOf=d=>{const u=userEv(d);return u.length?u[u.length-1]:CM.pv[d]};
const EF=document.getElementById('ef'),EFF=document.getElementById('ef-form');
let FK=null; // day key the open form will add to
function addEvent(){enterUser();FK=dayKey(DS.to);EF.hidden=false;EFF.reset();EFF.elements.title.focus()}
function closeForm(){EF.hidden=true;FK=null}
EFF.addEventListener('submit',e=>{e.preventDefault();const f=EFF.elements,title=f.title.value.trim();if(!title||FK===null){f.title.focus();return}
  const m=/^([01]?\d|2[0-3]):([0-5]\d)$/.exec(f.time.value.trim()),time=m?m[1].padStart(2,'0')+':'+m[2]:'--:--';
  (UE[FK]=UE[FK]||[]).push([time,title,f.place.value.trim()]);saveEvents();PLUS_AT=nowU();closeForm()});
EFF.addEventListener('keydown',e=>{if(e.key==='Escape')closeForm()});
document.getElementById('ef-cancel').addEventListener('click',closeForm);
EF.addEventListener('pointerdown',e=>{if(e.target===EF)closeForm()});

function cellAt(x,y,g){ // day number under a point, 0 if none (only cells that are visible enough)
  for(let i=0;i<CM.rows*7;i++){const d=i-CM.off+1;if(d<1||d>CM.days)continue;const r=Math.floor(i/7),c=i%7;
    if(rowA(r,g)<=.5)continue;const cx=CX+P+c*COLW+COLW/2,cy=rowY(r,g);
    if(Math.abs(x-cx)<COLW/2&&Math.abs(y-cy)<ROWH/2)return d}
  return 0}
// month name with its two arrows, placed at the right of the header
function navBox(g){const hy=g.y+316,by=hy-34,R=CX+CW-P,lx=R-26,left=lx-tw(CM.name,'400 22px GS');
  return{lx,by,px:left-18,nx:R-9,iy:by-7,tx:left-18-14-84}}
function navHit(x,y,g){const n=navBox(g);if(Math.abs(y-n.iy)>20)return 0;if(Math.abs(x-n.px)<20)return -1;if(Math.abs(x-n.nx)<20)return 1;return 0}
function todayHit(x,y,g){const n=navBox(g);return x>=n.tx&&x<=n.tx+84&&Math.abs(y-n.iy)<=18}
function wdName(d){return WD[(new Date(CM.y,CM.mo,d).getDay()+6)%7]}
function panelBox(g){return{x:CX+CW-P-180,y:g.y+P+80,w:180,h:64}}
function setWeekStart(s){if(WS===s)return;WS=s;CM=monthData(CM.y,CM.mo)}

function frame(ms){const useU=USER&&!REC;const t=((ms/1000)%LOOP+LOOP)%LOOP,tt=useU?ms/1000:t;
  X.setTransform(D,0,0,D,0,0);X.globalAlpha=1;X.fillStyle=BGC;X.fillRect(0,0,W,H);
  const S=useU?userState(tt):loopState(t);LS=S;
  const g=geoM(S.m,S.wk,CM.rows);LG=g;const m=S.m;
  const {sq,sp,sa,sk,dk}=S;
  // card
  raised(CX,g.y,CW,g.h,72,30);
  // segmented (inset track + raised thumb)
  const sx=CX+P,sy=g.y+P;inset(sx,sy,SEG.w,SEG.h,34,8);
  const thx=lerp(sx+6,sx+SEG.w/2,m);raised(thx,sy+6,SEG.w/2-6,SEG.h-12,28,6,S.pr*.6);
  txt('Week',sx+SEG.w/4+3,sy+42,'500 22px GS',`rgba(73,80,92,${(1-.55*m).toFixed(3)})`,'center');txt('Month',sx+SEG.w*.75-3,sy+42,'500 22px GS',`rgba(73,80,92,${(.45+.55*m).toFixed(3)})`,'center');
  // round button
  const bx=CX+CW-P-34,by0=sy+34;X.save();raised(bx-34,by0-34,68,68,34,7,WOPEN?1:0);X.restore();icon('adjustments-horizontal',bx,by0,24,MUT,1.8);
  // header
  const hy=g.y+316;rollE(String(sq),String(sp),dk,CX+P-8,hy,'300 180px GS',-8);
  roll(wdName(sq),wdName(sp),dk,CX+CW-P,hy-72,'500 32px GS',INK,'right',-.6);
  const nv=navBox(g);txt(CM.name,nv.lx,nv.by,'400 22px GS',MUT,'right');icon('chev-left',nv.px,nv.iy,18,MUT,1.8);icon('chev-right',nv.nx,nv.iy,18,MUT,1.8);
  raised(nv.tx,nv.iy-18,84,36,18,5);txt('Today',nv.tx+42,nv.iy+6,'500 18px GS',INK,'center');
  // track
  inset(CX+P,g.ty,TW,g.th,44,12);
  const LET=['M','T','W','T','F','S','S'],sh=WS===1?0:6;
  for(let i=0;i<7;i++){const wd=(i+sh)%7;txt(LET[wd],CX+P+i*COLW+COLW/2,g.ty+44,'500 15px GM',wd>4?ACC:FNT,'center',1.2)}
  X.save();X.beginPath();X.rect(CX+P,g.ty+54,TW,g.th-56);X.clip();
  const A=cellC(sq,g),B=cellC(sp,g),px=lerp(A.x,B.x,sk),py=lerp(A.y,B.y,sk);const sq2=Math.sin(Math.PI*sk)*(sa>0?1:0);
  raised(px-34-sq2*6,py-30.5+sq2*2,68+sq2*12,72-sq2*4,22,8);
  for(let i=0;i<CM.rows*7;i++){const d=i-CM.off+1,inM=d>=1&&d<=CM.days,r=Math.floor(i/7),c=i%7,label=inM?d:(d<1?CM.pd+d:d-CM.days);const x=CX+P+c*COLW+COLW/2,y=rowY(r,g);
    const a=rowA(r,g);if(a<=.01)continue;
    const on=Math.max(0,1-Math.abs(px-x)/40-Math.abs(py-y)/50);
    X.save();X.globalAlpha=a;
    const onc=ss((on-.35)/.4);txt(String(label),x,y+6,'500 28px GS',!inM?FNT:INK,'center',-.4);
    if(onc>.01){X.save();X.globalAlpha=a*onc;txt(String(label),x,y+6,'500 28px GS',ACC,'center',-.4);X.restore()}
    // event lights: tiny inset holes, lit with accent glow
    if(inM){const n=evCount(d);const slots=n?Math.min(3,n):0;for(let j=0;j<slots;j++){const lx=x+(j-(slots-1)/2)*10,ly=y+22;X.beginPath();X.arc(lx,ly,3.2,0,TAU);X.fillStyle='#cfd4dc';X.fill();
        X.save();X.shadowColor='rgba(255,116,64,.8)';X.shadowBlur=6;X.beginPath();X.arc(lx,ly,2.2,0,TAU);X.fillStyle=on>.5?ACC:'rgba(255,116,64,.6)';X.fill();X.restore()}}

    X.restore()}
  X.restore();
  // preview well + plus button
  const pyw=g.ty+g.th+32,pw=TW-92-20;inset(CX+P,pyw,pw,92,30,9);
  const pa=pvOf(sq),pb=pvOf(sp);const pv=(o,aa,dy)=>{if(aa<=.01)return;X.save();X.globalAlpha=aa;X.translate(0,dy);if(o){X.save();X.shadowColor='rgba(255,116,64,.7)';X.shadowBlur=8;X.fillStyle=ACC;path(CX+P+26,pyw+30,4,32,2);X.fill();X.restore();
      txt(o[0],CX+P+46,pyw+53,'500 18px GM',MUT,'left',.4);const t1=CX+P+46+tw(o[0],'500 18px GM',.4)+16;txt(o[1],t1,pyw+53,'500 22px GS',INK,'left',-.2);txt(o[2],t1+tw(o[1],'500 22px GS',-.2)+12,pyw+53,'400 18px GS',FNT)}
    else txt('Nothing planned',CX+P+30,pyw+53,'400 22px GS',MUT);X.restore()};
  X.save();path(CX+P,pyw,pw,92,30);X.clip();if(sa<0||sq===sp)pv(pb,1,0);else{const k=clamp((tt-sa)/.75);pv(pa,1-ss(k/.4),-ss(k/.4)*10);pv(pb,ex((k-.25)/.6),(1-ex((k-.25)/.6))*12)}X.restore();
  const plx=CX+CW-P-46,ply=pyw+46;raised(plx-46,ply-46,92,92,46,10,useU?bump(tt,PLUS_AT,.25)*.6:0);icon('plus',plx,ply,30,ACC,2.4);
  // week-start settings panel (opened by the round button at the top right)
  if(WOPEN){const b=panelBox(g);raised(b.x,b.y,b.w,b.h,32,8);inset(b.x+10,b.y+10,b.w-20,b.h-20,22,5);
    raised(b.x+14+(WS===1?0:80),b.y+14,72,b.h-28,18,5);
    txt('Mon',b.x+50,b.y+38,'500 18px GS',WS===1?INK:MUT,'center');txt('Sun',b.x+130,b.y+38,'500 18px GS',WS===0?INK:MUT,'center')}
}
window.__frame=frame;

// ---- user input: click or drag the days, click Week | Month, arrows to change month; Space returns to the self-playing loop ----
let T0=performance.now();
const nowU=()=>(performance.now()-T0)/1000;
const pt=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*H]};
function enterUser(){if(USER)return;USER=true;MS={from:LS.m,to:LS.m,at:-99};DS={from:LS.sp,to:LS.sp,at:-99}}
function setMode(v){if(MS.to===v)return;MS={from:LS.m,to:v,at:nowU()}}
function setDay(d){if(d===DS.to)return;DS={from:DS.to,to:d,at:nowU()}}
function shiftMonth(dir){let y=CM.y,mo=CM.mo+dir;if(mo<0){mo=11;y--}if(mo>11){mo=0;y++}
  CM=monthData(y,mo);const d=Math.min(DS.to,CM.days);DS={from:d,to:d,at:-99}}
// jump to the real today: its month, and its day with the puck sliding to it
function goToday(){const n=new Date(),y=n.getFullYear(),mo=n.getMonth(),d=n.getDate();
  if(y!==CM.y||mo!==CM.mo)CM=monthData(y,mo);
  DS={from:Math.min(DS.to,CM.days),to:d,at:nowU()}}
cv.addEventListener('pointerdown',e=>{if(REC)return;enterUser();const[x,y]=pt(e);
  const pb=panelBox(LG);
  if(WOPEN&&x>=pb.x&&x<=pb.x+pb.w&&y>=pb.y&&y<=pb.y+pb.h){setWeekStart(x<pb.x+pb.w/2?1:0);return}
  const bx=CX+CW-P-34,by0=LG.y+P+34;
  if(Math.abs(x-bx)<=34&&Math.abs(y-by0)<=34){WOPEN=!WOPEN;return}
  WOPEN=false;
  const sx=CX+P,sy=LG.y+P;
  if(x>=sx&&x<=sx+SEG.w&&y>=sy&&y<=sy+SEG.h){setMode(x<sx+SEG.w/2?0:1);return}
  if(todayHit(x,y,LG)){goToday();return}
  const nv=navHit(x,y,LG);if(nv){shiftMonth(nv);return}
  const pyw=LG.ty+LG.th+32,plx=CX+CW-P-46,ply=pyw+46;if(Math.hypot(x-plx,y-ply)<=46){addEvent();return}
  const d=cellAt(x,y,LG);if(d){setDay(d);DRAG=true}});
addEventListener('pointermove',e=>{if(REC)return;const[x,y]=pt(e);
  if(DRAG&&USER){const d=cellAt(x,y,LG);if(d)setDay(d)}});
addEventListener('pointerup',()=>{DRAG=false});addEventListener('pointercancel',()=>{DRAG=false});
addEventListener('keydown',e=>{if(!EF.hidden)return;
  if(e.code==='Space'){e.preventDefault();USER=false;DRAG=false;CM=monthData(BASE_Y,BASE_M);T0=performance.now()}
  else if(USER&&(e.code==='ArrowLeft'||e.code==='ArrowRight')){shiftMonth(e.code==='ArrowLeft'?-1:1)}
  else if(e.code==='KeyT'){enterUser();goToday()}});

const loop=()=>{frame(performance.now()-T0);requestAnimationFrame(loop)};
window.__render=t=>frame(t*1000);window.__ready=Promise.all(['300 180px GS','500 28px GS','400 22px GS','500 18px GM'].map(f=>document.fonts.load(f))).then(()=>{frame(0);window.ready=true;if(!REC)requestAnimationFrame(loop);return true});
