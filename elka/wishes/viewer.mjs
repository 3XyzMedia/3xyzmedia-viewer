import {openElka} from './scene-vk.mjs?rev=93';
import {createSurfaceFire,hasModelFire} from './surface-fire.mjs?rev=76';
import {createElkaToast} from './wishes-toast.mjs?rev=93';
import {createStudioAtmosphere} from './atmosphere.mjs?rev=84';
import {createStudioSpiral} from './spiral.mjs?rev=77';
import {installCameraControls} from './camera-controls.mjs?rev=82';
import {createLabel20K} from './label-20k.mjs?rev=81';

const host=document.querySelector('#pano');
const status=document.querySelector('#status');
const party=document.querySelector('#elkaPartyButton');
const music=document.querySelector('#holidayMusic');
const musicStatus=document.querySelector('#musicStatus');
const toast=createElkaToast(()=>stopParty());
const spiralButton=document.querySelector('#spiralToggle');
const query=new URLSearchParams(location.search);
const clamp=(value,min,max)=>Math.max(min,Math.min(max,value));
const angle=degrees=>degrees*Math.PI/180;
const number=(value,fallback)=>Number.isFinite(value)?value:fallback;

let saved={};
try{
 const token=query.get('v')||'';
 if(token.startsWith('j')){
  const settings=JSON.parse(atob(token.slice(1).replace(/-/g,'+').replace(/_/g,'/')));
  if(settings && typeof settings==='object')saved=settings;
 }
}catch{}
const view={
 yaw:angle(number(saved.o?.[0],-13)),
 pitch:angle(number(saved.o?.[1],5)),
 roll:angle(number(saved.o?.[2],0)),
 distance:number(saved.d,205)*(matchMedia('(max-width: 700px), (pointer: coarse)').matches?2/3:1),
};
const target=['x','y','z'].map((_,i)=>number(saved.p?.[i],0)+number(saved.m?.[i],0));
if(matchMedia('(max-width: 700px), (pointer: coarse)').matches){
 const {up}=cameraState();
 const shift=view.distance*.84*38/Math.max(1,host.clientHeight||innerHeight);
 for(const [i,axis] of ['x','y','z'].entries())target[i]+=shift*up[axis];
}
const homeView={...view},homeTarget=[...target];
const volume=clamp(number(saved.mv,30)/100,0,1);
music.volume=volume;
music.loop=true;
music.playsInline=true;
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

const atmosphere=createStudioAtmosphere(document.querySelector('#snowOverlay'),document.querySelector('#fireworksOverlay'),saved);
const loader=document.querySelector('#xyz70Loading');
const phase=document.querySelector('#xyz70Phase');
const card=query.get('card')||'';
if(/^[a-z0-9-]{1,90}$/.test(card)){
 const cover=loader.querySelector('img');
 cover.addEventListener('load',()=>{cover.hidden=false;},{once:true});
 cover.src=new URL('../../cards/'+card+'.jpg',import.meta.url);
}
const intro=loader.querySelector('.intro52');
intro.textContent=[...new Set([query.get('caption'),query.get('intro')].filter(Boolean))].join(' · ');
intro.hidden=!intro.textContent;
function showProgress({loaded,total}){
 const pct=total?Math.min(99,Math.floor(100*loaded/total)):null;
 document.querySelector('#xyz70Percent').textContent=pct===null?(loaded/1048576).toFixed(1)+' МБ':pct+'%';
 document.querySelector('#xyz70Progress').style.width=pct===null?'':pct+'%';
 phase.textContent=total&&loaded>=total?'Подготовка модели…':'Загрузка GLB…';
}
let scene,startRequest=0,spiral,label;
const playButton=document.querySelector('#toolPlay');
const musicButton=document.querySelector('#toolMusic');
const homeButton=document.querySelector('#toolHome');
let rotating=false,lastFrame=0,frame=0;
function advanceOrbit(now){
 if(lastFrame)view.yaw-=angle(clamp(number(saved.w,3),.5,12))*Math.min(.25,(now-lastFrame)/1000);
 lastFrame=now;
 scene.draw();
 frame=requestAnimationFrame(advanceOrbit);
}
function setRotation(active){
 rotating=active;
 cancelAnimationFrame(frame);
 if(active)frame=requestAnimationFrame(advanceOrbit);
 lastFrame=0;
 playButton.textContent=rotating?'■ STOP':'▶ PLAY';
 playButton.setAttribute('aria-pressed',String(rotating));
 playButton.classList.toggle('xyz70-on',rotating);
}
playButton.addEventListener('click',()=>setRotation(!rotating));
homeButton.addEventListener('click',()=>{
 setRotation(false);
 Object.assign(view,homeView);
 target.splice(0,target.length,...homeTarget);
 scene.draw();
});
musicButton.hidden=!music.hasAttribute('src');
function syncMusic(){
 musicButton.classList.toggle('xyz70-on',!music.paused);
 musicButton.setAttribute('aria-pressed',String(!music.paused));
}
for(const event of ['play','pause'])music.addEventListener(event,syncMusic);
const autoMusic=saved.musicGesture!==false;
let manualPause=false,musicPending=false;
function startMusic(quiet=false){
 if(!music.hasAttribute('src')||musicPending||!music.paused)return;
 musicPending=true;
 const request=++startRequest;
 musicStatus.hidden=true;
 music.play().catch(error=>{
  if(startRequest!==request||(quiet&&error.name==='NotAllowedError'))return;
  musicStatus.textContent='Трек по ссылке не загрузился';
  musicStatus.hidden=false;
 }).finally(()=>{musicPending=false;});
}
function resumeMusicOnGesture(event){
 if(event.isTrusted&&autoMusic&&!manualPause&&!event.target?.closest?.('#toolMusic'))startMusic();
}
for(const type of ['pointerdown','pointerup','touchend','click','keydown','wheel']){
 addEventListener(type,resumeMusicOnGesture,{capture:true,passive:true});
}
musicButton.addEventListener('click',()=>{
 manualPause=!music.paused;
 if(manualPause){++startRequest;music.pause();}
 else startMusic();
});
function cameraState(){
 const {yaw,pitch,roll}=view;
 const radius=view.distance;
 const [x,y,z]=target;
 const cosPitch=Math.cos(pitch),horizon=cosPitch<0?-1:1;
 const sinYaw=Math.sin(yaw),cosYaw=Math.cos(yaw),dy=Math.sin(pitch);
 const dx=sinYaw*cosPitch,dz=cosYaw*cosPitch;
 const sinRoll=Math.sin(roll),cosRoll=Math.cos(roll);
 return {
  cam:{x:x+radius*dx,y:y+radius*dy,z:z+radius*dz},
  f:{x:-dx,y:-dy,z:-dz},
  up:{x:horizon*(-sinYaw*dy*cosRoll-cosYaw*sinRoll),
   y:Math.abs(cosPitch)*cosRoll,z:horizon*(-cosYaw*dy*cosRoll+sinYaw*sinRoll)},
  right:{x:horizon*(cosYaw*cosRoll-sinYaw*dy*sinRoll),y:Math.abs(cosPitch)*sinRoll,
   z:horizon*(-sinYaw*cosRoll-cosYaw*dy*sinRoll)},
  target,distance:radius,
  axis: typeof saved.u==='string'?saved.u:'Y',
 };
}
function stopParty(){
 toast.stop();
 atmosphere.stopParty();
 scene?.apply({21:false});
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
 stopParty();
 scene.apply({21:true});
 toast.start();
 atmosphere.startParty();
});
addEventListener('pagehide',event=>{
 if(event.persisted)return;
 stopParty();
 setRotation(false);
 music.pause();
 atmosphere.stop();
});
function prepareAuthorEffects(){
 const enabled=saved.fm!==0&&saved.fm!==false;
 const source=scene.fireSource();
 let fire;
 if(enabled&&hasModelFire(saved)){
  try{
   fire=createSurfaceFire(source);
   fire.start();
  }catch(error){console.warn('Elka surface fire',error);}
 }
 scene.setSurfaceFrame(now=>{
  fire?.frame(now,saved);
  spiral?.frame(now);
  label?.frame(now);
 });
 // Before rev81 the Elka exporter discarded labelfx. Recover the already shared
 // card specifically; all new links carry an explicit choice, including 'none'.
 const legacyCard=query.get('card')==='scene-20261229194450-0abac8ba';
 const requested=query.get('labelfx')??saved.labelFx??(legacyCard?'gpu20k':'none');
 if(enabled&&requested==='gpu20k'){
  const brand=document.querySelector('#brand');
  brand.setAttribute('role','button');brand.tabIndex=0;
  brand.setAttribute('aria-pressed','false');
  brand.title='MORPH 20K · нажмите для запуска';
  const controls={...saved.g20?.controls};
  const labelFile=new URL(localPreview?'../../LABEL_RGB_20000.xyzrgb.bin':'../../v19/LABEL_RGB_20000.xyzrgb.bin',import.meta.url);
  label=createLabel20K(source,scene.draw,cameraState,controls,labelFile);
  let restoreFire=false;
  const finish=()=>{
   if(restoreFire)fire?.start();
   restoreFire=false;
   brand.setAttribute('aria-pressed','false');
  };
  const playLabel=()=>{
   if(label.active){label.stop();return;}
   spiral?.stop();
   restoreFire=Boolean(fire?.active);
   if(restoreFire)fire.stop();
   brand.setAttribute('aria-pressed','true');
   label.start(finish).catch(error=>{console.warn('LABEL 20K',error);status.textContent=error.message;});
  };
  brand.addEventListener('click',playLabel);
  brand.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();playLabel();}});
 }
 if(enabled&&saved.ef&&saved.fxButtons?.includes(5)){
  spiralButton.hidden=false;
  spiralButton.addEventListener('click',()=>{
   label?.stop();
   spiral ||= createStudioSpiral(source,scene.draw);
   spiralButton.setAttribute('aria-pressed','true');
   spiralButton.disabled=true;
   try{
    spiral.start(saved.fxSettings?.[5],()=>{
     spiralButton.setAttribute('aria-pressed','false');
     spiralButton.disabled=false;
    });
   }catch(error){
    spiralButton.setAttribute('aria-pressed','false');
    spiralButton.disabled=false;
    console.error(error);
   }
  });
 }
}

try{
 scene=await openElka(host,cameraState,()=>true,{
  source:new URL('./Elka.glb',import.meta.url),
  onProgress:showProgress,
  onWish(name){host.dataset.lastBall=name;status.textContent='Волна пошла к звезде';},
 });
 if(saved.clock)scene.apply({...saved.clock,21:false});
 prepareAuthorEffects();
 host.dataset.ready='true';
 party.dataset.elkaTrigger='';
 party.disabled=false;
 playButton.disabled=false;
 homeButton.disabled=false;
 setRotation(saved.b===1||saved.b===true);
 if(autoMusic&&!manualPause)startMusic(true);
 atmosphere.start();
 document.querySelector('#xyz70Percent').textContent='100%';
 document.querySelector('#xyz70Progress').style.width='100%';
 loader.classList.add('done');
}catch(error){
 host.dataset.ready='error';
 phase.textContent='Не удалось открыть ёлку. Проверь WebGL 2.';
 console.error(error);
}
