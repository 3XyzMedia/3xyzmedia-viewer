import {openElka} from './scene-vk.mjs?rev=75';
import {createSurfaceFire,hasModelFire} from './surface-fire.mjs?rev=75';
import {createElkaToast} from './wishes-toast.mjs?rev=74a';
import {createSalute} from './salute.mjs';

const host=document.querySelector('#viewer');
const status=document.querySelector('#status');
const party=document.querySelector('#partyToggle');
const music=document.querySelector('#holidayMusic');
const musicStatus=document.querySelector('#musicStatus');
const toast=createElkaToast();
const salute=createSalute(document.querySelector('#saluteCanvas'));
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
try{
 const input=query.get('mp3')||saved.mp;
 if(input){
  const media=new URL(input);
  if(media.protocol==='https:')music.src=media.href;
 }else if(['127.0.0.1','localhost'].includes(location.hostname)){
  music.src=new URL('../wishes-music.mp3',location.href);
 }
}catch{}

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
let scene,drag,wishTimer,startRequest=0;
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
host.addEventListener('pointerdown',event=>{
 if(!event.isPrimary||event.button!==0)return;
 drag={id:event.pointerId,x:event.clientX,y:event.clientY,yaw:view.yaw,pitch:view.pitch};
 host.setPointerCapture(event.pointerId);
});
host.addEventListener('pointermove',event=>{
 if(drag?.id!==event.pointerId)return;
 const x=event.clientX-drag.x,y=event.clientY-drag.y;
 if(Math.hypot(x,y)<6)return;
 view.yaw=drag.yaw-x*.008;
 view.pitch=clamp(drag.pitch+y*.007,-1.15,1.15);
 scene?.draw();
});
function endDrag(event){if(drag?.id===event.pointerId)drag=undefined;}
host.addEventListener('pointerup',endDrag);
host.addEventListener('pointercancel',endDrag);
host.addEventListener('wheel',event=>{
 event.preventDefault();
 view.distance=clamp(view.distance*Math.exp(event.deltaY*.001),100,900);
 scene?.draw();
},{passive:false});

party.addEventListener('click',()=>{
 if(!scene.toggle()){
  stopParty();
  return;
 }
 const request=++startRequest;
 toast.start();
 if(saved.clock?.elkaSalute!==false)salute.start();
 if(music.hasAttribute('src')){
  music.play().catch(()=>{if(startRequest===request)musicStatus.hidden=false;});
 }
});
addEventListener('pagehide',stopParty);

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
 if(hasModelFire(saved)){
  try{
   const fire=createSurfaceFire(scene.fireSource());
   fire.start();
   scene.setSurfaceFrame(now=>fire.frame(now,saved));
  }catch(error){console.warn('Elka surface fire',error);}
 }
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
