                                                                                                 
(()=>{'use strict';
const qs=new URLSearchParams(location.search);
const $=id=>document.getElementById(id);
const limit=(v,min,max)=>Math.max(min,Math.min(max,v));
const rad=x=>x*Math.PI/180;
const deg=x=>x*180/Math.PI;
const finite=(v,fallback=0)=>Number.isFinite(Number(v))?Number(v):fallback;
const safeTriple=(a,defaults)=>Array.isArray(a)&&a.length===3?a.map((v,i)=>limit(finite(v,defaults[i]),-1e7,1e7)):defaults.slice();
function decodeState(token){if(!token||token.length>40000)return null;try{
 if(token[0]==='j'){
  const s=token.slice(1).replace(/-/g,'+').replace(/_/g,'/');
  const json=atob(s.padEnd(Math.ceil(s.length/4)*4,'='));
  const obj=JSON.parse(json);
  return obj&&Array.isArray(obj.p)&&Array.isArray(obj.o)&&Array.isArray(obj.m)?obj:null;
 }
 const s=token.replace(/-/g,'+').replace(/_/g,'/');const raw=atob(s.padEnd(Math.ceil(s.length/4)*4,'='));
 if(raw.length<45||raw.charCodeAt(0)!==1)return null;
 const buf=new ArrayBuffer(raw.length),bytes=new Uint8Array(buf);for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);
 const d=new DataView(buf),a=[];for(let i=0;i<10;i++)a.push(d.getFloat32(1+i*4,true));
 return {p:a.slice(0,3),o:a.slice(3,6),d:a[6],m:a.slice(7,10),u:'Z',s:bytes[41],a:bytes[42],q:bytes[43],r:bytes[44],x:1};
}catch{return null}}
function resolveModel(raw){const name=(raw||'SOY2.ply').trim();
 if(/^https:\/\//i.test(name)){
  try{const u=new URL(name);if(u.protocol==='https:'&&u.pathname.toLowerCase().endsWith('.ply'))return u.href}catch{}return null;
 }
 const n=name.replace(/^model\//i,'');
 if(!/^[\w.-]+\.ply$/i.test(n)||n.includes('..'))return null;
 return 'https://raw.githubusercontent.com/3XyzMedia/3d-models/main/model/'+n;
}
function meshURL(value){
 try{const u=new URL(value||'', 'https://raw.githubusercontent.com/3XyzMedia/3d-models/main/model/');return u.protocol==='https:'&&/\.glb$/i.test(u.pathname)?u.href:null}catch{return null}
}
const mesh36=meshURL(qs.get('model')||'https://3xyzmedia.github.io/3xyzmedia-viewer/glb-test/Cloc.glb');let drawMesh36;
const model=mesh36||resolveModel(qs.get('model')||'SOY2.ply');
const shared=decodeState(qs.get('v'))||(!qs.has('model')?{p:[0,0,0],m:[0,0,0],o:[0,0,0],u:'Y',d:200,me:1,ma:0,mv:65,meshFX37:true,mp:'https://3xyzmedia.github.io/3xyzmedia-viewer/assets/music/Midnight_Pulse.mp3',tour:[[0,0,0,0,0,0,200,0,0,0,0],[0,0,0,50,12,25,180,0,0,0,0]],ts:4}:{});
if(window.xyzElkaBoot&&!qs.has('v'))Object.assign(shared,{
 p:[0,0,0],m:[0,0,0],o:[-13,5,0],u:'Y',d:205,
 ef:1,fm:1,fxButtons:[21,1,4,8],wx:'snow',wi:30,ws:.75,
 ma:0,mv:30,me:1,mp:new URL('../elka/holiday.mp3',document.baseURI).href,
});
const initial={p:safeTriple(shared.p,[0,0,0]),o:safeTriple(shared.o,[0,0,0]),m:safeTriple(shared.m,[0,0,0]),d:limit(finite(shared.d,200)||200,1,1e7),u:['Z','-Z','Y','-Y','X','-X'].includes(shared.u)?shared.u:(mesh36?'Y':'Z'),s:limit(finite(shared.s,.25),.01,2),a:limit(finite(shared.a,.3),0,2),q:limit(finite(shared.q,0)|0,0,3),r:shared.r===undefined?1:Number(shared.r)};
                                                               
const zoomPolicy={locked:!!shared.l,enabled:!!shared.dl,
 near:limit(finite(shared.dn,.25),.005,100000),far:limit(finite(shared.df,4),.005,100000)};
if(zoomPolicy.near>zoomPolicy.far)[zoomPolicy.near,zoomPolicy.far]=[zoomPolicy.far,zoomPolicy.near];
function boundDistance(d){return limit(finite(d,200),(zoomPolicy.enabled?zoomPolicy.near:.005)*200,(zoomPolicy.enabled?zoomPolicy.far:100000)*200)}
initial.d=boundDistance(initial.d);
function zoomDistance(d){return zoomPolicy.locked?initial.d:boundDistance(d)}
let camera=JSON.parse(JSON.stringify(initial)),engine=null,playFrame=0,playLast=0,playing=false,tourFrame=0,tourPlaying=false,gest=null;
window.XYZViewer={state:shared,params:qs,model,getEngine:()=>engine,getCamera:()=>camera,getCameraMath:()=>camMath(),getInitial:()=>initial,render:()=>render(),restoreHome:()=>home(),zoomPolicy,zoomDistance,playState:()=>playing,tourState:()=>tourPlaying};
const isMobile=matchMedia('(pointer:coarse)').matches||matchMedia('(max-width:700px)').matches;
                                                                                                    
function canRun20K(){
 return navigator.maxTouchPoints === 0 &&
   !/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) &&
   !matchMedia('(any-pointer: coarse)').matches &&
   matchMedia('(min-width: 900px) and (pointer: fine) and (hover: hover)').matches;
}
window.XYZViewer.canRun20K=canRun20K;

                                                                                    
function canRunDesktopMorph(){
 const ua=navigator.userAgent;
 if(navigator.userAgentData?.mobile||/Android|iPhone|iPad|iPod|Mobile/i.test(ua))return false;
 if(navigator.maxTouchPoints===0)return true;
 return /Windows NT/i.test(ua)&&matchMedia('(any-pointer: fine) and (any-hover: hover)').matches;
}


const quality=['auto','low','high'].includes(shared.qm)?shared.qm:'auto';
const lowQuality=quality==='low'||(quality==='auto'&&isMobile);
window.XYZViewer.lowQuality=lowQuality;
window.XYZViewer.quality=quality;
const upAxisRotations={'Z':{rx:0,ry:0,rz:180},'-Z':{rx:180,ry:0,rz:180},'Y':{rx:-90,ry:0,rz:0},'-Y':{rx:90,ry:0,rz:0},'X':{rx:0,ry:90,rz:0},'-X':{rx:0,ry:-90,rz:0}};
function norm(v){const l=Math.hypot(v.x,v.y,v.z)||1;return{x:v.x/l,y:v.y/l,z:v.z/l}}
function cross(a,b){return {x:a.y*b.z-a.z*b.y,y:a.z*b.x-a.x*b.z,z:a.x*b.y-a.y*b.x}}
function camMath(){const yaw=rad(camera.o[0]),pitch=rad(camera.o[1]);const d=camera.d;
 const off={x:Math.sin(yaw)*Math.cos(pitch)*d,y:Math.sin(pitch)*d,z:Math.cos(yaw)*Math.cos(pitch)*d};
 const target={x:camera.p[0]+camera.m[0],y:camera.p[1]+camera.m[1],z:camera.p[2]+camera.m[2]};
 const cam={x:target.x+off.x,y:target.y+off.y,z:target.z+off.z};
 const f=norm({x:-off.x,y:-off.y,z:-off.z});
 let right=cross(f,{x:0,y:1,z:0});if(Math.hypot(right.x,right.y,right.z)<1e-6)right={x:Math.cos(yaw),y:0,z:-Math.sin(yaw)};
 right=norm(right);const up=norm(cross(right,f));const r=rad(camera.o[2]),cr=Math.cos(r),sr=Math.sin(r);
 return{cam,f,right:{x:right.x*cr+up.x*sr,y:right.y*cr+up.y*sr,z:right.z*cr+up.z*sr},up:{x:up.x*cr-right.x*sr,y:up.y*cr-right.y*sr,z:up.z*cr-right.z*sr}};
}
function render(){camera.d=zoomDistance(camera.d);if(mesh36){drawMesh36?.();return}if(!engine)return;const c=camMath();
 try{engine.set('view.tx',c.cam.x);engine.set('view.ty',c.cam.y);engine.set('view.tz',c.cam.z);
 engine.set('view.hlookat',deg(Math.atan2(c.f.x,c.f.z)));engine.set('view.vlookat',deg(Math.atan2(c.f.y,Math.hypot(c.f.x,c.f.z))));
 engine.set('view.roll',camera.o[2]);engine.set('view.fov',70);engine.call('view.update()');}catch(e){showError('Ошибка управления камерой.')} }
function setupEngine(){const r=upAxisRotations[camera.u]||upAxisRotations.Z;
 try{engine.set('display.framebufferscale',lowQuality?.65:1);engine.set('image.splats.rx',r.rx);engine.set('image.splats.ry',r.ry);engine.set('image.splats.rz',r.rz);
 engine.set('display.splats.scale',camera.s>1?camera.s/100:camera.s);
 engine.set('image.splats.antialias',camera.a>2?camera.a/20:camera.a);
                                                                              
                                                                                 
                                                                                       
 const requested=['distance','depth','accurate','off'][camera.q];
 const sortOverride=qs.get('sort');
 const safeSort=['distance','depth','accurate','off'].includes(sortOverride)?sortOverride:(requested==='off'?'distance':requested);
 engine.set('display.splats.sortmode',safeSort);
 engine.set('display.splats.rendermode',camera.r?'perspective':'standard');engine.set('control.locked','true');}catch(e){}render()}
function showError(msg){$('message').hidden=false;$('message').textContent=msg;$('phase').textContent=msg;}
let loadPct=0;const meter=setInterval(()=>{if(mesh36||loadPct>=94)return;loadPct+=loadPct<50?3:1;$('percent').textContent=loadPct+'%';$('fill').style.width=loadPct+'%';},230);
                                                                                                   
                                                                                              
let sceneComplete=false;
window.xyzViewerLoaded=function(){
 const first=!sceneComplete;
 if(!sceneComplete){sceneComplete=true;requestAnimationFrame(()=>{
   if(engine){setupEngine();window.dispatchEvent(new Event('xyz-viewer-configured'));}
 });}
 if(first&&shared.b&&!playing)togglePlay();window.dispatchEvent(new Event('xyz-viewer-loaded'));clearInterval(meter);$('percent').textContent='100%';$('fill').style.width='100%';$('phase').textContent='Модель готова';if(mesh36)$('loading').classList.add('done');else setTimeout(()=>$('loading').classList.add('done'),Math.max(500,2500-performance.now()));
};
window.xyzViewerError=function(){clearInterval(meter);showError('Не удалось загрузить модель или сцену. Проверьте ссылку PLY.');};
window.xyz70LoaderDone=()=>window.xyzViewerLoaded?.();window.xyz70LoaderError=()=>window.xyzViewerError?.();
async function loadKrpano(){if(!model){showError('Некорректная ссылка на PLY');return;}
 if(typeof embedpano!=='function'){showError('Движок krpano не загрузился.');return;}
 const lodInfo=await xyzLODPrepare16(model,shared.lod||{},initial,isMobile);if(lodInfo.manifest)window.xyzLODBounds16=lodInfo.manifest.bounds;
 embedpano({target:'pano',xml:'scene.xml',initvars:{xyz_modelply:lodInfo.url},html5:'only+webgl',focus:true,mobilescale:1,bgcolor:'#03070d',onready:k=>{engine=k;setupEngine();window.xyzLOD16=new xyzLODManager16(lodInfo,{showControl:false,engine:()=>engine,camera:()=>camera,mobile:isMobile,render:()=>setupEngine(),busy:()=>document.getElementById('viewer20k')?.style.display==='block'});window.dispatchEvent(new Event('xyz-viewer-engine'));if(sceneComplete)requestAnimationFrame(setupEngine);}});
}
function stopPlay(){if(playFrame)cancelAnimationFrame(playFrame);playFrame=0;playing=false;playLast=0;$('play').textContent='▶ PLAY'}
                                                                                       
                                                                                           
function tickPlay(t){if(!playing)return;if(playLast&&pointers.size===0){camera.o[0]+=(mesh36?-1:1)*limit((t-playLast)/1000,0,.1)*limit(finite(shared.w,3),.5,12);render()}playLast=t;playFrame=requestAnimationFrame(tickPlay)}
function togglePlay(){stopTour();if(playing){stopPlay();return}playing=true;playLast=0;$('play').textContent='■ STOP';playFrame=requestAnimationFrame(tickPlay)}
                                                                     
                                                                                             
function home(){stopTour();camera=JSON.parse(JSON.stringify(initial));playLast=0;setupEngine()}
                                                                                       
const tourPoints=Array.isArray(shared.tour)?shared.tour.filter(p=>Array.isArray(p)&&p.length===11&&p.every(x=>Number.isFinite(Number(x)))).slice(0,100).map(p=>p.map(Number)):[];
function tourVector(){return [...camera.p,...camera.o,camera.d,...camera.m,0]}
function setTourPoint(p){camera.p=p.slice(0,3);camera.o=p.slice(3,6);camera.d=zoomDistance(p[6]);camera.m=p.slice(7,10);render()}
function smoothstep(t){return t*t*(3-2*t)}
function angleLerp(a,b,t){return a+(((b-a+540)%360)-180)*t}
function tourCost(a,b){const dp=Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);const pd=Math.hypot(a[7]-b[7],a[8]-b[8],a[9]-b[9]);const da=Math.hypot(...[3,4,5].map(i=>(((b[i]-a[i]+540)%360)-180)));const zoom=Math.abs(Math.log(Math.max(.001,b[6])/Math.max(.001,a[6])));return Math.max(.02,Math.sqrt(dp*dp+pd*pd)+da*.07+zoom*5)}
function approach(from,to,t){const u=smoothstep(limit(t,0,1));return from.map((v,i)=>{if([3,4,5].includes(i))return angleLerp(v,to[i],u);if(i===6)return Math.max(.001,v)*Math.pow(Math.max(.001,to[i])/Math.max(.001,v),u);return v+(to[i]-v)*u})}
function catmull(a,b,c,d,t){const t2=t*t,t3=t2*t;return .5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t2+(-a+3*b-3*c+d)*t3)}
function tourUnwrap(base,v){return base+(((v-base+540)%360)-180)}
function interpolate(seg,t,stops){const a=tourPoints[Math.max(0,seg-1)],b=tourPoints[seg],c=tourPoints[seg+1],d=tourPoints[Math.min(tourPoints.length-1,seg+2)];const u=stops?smoothstep(t):t;
 return b.map((val,i)=>{const angular=[3,4,5].includes(i),cv=angular?tourUnwrap(val,c[i]):c[i];if(stops)return angular?val+(cv-val)*u:val+(c[i]-val)*u;const av=angular?val+(val-tourUnwrap(val,a[i])):a[i];const dv=angular?cv+(tourUnwrap(cv,d[i])-cv):d[i];const value=catmull(av,val,cv,dv,u);return i===6?Math.max(.001,value):value});}
function arcTable(nseg){const segs=[],totals=[0];for(let i=0;i<nseg;i++){const distances=[0];let prev=interpolate(i,0,false);for(let j=1;j<=24;j++){const p=interpolate(i,j/24,false);distances.push(distances[j-1]+tourCost(prev,p));prev=p}const len=Math.max(.001,distances[24]);segs.push({distances,len});totals.push(totals[i]+len)}return{segs,totals,total:totals[nseg]}}
function stopTour(){tourPlaying=false;if(tourFrame)cancelAnimationFrame(tourFrame);tourFrame=0;$('tour').textContent='🎬 TOUR'}
function playTour(){if(tourPoints.length<2)return;stopPlay();stopTour();const from=tourVector(),first=tourPoints[0],per=limit(finite(shared.ts,5),.1,120)*1000,stops=!!shared.tp,nseg=tourPoints.length-1,entry=tourCost(from,first)>.05?per:0,start=performance.now(),arc=stops?null:arcTable(nseg);
 tourPlaying=true;$('tour').textContent='Ⅱ PAUSE';function frame(now){if(!tourPlaying)return;const elapsed=Math.max(0,now-start);
 if(elapsed<entry){setTourPoint(approach(from,first,elapsed/entry));tourFrame=requestAnimationFrame(frame);return}
 const p=limit((elapsed-entry)/(per*nseg),0,1);if(p>=1){setTourPoint(tourPoints.at(-1));stopTour();return}
 let seg,t;if(stops){const cursor=p*nseg;seg=Math.min(nseg-1,Math.floor(cursor));t=cursor-seg}else{const easing=smoothstep(p),target=easing*arc.total;seg=0;while(seg<nseg-1&&target>arc.totals[seg+1])seg++;const table=arc.segs[seg].distances,local=target-arc.totals[seg];let j=0;while(j<23&&local>table[j+1])j++;const fraction=(local-table[j])/Math.max(.000001,table[j+1]-table[j]);t=(j+limit(fraction,0,1))/24}
 setTourPoint(interpolate(seg,t,stops));tourFrame=requestAnimationFrame(frame)}tourFrame=requestAnimationFrame(frame)}
                                                                                               
const surface=$('surface'),pointers=new Map();
function point(ev){return{x:ev.clientX,y:ev.clientY,button:ev.button,shift:ev.shiftKey}}
function metrics(){const v=[...pointers.values()];if(v.length<2)return null;const[a,b]=v;return{cx:(a.x+b.x)/2,cy:(a.y+b.y)/2,span:Math.hypot(a.x-b.x,a.y-b.y)}}
function begin(){if(pointers.size>=2){const m=metrics();gest={type:'pinch',...m,camD:camera.d,pan:camera.m.slice()};return}if(pointers.size===1){const p=[...pointers.values()][0];gest={type:p.button===2?'pan':p.shift?'roll':'orbit',...p,o:camera.o.slice(),pan:camera.m.slice()}}else gest=null}
function interrupt(){stopTour()}                                          
surface.addEventListener('pointerdown',ev=>{ev.preventDefault();ev.stopPropagation();interrupt();pointers.set(ev.pointerId,point(ev));try{surface.setPointerCapture(ev.pointerId)}catch{}begin()});
surface.addEventListener('pointermove',ev=>{if(!pointers.has(ev.pointerId))return;ev.preventDefault();ev.stopPropagation();pointers.set(ev.pointerId,point(ev));if(pointers.size>1){const m=metrics();if(!gest||gest.type!=='pinch')begin();if(!gest||!m)return;camera.d=zoomDistance(gest.camD*Math.max(.001,gest.span)/Math.max(.001,m.span));const c=camMath();const ss=Math.max(.00001,gest.camD*.0024),dx=m.cx-gest.cx,dy=m.cy-gest.cy,panDirection=mesh36?-1:1;camera.m=gest.pan.map((v,i)=>v+[c.right.x,c.right.y,c.right.z][i]*dx*ss*panDirection+[c.up.x,c.up.y,c.up.z][i]*(-dy*ss*panDirection));render();return}
 if(!gest||gest.type==='pinch')begin();if(!gest)return;const dx=ev.clientX-gest.x,dy=ev.clientY-gest.y;
 if(gest.type==='orbit'){camera.o[0]=gest.o[0]+(mesh36?-dx:dx)*.32;camera.o[1]=limit(gest.o[1]+(mesh36 && qs.get('dragY')!=='reverse'?dy:-dy)*.24,-179,179)}
 else if(gest.type==='roll'){camera.o[2]=gest.o[2]+dx*.3}
 else if(gest.type==='pan'){const c=camMath(),scale=Math.max(.00001,camera.d*.0024);camera.m=gest.pan.map((v,i)=>v+[c.right.x,c.right.y,c.right.z][i]*dx*scale+[c.up.x,c.up.y,c.up.z][i]*(-dy*scale))}render()});
function end(ev){if(!pointers.has(ev.pointerId))return;ev.preventDefault();pointers.delete(ev.pointerId);begin()}
for(const name of ['pointerup','pointercancel','lostpointercapture'])surface.addEventListener(name,end);
surface.addEventListener('wheel',e=>{e.preventDefault();e.stopPropagation();camera.d=zoomDistance(camera.d*(e.deltaY>0?1.085:1/1.085));render()},{passive:false});
surface.addEventListener('contextmenu',e=>e.preventDefault());
['mousedown','mouseup','mousemove','click','dblclick'].forEach(n=>surface.addEventListener(n,e=>{e.stopPropagation();if(n==='dblclick')e.preventDefault()}));
$('play').addEventListener('click',togglePlay);$('home').addEventListener('click',home);
                                                                                              
const brand=$('brand');if(brand){brand.addEventListener('click',()=>{
 const opened=!brand.classList.contains('expanded');brand.classList.toggle('expanded',opened);
 brand.setAttribute('aria-expanded',String(opened));
 if(qs.get('labeldesktop')==='1'&&!canRunDesktopMorph())return;
 const selected=qs.get('labelfx')||(qs.get('gpu20k')==='1'?'gpu20k':qs.get('morph')==='1'?'morph':'none');
                                                                                             
                                                                                
 const phoneLayout=window.matchMedia('(max-width:600px)').matches;
 const playableLabel=selected==='morph'||(selected==='gpu20k'&&canRun20K());
 if(playableLabel){
   window.dispatchEvent(new CustomEvent('xyz-brand-label',{detail:{mode:selected}}));
 }else if(selected!=='gpu20k'&&!Array.isArray(shared.fxButtons)&&phoneLayout&&(qs.get('fxui')==='1'||!!shared.ef)){
   window.xyzViewPlayFX?.();
 }
});}

if(tourPoints.length>=2&&qs.get('tourui')!=='0'){$('tour').hidden=false;$('tour').addEventListener('click',()=>tourPlaying?stopTour():playTour())}
const videoSrc=typeof shared.vu==='string' ? (/^https:\/\//i.test(shared.vu)?shared.vu:(/^\/VIEWER\/video\/[\w.-]+\.mp4$/i.test(shared.vu)?'https://3xyzmedia.github.io'+shared.vu:'')) : '';
if(videoSrc&&qs.get('videoui')!=='0'){$('video').hidden=false;$('video').addEventListener('click',()=>{$('videoBox').hidden=false;$('player').src=videoSrc;$('player').play().catch(()=>{})});$('closeVideo').addEventListener('click',()=>{$('videoBox').hidden=true;$('player').pause()})}
                                                                                    
if(videoSrc&&shared.vo&&qs.get('videoui')!=='0'){
 $('videoBox').hidden=false;$('player').src=videoSrc;
 const videoGesture=e=>{if(e.isTrusted&&!$('videoBox').hidden){$('player').play().catch(()=>{});window.removeEventListener('pointerdown',videoGesture,true)}};
 window.addEventListener('pointerdown',videoGesture,true);
}
                                                                                    
function injectRuntime(){const script=document.createElement('script');script.src='./krpano.js';script.onload=loadKrpano;script.onerror=()=>showError('krpano.js недоступен.');document.head.appendChild(script)}
const lunarModel = mesh36 === 'https://3xyzmedia.github.io/3xyzmedia-viewer/moon/Moon.glb';
if(lunarModel){
 if(shared.zt==null)shared.zt=1;
 if(!qs.has('v')&&qs.get('fxui')!=='0'){
  shared.ef=1;
  shared.fxButtons=[1,4,8];
 }
 document.documentElement.classList.add('xyz-native-moon');
 $('percent').textContent='…';
 $('phase').textContent='Подключение лунного 3D…';
 function moonLoadIssue(text){
  $('phase').textContent=text;
  if($('moonRetry67'))return;
  const retry=document.createElement('button');
  retry.id='moonRetry67';
  retry.type='button';
  retry.textContent='Повторить';
  retry.onclick=()=>location.reload();
  $('phase').after(retry);
 }
 const moonTimeout=setTimeout(()=>moonLoadIssue('Не удаётся открыть 3D. Можно повторить загрузку.'),18000);
 const getPose=()=>({...camera,p:[...camera.p],m:[...camera.m],o:[...camera.o]});
 let captureHome=qs.has('moonstart')||!qs.has('v');
 const setPose=pose=>{
  Object.assign(camera,pose);
  if(captureHome){Object.assign(initial,pose);captureHome=false}
  render();
 };
 import('../moon/native-moon.js?v=69.1').then(module=>module.openMoon($('pano'),camMath,{
  getPose,setPose,light:qs.get('moonlight')!=='0',
  pause:()=>{stopPlay();stopTour()},
  effects:{
   load:()=>import(new URL('../v50/mesh-fx52.js?v=69.1',document.baseURI)),
   label:new URL('../v19/LABEL_RGB_20000.xyzrgb.bin',document.baseURI),
  },
 })).then(draw=>{
  drawMesh36=draw;
  try {window.xyzMoon64?.initialize();}
  catch(error){console.warn('Луна: начальный ракурс недоступен',error)}
  for(const name of ['pointerdown','wheel'])surface.addEventListener(name,()=>window.xyzMoonNative64.stop(),{passive:true});
  for(const id of ['home','play','tour'])$(id).addEventListener('click',()=>window.xyzMoonNative64.stop(),true);
  render();
  clearTimeout(moonTimeout);
  $('moonRetry67')?.remove();
  window.xyzViewerLoaded();
 }).catch(e=>{
  clearTimeout(moonTimeout);
  clearInterval(meter);
  moonLoadIssue('Луна: '+(e.message||'ошибка загрузки 3D.'));
  console.error(e);
 });
}else if(window.xyzElkaBoot){
 $('phase').textContent='Загрузка ёлки…';
 import('../elka/public-vk.mjs').then(module=>module.openPublicElka(
  $('pano'),()=>{
   const [x,y,z]=camera.p.map((p,i)=>p+camera.m[i]);
   return {...camMath(),axis:camera.u,target:{x,y,z}};
  },
  'https://raw.githubusercontent.com/3XyzMedia/3d-models/main/model/Elka.glb',
 )).then(draw=>{
  drawMesh36=draw;
  window.dispatchEvent(new Event('mesh-fx-ready'));
  window.xyzViewerLoaded();
 }).catch(error=>{clearInterval(meter);showError('Ёлка: '+error.message);console.error(error);});
}else if(mesh36){import(new URL('../v50/mesh52.js',document.baseURI).href).then(m=>{
 $('phase').textContent='Загрузка GLB…';
 return m.openMesh(mesh36,$('pano'),()=>({...camMath(),axis:camera.u}));
}).then(draw=>{drawMesh36=draw;window.xyzViewerLoaded()}).catch(e=>{clearInterval(meter);showError('GLB: '+e.message)})}else injectRuntime();
})();

