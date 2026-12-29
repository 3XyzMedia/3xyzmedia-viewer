export function installCameraControls(host,view,{draw,pan,limited,near,far}){
 const pointers=new Map();
 let anchor,orbitStarted=false;
 const pitchLimit=179*Math.PI/180;
 const pair=(a,b)=>({
  x:(a.x+b.x)*.5,y:(a.y+b.y)*.5,
  distance:Math.max(8,Math.hypot(a.x-b.x,a.y-b.y))
 });
 const point=e=>({x:e.clientX,y:e.clientY});
 const zoom=(factor,from=view.distance)=>{
  if(limited)return;
  view.distance=Math.max(near,Math.min(far,from*factor));
  draw();
 };
 function resetAnchor(){
  const [a,b]=pointers.values();
  orbitStarted=false;
  anchor=b?{...pair(a,b),radius:view.distance}:a?{...a}:undefined;
 }
 host.addEventListener('pointerdown',e=>{
  if(e.pointerType==='mouse'&&e.button!==0)return;
  if(pointers.size>=2)return;
  pointers.set(e.pointerId,point(e));
  host.setPointerCapture(e.pointerId);
  resetAnchor();
 });
 host.addEventListener('pointermove',e=>{
  if(!pointers.has(e.pointerId)||!anchor)return;
  pointers.set(e.pointerId,point(e));
  const [a,b]=pointers.values();
  if(b){
   const current=pair(a,b);
   pan(current.x-anchor.x,current.y-anchor.y);
   zoom(anchor.distance/current.distance,anchor.radius);
   draw();
   resetAnchor();
   return;
  }
  const dx=a.x-anchor.x,dy=a.y-anchor.y;
  if(!orbitStarted&&Math.hypot(dx,dy)<6)return;
  orbitStarted=true;
  // Add manual motion to the current camera instead of cancelling PLAY
  // or overwriting the autorotation accumulated since pointerdown.
  view.yaw-=dx*.008;
  view.pitch=Math.max(-pitchLimit,Math.min(pitchLimit,view.pitch+dy*.007));
  anchor={...a};
  draw();
 });
 const end=e=>{if(pointers.delete(e.pointerId))resetAnchor();};
 for(const event of ['pointerup','pointercancel','lostpointercapture'])host.addEventListener(event,end);
 host.addEventListener('wheel',e=>{
  e.preventDefault();
  const units=e.deltaMode===1?16:e.deltaMode===2?host.clientHeight:1;
  zoom(Math.exp(Math.max(-400,Math.min(400,e.deltaY*units))*.002));
 },{passive:false});
}
