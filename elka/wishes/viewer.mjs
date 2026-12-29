import {openElka} from './scene-vk.mjs?rev=75';
import {createSurfaceFire,hasModelFire} from './surface-fire.mjs?rev=76';
import {createElkaToast} from './wishes-toast.mjs?rev=74a';
import {createSalute} from './salute.mjs?rev=76';
import {installCameraControls} from './camera-controls.mjs?rev=76';

const host=document.querySelector('#viewer');
const status=document.querySelector('#status');
const party=document.querySelector('#partyToggle');
const music=document.querySelector('#holidayMusic');
const musicStatus=document.querySelector('#musicStatus');
const toast=createElkaToast();
const salute=createSalute(document.querySelector('#saluteCanvas'));
const ambient=createSalute(document.querySelector('#ambientFireworks'));
const spiralButton=document.querySelector('#spiralToggle');
const query=new URLSearchParams(location.search);
const clamp=(value,min,max)=>Math.max(min,Math.min(max,value));
const angle=degrees=>degrees*Math.PI/180;
const number=(value,fallback)=>Number.isFinite(value)?value:fallback;
const hint='Нажми на цветной шар';
let saved={};
try{
 const token=query.get('v')||'';
 if(token.startsWith('j')){
  const settings=JSON.parse(atob(token.slice(1).replace(/-/g,'+').replace(/_/g,'/')));
  if(settings && typeof settings==='object')saved=settings;
 }
}catch{}
const view={
 yaw:angle(number(saved.o?.[0],13)),
 pitch:angle(number(saved.o?.[1],5)),
 roll:angle(number(saved.o?.[2],0)),
 distance:clamp(number(saved.d,214),100,900),
};
const target=['x','y','z'].map((_,i)=>number(saved.p?.[i],0)+number(saved.m?.[i],0));
const volume=clamp(number(saved.mv,30)/100,0,1);
music.volume=volume;
music.loop=true;
function readAudio(input){
 if(!input)return;
 try{
  const url=new URL(input);
  if(url.protocol!=='https:'||url.username||url.password)return;
  if(url.hostname==='github.com'){
   const parts=url.pathname.split('/').filter(Boolean);
   if(parts.length<5||!['blob','raw'].includes(parts[2]))return;
   return new URL('/'+[...parts.slice(0,2),...parts.slice(3)].join('/'),'https://raw.githubusercontent.com').href;
  }
  return url.href;
 }catch{}
}
const audioInput=query.get('mp3')||saved.mp;
const linkedTrack=readAudio(audioInput);
const localPreview=['127.0.0.1','localhost'].includes(location.hostname);
if(linkedTrack)music.src=linkedTrack;
else if(!audioInput && saved.mp!==''){
 if(localPreview)music.src=new URL('../wishes-music.mp3',location.href);
 else if(saved.mp===undefined && saved.musicGesture!==false){
  music.src=new URL('../../assets/music/Elka_Prazdnik.mp3',import.meta.url);
 }
}

const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
function startSnow(){
 if((saved.wx||'snow')!=='snow'||reducedMotion.matches)return;
 const canvas=document.querySelector('#snowCanvas');
 const ctx=canvas.getContext('2d');
 if(!ctx)return;
 canvas.hidden=false;
 const count=Math.round(clamp(number(saved.wi,30),10,100)*2.1);
 const speed=clamp(number(saved.ws,.75),.25,2);
 const flakes=Array.from({length:count},()=>[Math.random(),Math.random(),.45+Math.random()*1.25]);
 let width,height,frame;
 function resize(){
  width=canvas.clientWidth;height=canvas.clientHeight;
  const ratio=Math.min(devicePixelRatio||1,1.4);
  canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio);
  ctx.setTransform(ratio,0,0,ratio,0,0);
 }
 function draw(now){
  frame=requestAnimationFrame(draw);
  ctx.clearRect(0,0,width,height);
  const t=now/1000*speed;
  for(const [x,y,r] of flakes){
   const px=((x+Math.sin(t*.51+x*19)*.026+1)%1)*width;
   const py=((y+t*(.027+r*.02))%1)*height;
   ctx.fillStyle=r>1.3?'#dceeff9e':'#cfeaff67';
   ctx.beginPath();ctx.arc(px,py,r,0,Math.PI*2);ctx.fill();
  }
 }
 resize();
 frame=requestAnimationFrame(draw);
 addEventListener('resize',resize);
 addEventListener('pagehide',event=>{
  if(event.persisted)return;
  cancelAnimationFrame(frame);
  removeEventListener('resize',resize);
 },{once:true});
}
let scene,wishTimer,startRequest=0,ambientTimer=0,spiral;
function cameraState(){
 const {yaw,pitch,roll}=view;
 const aspect=host.clientWidth/Math.max(1,host.clientHeight);
 const radius=view.distance*clamp(aspect+.34,.76,1);
 const [x,y,z]=target;
 const dx=Math.sin(yaw)*Math.cos(pitch),dy=Math.sin(pitch),dz=Math.cos(yaw)*Math.cos(pitch);
 const sinRoll=Math.sin(roll),cosRoll=Math.cos(roll);
 return {
  cam:{x:x+radius*dx,y:y+radius*dy,z:z+radius*dz},
  f:{x:-dx,y:-dy,z:-dz},
  up:{x:-Math.sin(yaw)*dy*cosRoll+Math.cos(yaw)*sinRoll,
   y:Math.cos(pitch)*cosRoll,z:-Math.cos(yaw)*dy*cosRoll-Math.sin(yaw)*sinRoll},
  right:{x:Math.cos(yaw)*cosRoll-Math.sin(yaw)*dy*sinRoll,y:Math.cos(pitch)*sinRoll,
   z:-Math.sin(yaw)*cosRoll-Math.cos(yaw)*dy*sinRoll},
  axis: typeof saved.u==='string'?saved.u:'Y',
 };
}
function stopParty(){
 ++startRequest;
 music.pause();
 music.currentTime=0;
 toast.stop();
 salute.stop();
 musicStatus.hidden=true;
}
installCameraControls(host,view,{
 limited:Boolean(saved.l),
 near:saved.dl?Math.max(28,85*number(saved.dn,.25)):28,
 far:saved.dl?Math.max(view.distance,85*number(saved.df,4)):1100,
 draw:()=>scene?.draw(),
 pan(dx,dy){
  const {right,up}=cameraState();
  const scale=view.distance*.84/Math.max(1,host.clientHeight);
  for(const [index,axis] of ['x','y','z'].entries())target[index]+=scale*(dy*up[axis]-dx*right[axis]);
 }
});

party.addEventListener('click',()=>{
 if(!scene.toggle()){
  stopParty();
  return;
 }
 const request=++startRequest;
 toast.start();
 if(saved.clock?.elkaSalute!==false)salute.start();
 if(music.hasAttribute('src')){
  musicStatus.textContent='Трек по ссылке не загрузился';
  music.play().catch(()=>{if(startRequest===request)musicStatus.hidden=false;});
 }else if(saved.clock&&saved.musicGesture){
  musicStatus.textContent='В этой SHARE-ссылке нет адреса музыки';
  musicStatus.hidden=false;
 }
});
addEventListener('pagehide',()=>{
 stopParty();
 clearInterval(ambientTimer);
 ambient.stop();
});
function prepareAuthorEffects(){
 if(saved.fm===0||saved.fm===false)return;
 const source=scene.fireSource();
 let fire;
 if(hasModelFire(saved)){
  try{
   fire=createSurfaceFire(source);
   fire.start();
  }catch(error){console.warn('Elka surface fire',error);}
 }
 scene.setSurfaceFrame(now=>{fire?.frame(now,saved);spiral?.frame(now);});
 if(saved.ef&&saved.fxButtons?.includes(5)){
  spiralButton.hidden=false;
  source.canvas.addEventListener('elka-spiral-complete',()=>{spiralButton.disabled=false;});
  spiralButton.addEventListener('click',async()=>{
   spiralButton.disabled=true;
   try{
    if(!spiral){
     const {createSpiral}=await import('./spiral.mjs?rev=76');
     spiral=createSpiral(source,saved.fxSettings?.[5]);
    }
    spiral.start();
   }catch(error){
    spiralButton.disabled=false;
    console.error(error);
   }
  });
 }
 if(saved.fw&&!reducedMotion.matches){
  const burst=()=>{
   if(!document.hidden)ambient.start({ambient:true,intensity:clamp(number(saved.fi,55),0,100)});
  };
  ambientTimer=setInterval(burst,Math.max(1800,6800-50*number(saved.fr,48)));
  burst();
 }
}

try{
 scene=await openElka(host,cameraState,()=>true,{
  source:new URL('./Elka.glb',import.meta.url),
  onWish(name){
   host.dataset.lastBall=name;
   status.textContent='Волна пошла к звезде';
   clearTimeout(wishTimer);
   wishTimer=setTimeout(()=>{status.textContent=hint;},1900);
  },
 });
 if(saved.clock)scene.apply({...saved.clock,21:false});
 prepareAuthorEffects();
 host.dataset.ready='true';
 party.dataset.elkaTrigger='';
 party.disabled=false;
 startSnow();
 status.textContent=hint;
}catch(error){
 host.dataset.ready='error';
 status.textContent='Не удалось открыть ёлку. Проверь WebGL 2.';
 console.error(error);
}
