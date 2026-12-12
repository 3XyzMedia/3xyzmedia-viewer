import {installSequence} from './sequence58.js';
import {furnishRoom} from './details58.js';
import {finishRoom} from './finish57.js';
import {cinematic} from './cine.js';
export function installRoom(root,clock,particles,render){
 const get=n=>root.getObjectByName(n),cine=cinematic(root),beam=get('IncidentBeam'),painting=get('ThistlePainting'),poster=root.children.find(o=>o.name.toLowerCase().includes('floyd')&&o.isMesh);
 const v=(x,y,z)=>root.position.clone().set(x,y,z),moon=get('Moon').position;
 let scene=root;while(scene.parent)scene=scene.parent;scene.environmentIntensity=.38;const treeKey=get('Warmtreekey');if(treeKey)treeKey.intensity*=.68;const fill=get('Fill');if(fill)fill.intensity*=.64;
 get('RoomFireSource').visible=false;
 root.traverse(o=>{if(/^Spectrum_/.test(o.name))o.visible=false});
 function rod(a,b,width,color){
   const o=beam.clone();o.material=beam.material.clone();o.material.color.set(color);o.material.emissive.set(color);o.material.emissiveIntensity=1.4;o.visible=true;
   o.position.copy(a).lerp(b,.5);o.scale.set(width,a.distanceTo(b),width);o.quaternion.setFromUnitVectors(v(0,1,0),b.clone().sub(a).normalize());root.add(o);return o;
 }
 const shell=[];for(const x of [-4.25,4.25]){const p=v(x,0,-2.55),q=v(x,3.8,-2.55),r=v(x,3.8,1.8);shell.push(rod(p,q,.009,0x897251),rod(q,r,.009,0x897251))}
 shell.push(rod(v(-4.25,3.8,-2.55),v(4.25,3.8,-2.55),.009,0x897251));
 moon.x+=1.38;
 const artBar=v(0,.66,.09).applyQuaternion(painting.quaternion).add(painting.position);
 const artBarEnd=v(.49,0,0).applyQuaternion(painting.quaternion);
 const artLamp=rod(artBar.clone().sub(artBarEnd),artBar.clone().add(artBarEnd),.012,0xffbb65);
 artLamp.material.emissiveIntensity=1.6;
 const ray=rod(moon,v(.48,2,-1.55),.014,0xf2f5ff);ray.visible=false;beam.visible=false;
 const sky=document.getElementById('glbScene36');if(sky)sky.style.background='center / cover url("'+new URL('./sky55.jpg',import.meta.url).href+'")';
 const crown=ray.clone();
 const prismShape=get('TablePrism');
 crown.geometry=prismShape.geometry.clone();crown.geometry.computeBoundingBox();
 const center=crown.geometry.boundingBox.getCenter(v(0,0,0));crown.geometry.translate(-center.x,-center.y,-center.z);
 crown.name='TreePrism';crown.visible=true;crown.position.set(2.99,3.31,-1.15);crown.scale.setScalar(.78);crown.quaternion.identity();
 crown.material=prismShape.material.clone();crown.material.transparent=true;crown.material.depthWrite=false;crown.material.opacity=.58;crown.material.metalness=.6;crown.material.roughness=.14;crown.material.envMapIntensity=1.2;
 crown.material.onBeforeCompile=shader=>{
   shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
     float rim=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.1);
     outgoingLight=mix(outgoingLight*.34,totalEmissiveRadiance*1.35,rim);
     diffuseColor.a*=.54+.46*rim;
     #include <opaque_fragment>`);
 };
 root.add(crown);
 const movePrism=furnishRoom(root,rod,prismShape,crown);
 const colors=[0xff163d,0xff790e,0xffdc27,0x31ff60,0x17cafb,0x5352ff,0xd535ff];
 // Tapered spectrum volumes share geometry. Angle-dependent haze softens the silhouette.
 const segments=12,verts=[],normals=[],coords=[];
 const rim=i=>[Math.cos(i*2*Math.PI/segments),1,Math.sin(i*2*Math.PI/segments)];
 for(let i=0;i<segments;i++){
   verts.push(0,0,0,...rim(i+1),...rim(i));
   for(const j of [i+.5,i+1,i]){const n=rim(j);normals.push(n[0],-.12,n[2])}
   coords.push(.5,0,1,1,0,1);
 }
 const volume=ray.geometry.clone(),Attr=get('SnowFir').geometry.attributes.position.constructor;
 for(const key of Object.keys(volume.attributes))volume.deleteAttribute(key);
 volume.setIndex(null);
 volume.setAttribute('position',new Attr(new Float32Array(verts),3));
 volume.setAttribute('normal',new Attr(new Float32Array(normals),3));
 volume.setAttribute('uv',new Attr(new Float32Array(coords),2));
 const fans=colors.map(color=>{
   const o=ray.clone();o.geometry=volume;o.position.copy(crown.position);o.material=ray.material.clone();
   o.material.color.set(0x000000);o.material.emissive.set(color);o.material.emissiveIntensity=1.13;
   o.material.transparent=true;o.material.depthWrite=false;o.material.side=0;o.material.blending=2;
   o.material.onBeforeCompile=shader=>{
     shader.vertexShader='varying float beamT;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n beamT=position.y;');
     shader.fragmentShader='varying float beamT;\n'+shader.fragmentShader.replace('#include <opaque_fragment>','diffuseColor.a *= (.20+.80*sqrt(max(0.,1.-abs(dot(normal,normalize(vViewPosition)))))) * smoothstep(0.,.07,beamT) * (1.-smoothstep(.76,1.,beamT));\n#include <opaque_fragment>');
   };
   o.frustumCulled=false;root.add(o);return o;
 });
 const lights=[];root.traverse(o=>{if(/^(Bauble|Fairy|Garland)_/.test(o.name)){o.material=o.material.clone();if(o.name.startsWith('Bauble_'))o.material.emissive.copy(o.material.color);else o.material.emissive.set(colors[lights.length%7]);lights.push(o)}});
 const finish=finishRoom(root,rod,painting,lights);
 painting.material=painting.material.clone();painting.material.emissiveMap=painting.material.map;painting.material.transparent=true;painting.material.depthWrite=false;painting.material.roughness=1;painting.material.metalness=0;painting.material.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n vec2 edge=min(vMapUv,1.-vMapUv);diffuseColor.a*=smoothstep(0.,.014,min(edge.x,edge.y));').replace('#include <opaque_fragment>',`
 float pool57=exp(-pow((vMapUv.x-.5)*1.6,2.))*(.64+.48*smoothstep(.04,1.,vMapUv.y));
 outgoingLight=mix(outgoingLight*.38,diffuseColor.rgb*vec3(1.37,1.10,.86)*pool57,.78);
 #include <opaque_fragment>`)};
 if(poster){poster.material=poster.material.clone();poster.material.transparent=true;poster.material.depthWrite=false;poster.material.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n diffuseColor.a*=smoothstep(.012,.13,max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b)));diffuseColor.rgb*=vec3(.86,1.,1.09)*(.91+.09*sin(gl_FragCoord.y*1.6));')}}
 const animate=installSequence(root,rod,ray,moon,crown,poster);
 // Batched camera-facing halos. A single draw call covers the tree and tripod.
 const halo=ray.clone(),geo=halo.geometry=ray.geometry.clone(),attr=get('SnowFir').geometry.attributes.position.constructor;
 for(const k of Object.keys(geo.attributes))geo.deleteAttribute(k);geo.setIndex(null);
 const pts=[],uv=[],phase=[];lights.forEach((o,i)=>{for(const [x,y] of [[-1,-1],[1,-1],[-1,1],[-1,1],[1,-1],[1,1]]){pts.push(...o.position.toArray());uv.push(x,y);phase.push(i,o.name.startsWith('Garland')?1:0)}});
 geo.setAttribute('position',new attr(new Float32Array(pts),3));geo.setAttribute('uv',new attr(new Float32Array(uv),2));geo.setAttribute('lamp',new attr(new Float32Array(phase),2));
 const timer={value:0},lampOn={value:0},level={value:-1};halo.position.set(0,0,0);halo.scale.setScalar(1);halo.quaternion.identity();halo.frustumCulled=false;halo.renderOrder=3;halo.material=ray.material.clone();halo.material.transparent=true;halo.material.depthWrite=false;halo.material.blending=2;halo.material.side=2;
 halo.material.onBeforeCompile=sh=>{Object.assign(sh.uniforms,{timer,lampOn,level});sh.vertexShader=`attribute vec2 lamp;uniform float timer,lampOn,level;varying vec2 q;varying float id,intensity;void main(){q=uv;id=lamp.x;float pulse=.8+.2*sin(timer*2.7+id*2.39);intensity=pulse*max(lampOn,max(lamp.y,(level<0.?0.:step(level,position.y))));vec4 mv=modelViewMatrix*vec4(position,1.);mv.xy+=q*length(modelMatrix[0].xyz)*(.112+.030*sin(id));gl_Position=projectionMatrix*mv;}`;sh.fragmentShader=`varying vec2 q;varying float id,intensity;void main(){float r=dot(q,q);vec3 c=.54+.46*cos(6.283*(id*.381+vec3(0.,-.333,-.667)));if(mod(id,3.)<1.)c=vec3(1.,.53,.09);float a=exp(-5.*r)*.64+exp(-23.*r);gl_FragColor=vec4(mix(c,vec3(1.,.91,.73),exp(-36.*r)),a*intensity*1.65);}`};root.add(halo);
 const settings={seconds:6,brightness:1,sweep:1,tempo:1,outline:false,shareRoom:false};let start=null,litUntil=0,fire=true,home=null,focusName='',flight=0,treeOrbit=null;
 const lab=document.getElementById('clockLab49');
 const ctrl=document.createElement('button');ctrl.type='button';
 const share=document.createElement('input');share.type='checkbox';
 if(lab){
   lab.append(ctrl);
   const row=document.createElement('label');row.style.display='block';
   row.append(share,' Передавать кнопку «Комната / Космос» зрителю');lab.append(row);
 }else{
   const bar=document.getElementById('fxShortcuts');
   const group=document.createElement('div');group.style.cssText='position:fixed;left:12px;bottom:128px;z-index:18';
   (bar?.parentElement||document.body).append(group);group.append(ctrl);
 }
 function sync(){shell.forEach(o=>o.visible=settings.outline);ctrl.hidden=!lab&&!settings.shareRoom;ctrl.textContent=settings.outline?'Комната → Космос':'Космос → Комната';ctrl.setAttribute('aria-pressed',String(settings.outline));share.checked=settings.shareRoom}
 share.onchange=()=>{settings.shareRoom=share.checked;sync()};
 ctrl.onclick=()=>{settings.outline=!settings.outline;sync()};sync();
 const ranges=[['seconds','Полночь, секунд',3,12],['brightness','Яркость спектра',.35,1.8],['sweep','Размах веера',.35,1],['tempo','Темп гирлянды',.4,2]];
 if(lab)for(const [key,title,min,max] of ranges){const row=document.createElement('label'),input=document.createElement('input');row.style.display='block';row.textContent=title;input.type='range';input.min=min;input.max=max;input.step=.05;input.value=settings[key];input.dataset.midnight=key;input.oninput=()=>settings[key]=Number(input.value);row.append(input);lab.append(row)}
 function restore(s){const p=s?.midnight55;if(p){for(const [k,,lo,hi] of ranges)if(Number.isFinite(p[k])){settings[k]=Math.max(lo,Math.min(hi,p[k]));const el=lab?.querySelector('[data-midnight="'+k+'"]');if(el)el.value=settings[k]}settings.shareRoom=p.shareRoom===true;settings.outline=!!p.outline;sync()}if(typeof s?.roomFire==='boolean')fire=s.roomFire}
 function focus(name,done){
  const cam=window.clockCamera49;if(!cam?.focus)return;cam.pause();const src=cam.pose();let dst;
  treeOrbit=null;
  if(focusName===name&&home){dst=home;home=null;focusName='';done=null}else{home=home||src;focusName=name;const p=name==='SnowFir'?root.localToWorld(v(2.99,1.77,-1.15)):get(name).getWorldPosition(v(0,0,0));dst={p:p.toArray(),o:[name==='ThistlePainting'?24:0,name==='SnowFir'?8:1,0],d:(name==='MidnightClock'?19:name==='SnowFir'?45:36)*(innerWidth<600?1.4:1)}}
  const token=++flight,t0=performance.now();function step(t){if(token!==flight)return;let k=Math.max(0,Math.min(1,(t-t0)/800));k=k*k*(3-2*k);const mix=(a,b)=>a+(b-a)*k;cam.focus({p:src.p.map((a,i)=>mix(a,dst.p[i])),o:src.o.map((a,i)=>mix(a,dst.o[i])),d:mix(src.d,dst.d)});if(k<1)requestAnimationFrame(step);else done?.()}requestAnimationFrame(step)
 }
 let last=0;
 function frame(now){requestAnimationFrame(frame);if(now-last<30)return;last=now;
 const on=!['fxToggle','toolEffects'].some(id=>document.getElementById(id)?.getAttribute('aria-pressed')==='false'),t=now*.001;
 if(treeOrbit&&on){
   const cam=window.clockCamera49;
   if(cam?.busy())treeOrbit=null;
   else if(cam){const pose=treeOrbit.pose;cam.focus({...pose,o:[(pose.o[0]+(now-treeOrbit.since)*.013)%360,pose.o[1],pose.o[2]]})}
 }
 const treeClose=focusName==='SnowFir';
 crown.rotation.y=t*.83;crown.rotation.z=.12*Math.sin(t*.8);crown.material.emissive.setHSL((t*.17)%1,.96,.29);crown.material.emissiveIntensity=treeClose?1.25:.8;
 let p=start===null?-1:(now-start)/(1000*settings.seconds);
 if(p>=1){litUntil=start+settings.seconds*1000+5000;start=null;p=-1}
 const afterglow=Math.max(0,Math.min(1,(litUntil-now)/680)),lightStrength=treeClose?1:afterglow;
 cine(t,p,fire&&on);movePrism(t);
 const activeProgress=on?p:-1;
 const u=Math.max(0,Math.min(1,(p-.602)/.27));
 const height=3.12-(.35+2.29*settings.sweep)*(.5-.5*Math.cos(u*2*Math.PI));
 const scan=p>.605&&p<.891,completed=p>.738;
 const treePower=Math.max(lightStrength,p>.607?Math.min(1,(p-.607)*9):0);
 timer.value=t*settings.tempo;lampOn.value=completed?1:lightStrength;
 level.value=-1;halo.visible=on;
 // Lighting propagates downwards. The first pass latches the bulbs along its path.
 if(on&&p>.605&&p<.738){lampOn.value=0;level.value=height; }
 fans.forEach((o,i)=>{
   o.visible=on&&scan;if(!o.visible)return;
   const target=v(2.99+(i-3)*.068,height+(3-i)*.076,-.59+(i-3)*.045);
   o.quaternion.setFromUnitVectors(v(0,1,0),target.clone().sub(crown.position).normalize());
   o.scale.set(.091,crown.position.distanceTo(target),.109);
   o.material.opacity=Math.min(.60,settings.brightness*.56);
 });
 animate({progress:activeProgress,t,brightness:settings.brightness,height,treePower:on?treePower:0,posterPower:on?afterglow:0});
 lights.forEach((o,i)=>{
   const gar=o.name.startsWith('Garland');
   const strength=gar?1:Math.max(lightStrength,p>.605&&(completed||o.position.y>height-.12)?1:0);
   o.material.emissiveIntensity=on?strength*(o.name.startsWith("Bauble_")?.41:1.75)*(.54+.92*(.5+.5*Math.sin(t*settings.tempo*2.7+i*2.39))):0;
   if(o.name.startsWith('Fairy_'))o.visible=on&&strength>.025;
 });
 finish(t,fire&&on,on?treePower:0);
 painting.material.emissive.setHSL(focusName==='ThistlePainting'?(t*.12)%1:.105,.57,focusName==='ThistlePainting'?.29:.15);render()
 }
 // The interaction surface is a sibling of the render canvas.
 // Cancel both the flight and auto-orbit before the camera receives the gesture.
 const interruptTree=event=>{
   if(focusName!=='SnowFir'||!event.target.closest?.('#surface,#pano,#glbScene36'))return;
   treeOrbit=null;
   flight++;
 };
 for(const name of ['pointerdown','touchstart','wheel'])
   document.addEventListener(name,interruptTree,{capture:true,passive:true});
 requestAnimationFrame(frame);
 return {midnight(){start=performance.now();litUntil=0},tree(){focus('SnowFir',()=>{const cam=window.clockCamera49;if(cam)treeOrbit={pose:cam.pose(),since:performance.now()}})},art:()=>focus('ThistlePainting'),time(){focus('MidnightClock',()=>{clock.apply({11:false});clock.toggleHands55()})},restore,roomState:()=>({roomFire:fire,midnight55:{...settings}}),turnFire:on=>fire=on,get fire(){return fire}};
}
