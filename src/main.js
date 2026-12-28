// The page: fits the canvas to the window, keeps the user's events in this browser, and shows the "New event" form.
// The calendar itself is in calendar.js.
import { createCalendar } from './calendar.js';

const Q=new URLSearchParams(location.search),REC=Q.has('render')||Q.has('rec'),W=1080,H=1350;
const cv=document.getElementById('cv');
const fit=()=>{const s=Math.min(innerWidth/W,innerHeight/H);cv.style.transform=`translate(-50%,-50%) scale(${s})`};fit();addEventListener('resize',fit);

// ---- events are saved in localStorage (key soft-calendar-events); the render mode (?rec) never reads or writes them ----
const STORE='soft-calendar-events';
function loadEvents(){if(REC)return{};try{return JSON.parse(localStorage.getItem(STORE)||'{}')}catch(e){return{}}}
function saveEvents(events){if(REC)return;try{localStorage.setItem(STORE,JSON.stringify(events))}catch(e){}}

// ---- the "New event" form ----
const EF=document.getElementById('ef'),EFF=document.getElementById('ef-form');
let FORM_DAY=null; // the day the open form adds to: {y, mo, d}
function openForm(day){FORM_DAY=day;EF.hidden=false;EFF.reset();EFF.elements.title.focus()}
function closeForm(){EF.hidden=true;FORM_DAY=null}
EFF.addEventListener('submit',e=>{e.preventDefault();const f=EFF.elements,title=f.title.value.trim();if(!title||FORM_DAY===null){f.title.focus();return}
  const m=/^([01]?\d|2[0-3]):([0-5]\d)$/.exec(f.time.value.trim()),time=m?m[1].padStart(2,'0')+':'+m[2]:'--:--';
  cal.addEvent(FORM_DAY.y,FORM_DAY.mo,FORM_DAY.d,[time,title,f.place.value.trim()]);closeForm()});
EFF.addEventListener('keydown',e=>{if(e.key==='Escape')closeForm()});
document.getElementById('ef-cancel').addEventListener('click',closeForm);
EF.addEventListener('pointerdown',e=>{if(e.target===EF)closeForm()});

// ---- the calendar ----
const cal=createCalendar(cv,{rec:REC,events:loadEvents(),onEventsChange:saveEvents,onAddRequest:openForm});
window.__frame=cal.frame;
window.__render=t=>cal.frame(t*1000);
window.__ready=cal.ready().then(()=>{window.ready=true;if(!REC)cal.start();return true});
