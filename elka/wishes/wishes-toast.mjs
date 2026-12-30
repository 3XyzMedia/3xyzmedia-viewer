import {
 Renderer, Scene, Camera, Group, Mesh, Geometry, Attribute, Physical, Basic,
 Ambient, Directional, Texture, Instances
} from './scene-vk.mjs';

const clamp = t => Math.max(0, Math.min(1, t));
const ease = t => { const p = clamp(t); return p*p*(3-2*p); };
const mix = (a,b,t) => a+(b-a)*t;
const tau = Math.PI*2;
const contact = 1.86;

function createGlassClink() {
 let audio;
 const pending=new Set();
 function arm(){
  const Audio=window.AudioContext||window.webkitAudioContext;
  if(!Audio)return;
  try{
   audio ||=new Audio();
   if(audio.state==='suspended')audio.resume().catch(()=>{});
  }catch{}
 }
 function cancel(){
  for(const ring of pending){
   try{ring.stop();}catch{}
  }
  pending.clear();
 }
 function schedule(delay){
  if(!audio||audio.state==='closed')return;
  const start=audio.currentTime+delay;
  const peaks=[[1683,.10,.53],[2729,.17,.72],[3927,.095,.43],[5291,.078,.26],[6817,.035,.15]];
  for(const [offset,multiplier,intensity] of [[0,1,1],[.014,1.043,.42]]){
   for(const [frequency,gain,length] of peaks){
    const t=start+offset;
    const ring=audio.createOscillator(), envelope=audio.createGain();
    ring.type='sine';
    ring.frequency.setValueAtTime(frequency*multiplier,t);
    envelope.gain.setValueAtTime(.0001,t);
    envelope.gain.exponentialRampToValueAtTime(gain*intensity*1.8,t+.0015);
    envelope.gain.exponentialRampToValueAtTime(gain*intensity*.648,t+length*.22);
    envelope.gain.exponentialRampToValueAtTime(.0001,t+length);
    ring.connect(envelope);
    envelope.connect(audio.destination);
    pending.add(ring);
    ring.onended=()=>{pending.delete(ring);ring.disconnect();envelope.disconnect();};
    ring.start(t);ring.stop(t+length+.006);
   }
  }
 }
 return {arm,cancel,schedule};
}

function lathe(profile, segments = 48) {
 const positions = [], indices = [];
 for(const [radius,y] of profile){
  for(let n=0;n<segments;n++){
   const a = n*tau/segments;
   positions.push(radius*Math.cos(a),y,radius*Math.sin(a));
  }
 }
 for(let row=0;row<profile.length-1;row++){
  for(let n=0;n<segments;n++){
   const a=row*segments+n,b=row*segments+(n+1)%segments;
   indices.push(a,a+segments,b,b,a+segments,b+segments);
  }
 }
 const mesh=new Geometry();
 mesh.setIndex(indices);
 mesh.setAttribute('position',new Attribute(new Float32Array(positions),3));
 mesh.computeVertexNormals();
 return mesh;
}

function reflectionMap() {
 const canvas=document.createElement('canvas');
 canvas.width=512;
 canvas.height=256;
 const ctx=canvas.getContext('2d');
 const base=ctx.createLinearGradient(0,0,0,256);
 base.addColorStop(0,'#2a4160');
 base.addColorStop(.45,'#0c182b');
 base.addColorStop(1,'#080609');
 ctx.fillStyle=base;
 ctx.fillRect(0,0,512,256);
 for(const [x,y,w,h,color] of [
  [42,31,17,144,'#c7e9ff'],[114,43,33,81,'#455ce4'],
  [229,47,19,136,'#ffe8be'],[292,76,45,56,'#bc5825'],
  [410,25,11,166,'#e1f3ff'],[482,36,13,111,'#91dfeb']
 ]){
  ctx.shadowBlur=10;
  ctx.shadowColor=color;
  ctx.fillStyle=color;
  ctx.fillRect(x,y,w,h);
 }
 const texture=new Texture(canvas);
 texture.mapping=303; // Three.js EquirectangularReflectionMapping.
 texture.colorSpace='srgb';
 texture.needsUpdate=true;
 return texture;
}

function prepareGlasses(scene) {
 const shell=new Physical({color:0xe6f4ff,transparent:true,opacity:.125,
  roughness:.028,metalness:.08,clearcoat:1,clearcoatRoughness:.025,depthWrite:false,side:2,envMapIntensity:1.14});
 const glassEdge=new Physical({color:0xc9eaff,roughness:.045,metalness:.22,
  transparent:true,opacity:.69,clearcoat:1,clearcoatRoughness:.025,envMapIntensity:2.4});
 const drink=new Physical({color:0xb15b0c,emissive:0x9a3e04,emissiveIntensity:.32,transparent:true,opacity:.86,roughness:.28,
  metalness:.05,clearcoat:1,depthWrite:false,side:2,envMapIntensity:.97});
 const foam=new Physical({color:0xffe6aa,transparent:true,opacity:.82,roughness:.49,depthWrite:false});
 const bubbleMaterial=new Basic({color:0xffe4af,transparent:true,opacity:.77,depthWrite:false});
 const glassGeo=lathe([[0,-1.28],[.48,-1.28],[.56,-1.25],[.56,-1.2],[.46,-1.16],
  [.24,-1.14],[.09,-1.09],[.064,-.97],[.058,-.27],[.073,-.16],
  [.18,-.075],[.26,.04],[.34,.22],[.403,.5],[.444,.85],[.461,1.22],
  [.46,1.54],[.449,1.56],[.426,1.56],[.42,1.53],[.426,1.22],
  [.408,.87],[.369,.51],[.307,.23],[.21,.07],[.1,.025],[0,.025]]);
 const lipGeo=lathe([[.416,1.548],[.433,1.534],[.451,1.535],[.466,1.552],
  [.453,1.575],[.433,1.576],[.416,1.548]]);
 const drinkGeo=lathe([[0,.06],[.16,.06],[.21,.12],[.294,.29],[.35,.53],[.393,.81],
  [.405,.94],[.399,.96],[.35,.941],[.19,.93],[0,.928]]);
 const foamGeo=lathe([[0,-.025],[.24,-.025],[.375,-.012],[.404,.003],
  [.392,.03],[.31,.048],[.19,.055],[0,.04]]);
 const sphere=lathe(Array.from({length:9},(_,i)=>[Math.sin(i*Math.PI/8),-Math.cos(i*Math.PI/8)]),12);
 const dummy=new Group();
 return [-1,1].map(side=>{
  const glass=new Group();
  const drinkMesh=new Mesh(drinkGeo,drink);
  const surface=new Mesh(foamGeo,foam.clone());
  const bubbles=new Instances(sphere,bubbleMaterial,64);
  const wall=new Mesh(glassGeo,shell);
  const rim=new Mesh(lipGeo,glassEdge);
  wall.renderOrder=4;
  rim.renderOrder=5;
  drinkMesh.renderOrder=1;
  surface.renderOrder=2;
  bubbles.renderOrder=3;
  bubbles.frustumCulled=false;
  glass.add(drinkMesh,surface,bubbles,wall,rim);
  scene.add(glass);
  return {side,glass,drinkMesh,surface,bubbles,dummy};
 });
}

function updateGlass({side,glass,drinkMesh,surface,bubbles,dummy}, t, reduced) {
 const meet=ease((t-.36)/1.50);
 const leave=ease((t-1.95)/1.20);
 const impact=t-contact;
 const foam=impact<0?0:ease(impact/.19)*Math.exp(-impact*.68);
 const slosh=impact<0?0:Math.sin(impact*11)*Math.exp(-impact*2.35)*.19;
 glass.position.set(side*(reduced?1.09:mix(1.95,.895,meet)+.52*leave),
  reduced?0:-.16+.15*meet-.1*leave,side*.075);
 glass.rotation.set(-.04+side*.065,-side*.19,
  side*(reduced?.04:mix(.06,.30,meet)-.18*leave)+slosh*.32);
 surface.position.y=.945+foam*.06;
 drinkMesh.rotation.z=slosh*.54;
 surface.rotation.z=slosh;
 surface.scale.y=1+foam*2.2;
 surface.material.opacity=.52+foam*.44;
 for(let index=0;index<64;index++){
  const a=index*2.399963;
  let y,r,size;
  if(index<44){
   const f=(t*(.24+(index%8)*.04)+index*.381+side*.19+2)%1;
   y=.08+f*.855;
   r=(.14+.24*f)*(.18+(index%11)/13);
   size=.009+(index%6)*.003;
  }else{
   const ring=(index%9)/9;
   y=.952+slosh*Math.cos(a)*ring*.4+foam*(.04+ring*.10);
   r=.38*Math.sqrt(ring);
   size=.013+(index%5)*(.003+foam*.005);
  }
  dummy.position.set(Math.cos(a)*r,y,Math.sin(a)*r);
  dummy.scale.setScalar(size);
  dummy.updateMatrix();
  bubbles.setMatrixAt(index,dummy.matrix);
 }
 bubbles.instanceMatrix.needsUpdate=true;
}

export function createElkaToast(onComplete) {
 const panel=document.createElement('section');
 panel.id='elkaToast';
 panel.hidden=true;
 panel.innerHTML='<div class="elka-toast-title" id="elkaGreeting" aria-label="С Новым годом!"><span aria-hidden="true">С НОВЫМ <br>ГОДОМ!</span></div><div class="elka-toast-glow"></div><canvas id="elkaGlasses" aria-hidden="true"></canvas>';
 document.body.append(panel);
 const text=panel.querySelector('#elkaGreeting');
 const glow=panel.querySelector('.elka-toast-glow');
 const clink=createGlassClink();
 const canvas=panel.querySelector('canvas');
 const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
 let frame=0, started=0, rig;
 function stop(){
  clink.cancel();
  cancelAnimationFrame(frame);
  frame=0;
  panel.hidden=true;
 }
 function init(){
  const renderer=new Renderer({canvas,alpha:true,antialias:true});
  renderer.setClearColor(0,0);
  const scene=new Scene();
  const camera=new Camera(33,1.65,.1,80);
  scene.environment=reflectionMap();
  scene.add(new Ambient(0xb9c7ff,1.12));
  const key=new Directional(0xffddb4,3);
  key.position.set(-2,3,5);
  const edge=new Directional(0x9eceff,3.8);
  edge.position.set(3,2,-4);
  scene.add(key,edge);
  return {renderer,scene,camera,glasses:prepareGlasses(scene)};
 }
 function draw(now){
  const t=(now-started)/1000;
  if(t>6.35){stop();onComplete?.();return;}
  const reduced=reducedMotion.matches && !matchMedia('(max-width: 700px), (pointer: coarse)').matches;
  const enter=ease((t-.30)/.88);
  const fade=1-ease((t-4.95)/1.36);
  const toastHit=Math.exp(-((t-contact)**2)/.024);
  panel.style.opacity=String(fade);
  text.style.opacity=String(enter*.89);
  text.style.transform=reduced?'none':
   `perspective(850px) rotateX(${12*(1-enter)}deg) rotateZ(${Math.sin(t*2.05)*1.5*enter}deg) scale(${enter*(1+.035*Math.sin(t*7)*Math.exp(-t))})`;
  glow.style.opacity=String(.17+toastHit*.54);
  if(rig){
   const {renderer,scene,camera,glasses}=rig;
   const move=reduced?0:ease(t/5.6);
   camera.position.set(mix(-.29,.21,move),.67,mix(9.4,8.35,move)*Math.max(1,1.48/camera.aspect));
   camera.lookAt(0,.1,0);
   for(const glass of glasses)updateGlass(glass,t,reduced);
   renderer.render(scene,camera);
  }
  frame=requestAnimationFrame(draw);
 }
 function start(){
  stop();
  clink.arm();
  panel.hidden=false;
  panel.style.opacity='1';
  text.style.opacity='0';
  if(!rig){
   try{rig=init();}catch{canvas.hidden=true;}
  }
  if(rig){
   const width=Math.max(1,canvas.clientWidth),height=Math.max(1,canvas.clientHeight);
   rig.renderer.setPixelRatio(Math.min(devicePixelRatio||1,matchMedia('(pointer:coarse)').matches?1:1.5));
   rig.renderer.setSize(width,height,false);
   rig.camera.aspect=width/height;
   rig.camera.updateProjectionMatrix();
  }
  started=performance.now();
  clink.schedule(contact);
  frame=requestAnimationFrame(draw);
 }
 addEventListener('pagehide',stop);
 return {start,stop};
}
