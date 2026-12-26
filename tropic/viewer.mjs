import { heroPose, openTropic } from './scene.mjs?v=6';
import { cleanLabel, defaultLabelFile, modeLabels, defaultButtons, publicMusic } from './public-share.mjs?v=7';
import {makeFlight} from './flights.mjs?v=5';

const $=id=>document.getElementById(id);
const limit=(v,min,max)=>Math.max(min,Math.min(max,v));
const finite=(v,fallback,min,max)=>Number.isFinite(v)?limit(v,min,max):fallback;
const radians=Math.PI/180;
const pointers=new Map();
const wrap=(angle)=>((angle%360)+360)%360;
const nearAngle=(a,b)=>a+((b-a+540)%360+360)%360-180;

function readShared(){
  const raw=new URLSearchParams(location.search).get('t');
  if(!raw||raw.length>32000||!/^[A-Za-z0-9_-]+$/.test(raw))return null;
  try {
    const value=JSON.parse(atob(raw.replace(/-/g,'+').replace(/_/g,'/')));
    return value&&Array.isArray(value.o)&&Array.isArray(value.p)&&Array.isArray(value.m)?value:null;
  } catch{return null}
}
function triple(value,fallback,bound){
  return Array.isArray(value)&&value.length===3?value.map((n,i)=>finite(n,fallback[i],-bound,bound)):fallback.slice();
}
function pose(data){
  return {p:triple(data.p,heroPose.p,10000),m:triple(data.m,heroPose.m,10000),
    o:triple(data.o,heroPose.o,360),
    d:finite(data.d,heroPose.d,92,1800),u:'Y'};
}
function vector(list){return {x:list[0],y:list[1],z:list[2]}}
function add(a,b){return a.map((v,i)=>v+b[i]);}
function mul(v,s){return v.map(n=>n*s);}
function cross(a,b){return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];}
function normalize(v){return mul(v,1/(Math.hypot(...v)||1));}
function makeCamera(view){
  const [yaw,pitch,roll]=view.o.map(n=>n*radians);
  const target=add(view.p,view.m);
  const forward=[-Math.sin(yaw)*Math.cos(pitch),-Math.sin(pitch),-Math.cos(yaw)*Math.cos(pitch)];
  const cam=add(target,mul(forward,-view.d));
  const right=normalize(cross(forward,[0,1,0]));
  const up=normalize(cross(right,forward));
  return {
    target:vector(target),cam:vector(cam),f:vector(forward),
    right:vector(add(mul(right,Math.cos(roll)),mul(up,Math.sin(roll)))),
    up:vector(add(mul(up,Math.cos(roll)),mul(right,-Math.sin(roll)))),
  };
}
function distanceBetween(a,b){return Math.hypot(a.x-b.x,a.y-b.y);}

function drawAxes(canvas,{right,up}){
  const ctx=canvas.getContext('2d');
  ctx.clearRect(0,0,132,132);
  ctx.beginPath();ctx.arc(66,66,49,0,Math.PI*2);
  ctx.fillStyle='rgba(5,8,14,.64)';ctx.fill();
  ctx.strokeStyle='rgba(255,255,255,.14)';ctx.lineWidth=1;ctx.stroke();
  for(const [axis,color] of [['x','#ff4747'],['y','#55e477'],['z','#4aa3ff']]){
    const x=66+right[axis]*40,y=66-up[axis]*40;
    ctx.beginPath();ctx.moveTo(66,66);ctx.lineTo(x,y);
    ctx.lineWidth=3;ctx.strokeStyle=color;ctx.stroke();
    ctx.beginPath();ctx.arc(x,y,4,0,Math.PI*2);ctx.fillStyle=color;ctx.fill();
    ctx.font='bold 14px Arial';ctx.fillText(axis.toUpperCase(),x+6,y+5);
  }
  ctx.beginPath();ctx.arc(66,66,5,0,Math.PI*2);ctx.fillStyle='#fff';ctx.fill();
}

async function start(){
  const shared=readShared();
  if(!shared){
    $('status').textContent='Открой ссылку на сцену, созданную автором в 3XyzMedia Studio.';
    return;
  }
  const arcAltitude=$('arc-altitude');
  arcAltitude.value=String(finite(shared.height,30,5,75));
  $('arc-value').textContent=arcAltitude.value+'°';
  const available=Array.isArray(shared.buttons)?defaultButtons.filter(mode=>shared.buttons.includes(mode)):defaultButtons;
  const initialMode=available.includes(shared.mode)?shared.mode:'hero';
  const authored=pose(shared);
  let view=pose(shared);
  let playing=shared.play!==false, fx=shared.fx!==false, touring=false, last=0, axes=shared.axes===true;
  let tourElapsed=0,tourFrame=0;
  const speed=finite(shared.speed,6,.5,20);
  const tour=Array.isArray(shared.tour)?shared.tour.slice(0,100).filter(p=>Array.isArray(p)&&p.length>=10&&p.slice(0,10).every(Number.isFinite)):[];
  const seconds=finite(shared.seconds,5,2,20);
  const starFlight=makeFlight(shared.starFlight,false), warp=makeFlight(shared.warp,true);
  function syncFlights(){
    const running=fx&&!document.hidden;
    starFlight?.set(running);
    warp?.set(running);
  }
  const scene=await openTropic($('pano'),()=>makeCamera(view),{
    effects:()=>fx,
    skyLayers:{stars:starFlight,warp},
    onMode:sync,
    heading:()=>view.o[0],
    setOrbit(next){view=pose(next);},
    report(heading,line){$('title').textContent=heading;$('detail').textContent=line;$('detail').hidden=!line;},
  });
  const label=cleanLabel(shared.label??{brand:true});
  const brand=$('brand'),labelButton=document.createElement('button'),effectStatus=$('effect-status');
  let labelEngine,labelLoad,labelRequested=false,labelRun=0;
  labelButton.type='button';
  labelButton.textContent='LABEL';
  labelButton.setAttribute('aria-pressed','false');
  function setLabelBusy(busy){
    for(const button of [brand,labelButton])button.setAttribute('aria-busy',String(busy));
  }
  function resetLabelUI(){
    labelRequested=false;
    labelButton.setAttribute('aria-pressed','false');
    setLabelBusy(false);
  }
  function stopLabel(){
    labelRun++;
    resetLabelUI();
    labelEngine?.stop();
    effectStatus.hidden=true;
  }
  function reportLabelError(message){
    resetLabelUI();
    effectStatus.textContent=message;
    effectStatus.hidden=false;
  }
  if(label.brand||label.shortcut)window.addEventListener('mesh-fx-error',event=>{
    if(labelRequested)reportLabelError(event.detail);
  });
  async function toggleLabel(){
    if(!fx)return;
    if(labelRequested){stopLabel();return;}
    const run=++labelRun;
    labelRequested=true;
    effectStatus.hidden=true;
    setLabelBusy(true);
    try {
      if(!labelLoad){
        window.meshControl40=(id)=>label.controls[id];
        window.XYZViewer={params:new URLSearchParams(label.color?{gpucolor:label.color}:{})};
        const target=label.target||new URL('../v19/'+defaultLabelFile,import.meta.url);
        labelLoad=import('../v50/mesh-fx52.js').then(({meshFX})=>{
          labelEngine=scene.connectEffects(meshFX,{
            label:target,
            savedBasis:()=>label.front?makeCamera({...view,o:[label.front.yaw,label.front.pitch,label.front.roll??view.o[2]]}):null,
            onStop:resetLabelUI,
          });
          return labelEngine;
        }).catch(error=>{labelLoad=null;throw error;});
      }
      const engine=await labelLoad;
      if(run!==labelRun||!labelRequested||!fx)return;
      if(scene.mode!=='hero')scene.viewMode('hero',false);
      await engine.start('morph');
      if(run!==labelRun)return;
      labelRequested=engine.mode==='morph';
      labelButton.setAttribute('aria-pressed',String(labelRequested));
      setLabelBusy(false);
    }catch(error){
      if(run===labelRun&&labelRequested)reportLabelError('Не удалось запустить LABEL 20K. '+error.message);
    }
  }
  brand.title=label.brand?'3XyzMedia — раскрыть рамку / LABEL':'3XyzMedia — раскрыть рамку';
  brand.addEventListener('click',()=>{
    brand.setAttribute('aria-expanded',String(brand.classList.toggle('expanded')));
    if(label.brand)toggleLabel();
  });
  labelButton.addEventListener('click',toggleLabel);
  scene.tune(shared);
  if(initialMode!=='hero')scene.viewMode(initialMode,false);
  for(const mode of available){
    const button=document.createElement('button');
    button.type='button';
    button.dataset.mode=mode;
    button.textContent=modeLabels[mode];
    button.addEventListener('click',()=>{stopLabel();touring=false;scene.viewMode(mode);sync();scene.draw(performance.now(),true);});
    $('modes').append(button);
  }
  if(label.shortcut)$('modes').append(labelButton);
  function sync(){
    $('play').setAttribute('aria-pressed',String(playing));
    $('play').classList.toggle('active',playing);
    $('play').textContent=playing?'■ STOP':'▶ PLAY';
    $('tour').setAttribute('aria-pressed',String(touring));
    $('tour').classList.toggle('active',touring);
    $('tour').textContent=touring?'■ TOUR':'🎬 TOUR';
    $('fxToggle').setAttribute('aria-pressed',String(fx));
    $('fxToggle').classList.toggle('off',!fx);
    $('fxToggle').textContent=fx?'FX ON':'FX OFF';
    $('axes').setAttribute('aria-pressed',String(axes));
    $('axes').classList.toggle('active',axes);
    $('axesCanvas').hidden=!axes;
    $('arc-controls').hidden=scene.mode!=='almucantar';
    for(const button of $('modes').querySelectorAll('[data-mode]'))button.setAttribute('aria-pressed',String(button.dataset.mode===scene.mode));
  }
  arcAltitude.addEventListener('input',()=>{
    $('arc-value').textContent=arcAltitude.value+'°';
    scene.tune({height:arcAltitude.valueAsNumber});
  });
  $('play').addEventListener('click',()=>{touring=false;playing=!playing;sync();});
  $('axes').addEventListener('click',()=>{axes=!axes;sync();});
  $('tour').hidden=tour.length<2;
  $('tour').addEventListener('click',()=>{
    touring=!touring;
    if(touring){if(scene.mode!=='hero')scene.viewMode('hero');playing=false;tourElapsed=0;}
    sync();
  });
  $('home').addEventListener('click',()=>{
    stopLabel();
    touring=false;
    view=pose(authored);
    scene.viewMode('hero',false);
    if(initialMode!=='hero')scene.viewMode(initialMode,false);
    sync();
    scene.draw(performance.now(),true);
  });
  $('fxToggle').addEventListener('click',()=>{fx=!fx;if(!fx)stopLabel();sync();syncFlights();scene.draw(performance.now(),true);});
  document.addEventListener('visibilitychange',syncFlights);
  syncFlights();
  const music=publicMusic(shared.music);
  if(music){
    const audio=$('audio'), button=$('mp3');
    audio.src=music;
    audio.volume=finite(shared.volume,65,0,100)/100;
    button.hidden=false;
    const playMusic=()=>audio.play().catch(()=>{});
    const syncMusic=()=>{
      button.setAttribute('aria-pressed',String(!audio.paused));
      button.classList.toggle('active',!audio.paused);
      button.textContent=audio.paused?'▶/ MP3':'Ⅱ MP3';
    };
    button.addEventListener('click',()=>audio.paused?playMusic():audio.pause());
    audio.addEventListener('play',syncMusic);
    audio.addEventListener('pause',syncMusic);
    if(shared.gesture===true){
      const startMusic=event=>{
        if(!event.isTrusted)return;
        document.removeEventListener('click',startMusic);
        if(!button.contains(event.target)&&audio.paused)playMusic();
      };
      document.addEventListener('click',startMusic);
    }
  }
  function zoom(scale){
    const next=limit(view.d*scale,92,1600);
    scene.moveDuringEffect(0,0,next/view.d);
    view.d=next;
  }
  const surface=$('pano');
  surface.addEventListener('wheel',event=>{
    event.preventDefault();touring=false;sync();zoom(Math.exp(event.deltaY*.0018));scene.draw();
  },{passive:false});
  surface.addEventListener('pointerdown',event=>{
    surface.setPointerCapture(event.pointerId);
    pointers.set(event.pointerId,{x:event.clientX,y:event.clientY});
    touring=false;sync();
  });
  surface.addEventListener('pointermove',event=>{
    const from=pointers.get(event.pointerId);
    if(!from)return;
    const to={x:event.clientX,y:event.clientY};
    const other=[...pointers].find(([id])=>id!==event.pointerId)?.[1];
    if(other){
      const a=distanceBetween(from,other),b=distanceBetween(to,other);
      if(a>8&&b>8)zoom(a/b);
    }else{
      const yaw=-(to.x-from.x)*.34;
      const pitch=limit(view.o[1]+(to.y-from.y)*.27,-89.5,89.5);
      scene.moveDuringEffect(yaw,pitch-view.o[1]);
      view.o[0]=wrap(view.o[0]+yaw);
      view.o[1]=pitch;
    }
    pointers.set(event.pointerId,to);
    scene.draw(performance.now(),true);
  });
  for(const type of ['pointerup','pointercancel','lostpointercapture'])surface.addEventListener(type,event=>pointers.delete(event.pointerId));
  function frame(now){
    const dt=Math.min(.1,(now-(last||now))/1000);last=now;
    if(touring){
      tourElapsed+=dt;
      const progress=tourElapsed/seconds;
      const i=Math.min(tour.length-2,Math.floor(progress));
      const a=tour[i],b=tour[i+1];
      const raw=limit(progress-i,0,1),t=shared.stops?raw*raw*(3-2*raw):raw;
      const values=a.map((n,k)=>{
        const target=k>=3&&k<=5?nearAngle(n,b[k]):b[k];
        return n+(target-n)*t;
      });
      view=pose({p:values.slice(0,3),o:values.slice(3,6),d:values[6],m:values.slice(7,10)});
      if(progress>=tour.length-1){touring=false;sync();}
      scene.draw(now);
    }else if(playing){
      view.o[0]=wrap(view.o[0]-speed*dt);
      scene.draw(now);
    }
    if(axes)drawAxes($('axesCanvas'),makeCamera(view));
    if(labelRequested&&labelButton.getAttribute('aria-pressed')==='true'&&!labelEngine?.mode)resetLabelUI();
    tourFrame=requestAnimationFrame(frame);
  }
  sync();
  $('heading').hidden=false;
  $('toolbar').hidden=false;
  brand.hidden=false;
  $('modes').hidden=!available.length&&!label.shortcut;
  $('status').hidden=true;
  tourFrame=requestAnimationFrame(frame);
  window.addEventListener('pagehide',event=>{if(!event.persisted)cancelAnimationFrame(tourFrame);});
}
start().catch(error=>{
  console.error(error);
  $('status').textContent='Земля не загрузилась. Попробуй обновить страницу.';
});
