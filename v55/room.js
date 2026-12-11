import {cinematic} from './cine.js';
export function installRoom(root,clock,particles,render){
 const get=n=>root.getObjectByName(n),cine=cinematic(root),beam=get('IncidentBeam'),painting=get('ThistlePainting'),poster=root.children.find(o=>o.name.toLowerCase().includes('floyd')&&o.isMesh);
 const v=(x,y,z)=>root.position.clone().set(x,y,z),moon=get('Moon').position,prism=v(-.44,.81,.92);
 let scene=root;while(scene.parent)scene=scene.parent;scene.environmentIntensity=.57;
 get('RoomFireSource').visible=false;
 root.traverse(o=>{if(/^Spectrum_/.test(o.name))o.visible=false});
 function rod(a,b,width,color){
   const o=beam.clone();o.material=beam.material.clone();o.material.color.set(color);o.material.emissive.set(color);o.material.emissiveIntensity=1.4;o.visible=true;
   o.position.copy(a).lerp(b,.5);o.scale.set(width,a.distanceTo(b),width);o.quaternion.setFromUnitVectors(v(0,1,0),b.clone().sub(a).normalize());root.add(o);return o;
 }
 const shell=[];for(const x of [-4.25,4.25]){const p=v(x,0,-2.55),q=v(x,3.8,-2.55),r=v(x,3.8,1.8);shell.push(rod(p,q,.009,0x897251),rod(q,r,.009,0x897251))}
 shell.push(rod(v(-4.25,3.8,-2.55),v(4.25,3.8,-2.55),.009,0x897251));
 const ray=rod(moon,prism,.014,0xf2f5ff);beam.visible=false;
 const sky=document.getElementById('glbScene36');if(sky)sky.style.background='center / cover url("'+new URL('./sky55.jpg',import.meta.url).href+'")';
 // Keep the entry beam in the gap between the artwork and the band portrait.
 const offset=v(1.70,.31,-.18);moon.add(offset);root.traverse(o=>{if(/^LunarNikon_/.test(o.name))o.position.add(offset)});
 ray.position.copy(moon).lerp(prism,.5);ray.scale.y=moon.distanceTo(prism);ray.quaternion.setFromUnitVectors(v(0,1,0),prism.clone().sub(moon).normalize());
 const colors=[0xff163d,0xff790e,0xffdc27,0x31ff60,0x17cafb,0x5352ff,0xd535ff];
 const fans=colors.map(color=>{
   const o=ray.clone();o.geometry=ray.geometry.clone();for(const k of Object.keys(o.geometry.attributes))o.geometry.deleteAttribute(k);
   o.geometry.setIndex(null);const Attr=get('SnowFir').geometry.attributes.position.constructor;
   o.geometry.setAttribute('position',new Attr(new Float32Array(9),3));o.geometry.setAttribute('normal',new Attr(new Float32Array([0,0,1,0,0,1,0,0,1]),3));
   o.position.set(0,0,0);o.scale.setScalar(1);o.quaternion.identity();o.material=ray.material.clone();o.material.color.set(color);o.material.emissive.set(color);o.material.transparent=true;o.material.depthWrite=false;o.material.side=2;o.frustumCulled=false;root.add(o);return o;
 });
 const lights=[];root.traverse(o=>{if(/^(Bauble|Fairy|Garland)_/.test(o.name)){o.material=o.material.clone();o.material.emissive.set(colors[lights.length%7]);lights.push(o)}});
 painting.material=painting.material.clone();painting.material.emissiveMap=painting.material.map;painting.material.transparent=true;painting.material.depthWrite=false;painting.material.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n vec2 edge=min(vMapUv,1.-vMapUv);diffuseColor.a*=smoothstep(0.,.09,min(edge.x,edge.y));')};
 if(poster){poster.material=poster.material.clone();poster.material.transparent=true;poster.material.depthWrite=false;poster.material.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n diffuseColor.a*=smoothstep(.012,.13,max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b)));diffuseColor.rgb*=vec3(.86,1.,1.09)*(.91+.09*sin(gl_FragCoord.y*1.6));')}}
 // Batched camera-facing halos. A single draw call covers the tree and tripod.
 const halo=ray.clone(),geo=halo.geometry=ray.geometry.clone(),attr=get('SnowFir').geometry.attributes.position.constructor;
 for(const k of Object.keys(geo.attributes))geo.deleteAttribute(k);geo.setIndex(null);
 const pts=[],uv=[],phase=[];lights.forEach((o,i)=>{for(const [x,y] of [[-1,-1],[1,-1],[-1,1],[-1,1],[1,-1],[1,1]]){pts.push(...o.position.toArray());uv.push(x,y);phase.push(i,o.name.startsWith('Garland')?1:0)}});
 geo.setAttribute('position',new attr(new Float32Array(pts),3));geo.setAttribute('uv',new attr(new Float32Array(uv),2));geo.setAttribute('lamp',new attr(new Float32Array(phase),2));
 const timer={value:0},lampOn={value:0},level={value:-1};halo.position.set(0,0,0);halo.scale.setScalar(1);halo.quaternion.identity();halo.frustumCulled=false;halo.renderOrder=3;halo.material=ray.material.clone();halo.material.transparent=true;halo.material.depthWrite=false;halo.material.blending=2;halo.material.side=2;
 halo.material.onBeforeCompile=sh=>{Object.assign(sh.uniforms,{timer,lampOn,level});sh.vertexShader=`attribute vec2 lamp;uniform float timer,lampOn,level;varying vec2 q;varying float id,intensity;void main(){q=uv;id=lamp.x;float pulse=.8+.2*sin(timer*2.7+id*2.39);intensity=pulse*max(lampOn,max(lamp.y,step(position.y,level)));vec4 mv=modelViewMatrix*vec4(position,1.);mv.xy+=q*length(modelMatrix[0].xyz)*(.078+.025*sin(id));gl_Position=projectionMatrix*mv;}`;sh.fragmentShader=`varying vec2 q;varying float id,intensity;void main(){float r=dot(q,q);vec3 c=.54+.46*cos(6.283*(id*.381+vec3(0.,-.333,-.667)));if(mod(id,3.)<1.)c=vec3(1.,.53,.09);float a=exp(-5.*r)*.64+exp(-23.*r);gl_FragColor=vec4(mix(c,vec3(1.,.91,.73),exp(-36.*r)),a*intensity);}`};root.add(halo);
 const settings={seconds:6,brightness:1,sweep:1,tempo:1,outline:false,shareRoom:false};let start=null,lit=false,fire=true,home=null,focusName='',flight=0;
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
  if(focusName===name&&home){dst=home;home=null;focusName='';done=null}else{home=home||src;focusName=name;const p=get(name).getWorldPosition(v(0,0,0));dst={p:p.toArray(),o:[0,1,0],d:(name==='MidnightClock'?19:31)*(innerWidth<600?1.4:1)}}
  const token=++flight,t0=performance.now();function step(t){if(token!==flight)return;let k=Math.max(0,Math.min(1,(t-t0)/800));k=k*k*(3-2*k);const mix=(a,b)=>a+(b-a)*k;cam.focus({p:src.p.map((a,i)=>mix(a,dst.p[i])),o:src.o.map((a,i)=>mix(a,dst.o[i])),d:mix(src.d,dst.d)});if(k<1)requestAnimationFrame(step);else done?.()}requestAnimationFrame(step)
 }
 let last=0;
 function frame(now){requestAnimationFrame(frame);if(now-last<30)return;last=now;
 const on=!['fxToggle','toolEffects'].some(id=>document.getElementById(id)?.getAttribute('aria-pressed')==='false'),t=now*.001;
 let p=start===null?-1:(now-start)/(1000*settings.seconds);if(p>=1){lit=true;start=null;p=-1}
 cine(t,p,fire&&on);ray.visible=on&&p>=0;ray.material.emissiveIntensity=settings.brightness*1.6;
 const u=Math.max(0,Math.min(1,(p-.08)/.88)),height=1.8-1.28*Math.cos(2*Math.PI*u)*settings.sweep;
 timer.value=t*settings.tempo;lampOn.value=lit?1:0;level.value=p>=0?(u>.5?4:height):-1;halo.visible=on;fans.forEach((o,i)=>{o.visible=on&&p>.07;if(!o.visible)return;const pos=o.geometry.attributes.position,y=height+(3-i)*.084;pos.setXYZ(0,prism.x,prism.y,prism.z);pos.setXYZ(1,2.99,y+.045,-.94);pos.setXYZ(2,2.99,y-.045,-.94);pos.needsUpdate=true;o.material.opacity=Math.min(.94,settings.brightness*.75,Math.max(0,(1-p)*12))});
 lights.forEach((o,i)=>{const gar=o.name.startsWith('Garland');if(p>=0&&u>0&&o.position.y<height+.23)o.userData.lit=true;const lamp=lit||o.userData.lit;o.material.emissiveIntensity=on&&(lamp||gar)?(.47+.82*(.5+.5*Math.sin(t*settings.tempo*2.7+i*2.39))+(p>=0?Math.exp(-((o.position.y-height)**2)*14):0)):0;if(o.name.startsWith("Fairy_"))o.visible=!!(on&&lamp)});
 painting.material.emissive.setHSL((t*.12)%1,.52,focusName==='ThistlePainting'?.24:.045);render()
 }
 requestAnimationFrame(frame);
 return {midnight(){start=performance.now();lit=false;lights.forEach(o=>o.userData.lit=false)},art:()=>focus('ThistlePainting'),time(){focus('MidnightClock',()=>{clock.apply({11:false});clock.toggleHands55()})},restore,roomState:()=>({roomFire:fire,midnight55:{...settings}}),turnFire:on=>fire=on,get fire(){return fire}};
}
