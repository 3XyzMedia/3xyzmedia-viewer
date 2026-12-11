// Coordinates of named anchors live in the GLB. The two clocks share the same TIME driver.
export function installRoom(root,clock,particles,render,label) {
 const get=name=>root.getObjectByName(name);
 let scene=root;while(scene.parent)scene=scene.parent;scene.environmentIntensity=.37;
 const source=get('RoomFireSource');source.material=source.material.clone();
 const flames=[];root.traverse(o=>{if(/^Flame(Core)?_/.test(o.name))flames.push([o,o.scale.y,o.position.y])});
 const hearth=particles(get('RoomFireSource'),get('RoomFireSpace'),render,label);
 const beam=get('IncidentBeam'),painting=get('ThistlePainting'),snow=get('WindowSnow');
 const baubles=[],fairy=[],spectrum=[];
 root.traverse(o=>{
   if(o.name.startsWith('Bauble_')){o.material=o.material.clone();baubles.push(o)}
   if(o.name.startsWith('Fairy_')){o.material=o.material.clone();fairy.push(o)}
   if(o.name.startsWith('Spectrum_'))spectrum.push(o);
 });
 for(const o of [beam,...spectrum]){o.material=o.material.clone();o.material.transparent=true;o.material.depthWrite=false;o.visible=false}
 painting.material=painting.material.clone();painting.material.emissiveMap=painting.material.map;
 snow.material=snow.material.clone();snow.material.size=.018;snow.material.sizeAttenuation=true;
 const flakes=snow.geometry.attributes.position,original=flakes.array.slice();
 const orbColor=baubles.map(o=>o.material.color.clone());
 let start=null,fire=true,previous=0,artHome=null,roomEnabled=true;
 const roomState=()=>({roomFire:fire});
 function turnFire(on){fire=on;if(on&&!hearth.mode)hearth.start('fire');else if(!on&&hearth.mode)hearth.stop()}
 function midpoint(now){
   if(start===null)return null;
   const t=(now-start)/1000;
   if(t>12){start=null;return null}
   const d=new Date();d.setHours(23,59,54,0);d.setTime(d.getTime()+Math.min(t,6)*1000);return d;
 }
 clock.roomTime=midpoint;
 function frame(now){
   requestAnimationFrame(frame);
   const enabled=!['fxToggle','toolEffects'].some(id=>document.getElementById(id)?.getAttribute('aria-pressed')==='false');
   if(roomEnabled!==enabled){roomEnabled=enabled;if(!enabled){hearth.stop();start=null}else turnFire(fire)}
   if(now-previous<32)return;previous=now;
   const t=enabled&&start!==null?(now-start)/1000:-1;
   const fade=Math.min(1,Math.max(0,(12-t)/1.2));
   const ramp=(x)=>Math.min(1,Math.max(0,x));
   beam.visible=t>=4.5;beam.material.opacity=.79*ramp(t-4.5)*fade;
   spectrum.forEach((o,i)=>{o.visible=t>=6;o.material.opacity=.9*ramp((t-6)*2-i*.07)*fade});
   baubles.forEach((o,i)=>{const k=ramp((t-6.55-(2.72-o.position.y)*.67)*2)*fade;
     o.material.color.copy(orbColor[i]).lerp(spectrum[i%6].material.color,k);
     o.material.emissive.copy(spectrum[i%6].material.color).multiplyScalar(k*.45)});
   fairy.forEach(o=>{o.material.emissiveIntensity=.33+(t>=0&&t<5?Math.exp(-((o.position.y-.45-t*.53)**2)*14)*2:.22)});
   painting.material.emissive.setRGB(.22,.08,.28).multiplyScalar(t>8?Math.sin(Math.PI*ramp((t-8)/4)):0);
   if(enabled){for(let i=0;i<flakes.count;i++){
     const y=original[i*3+1]-1.46, speed=i%2?.15:.31;
     flakes.setXYZ(i,original[i*3]+.025*Math.sin(now*.0008+i),1.46+((y-now*.001*speed)%1.55+1.55)%1.55,original[i*3+2]);
   }flakes.needsUpdate=true}
   flames.forEach(([o,h,y],i)=>{o.visible=fire&&enabled;const v=.93+.19*Math.sin(now*.006+i)+.09*Math.sin(now*.012+i*.83);o.scale.y=h*v;o.position.y=y+h*(v-1)*.5;o.rotation.z=.12*Math.sin(now*.004+i)});
   snow.visible=enabled;
   render();
 }
 function art(){
   const cam=window.clockCamera49;if(!cam?.focus)return;
   cam.pause();if(artHome){cam.focus(artHome);artHome=null;return}
   artHome=cam.pose();const v=painting.getWorldPosition(painting.position.clone());cam.focus({p:[v.x,v.y,v.z],o:[63,2,0],d:Math.max(22,window.innerWidth<650?50:34)});
 }
 function midnight(){if(!clock.state()[11])clock.toggle(11);start=performance.now()}
 let tap=null;
 const surface=document.querySelector('#surface')||document.getElementById('pano');
 function hit(e){
   if(!tap||Math.hypot(e.clientX-tap[0],e.clientY-tap[1])>5)return;const camera=window.clockCamera49?.math();if(!camera)return;
   const rect=document.getElementById('glbScene36').getBoundingClientRect(),ndcX=((e.clientX-rect.left)/rect.width-.5)*2,ndcY=(.5-(e.clientY-rect.top)/rect.height)*2;
   const v=painting.position.clone(),mk=p=>v.clone().set(p.x,p.y,p.z),from=mk(camera.cam),slope=Math.tan(35*Math.PI/180);
   const dir=mk(camera.f).addScaledVector(mk(camera.right),ndcX*slope*rect.width/rect.height).addScaledVector(mk(camera.up),ndcY*slope);
   const a=painting.worldToLocal(from.clone()),b=painting.worldToLocal(from.add(dir)).sub(a),k=(.5-a.z)/b.z;
   if(k>0&&Math.abs(a.x+b.x*k)<.5&&Math.abs(a.y+b.y*k)<.5)art()
 }
 document.addEventListener('pointerdown',e=>{tap=e.target.closest('button,input,aside,nav,#panel')?null:[e.clientX,e.clientY]},true);
 document.addEventListener('pointerup',e=>{hit(e);tap=null},true);
 turnFire(true);clock.apply({11:true});requestAnimationFrame(frame);
 return {midnight,art,roomState,turnFire,get fire(){return fire}};
}
