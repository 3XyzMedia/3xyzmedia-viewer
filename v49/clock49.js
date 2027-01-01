const names=['PRISM','Блик','TIME','Песок','День / ночь','Прожектор','1973','Покачивание','Ракурс','Тап по часам'];
export {names};
export function installClock(root,render){
 const hand=root.getObjectByName('Hand_hour_F');
 if(!hand)return null;
 const hands=[],materials=new Set();let face,body;
 root.traverse(o=>{if(!o.isMesh)return;materials.add(o.material);if(o.material.map)face=o;else if(!body)body=o;
 const match=/^Hand_(hour|minute|second)_([FB])$/.exec(o.name);if(match)hands.push({o,type:match[1],side:match[2]==='F'?1:-1,start:o.rotation.z})});
 if(!face||!body||hands.length!==6)return null;
 const opts={},U={};for(const k of ['age','fog','day','spot','film','shine','t'])U[k]={value:0};
 for(const m of materials){
 const prior=m.onBeforeCompile,key=m.customProgramCacheKey();m.onBeforeCompile=function(s,r){
 prior.call(this,s,r);for(const [k,v] of Object.entries(U))s.uniforms['clk_'+k]=v;
 s.vertexShader='varying vec3 clkPos;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nclkPos=position;');
 s.fragmentShader='varying vec3 clkPos; uniform float clk_age,clk_fog,clk_day,clk_spot,clk_film,clk_shine,clk_t;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
 float radius=length(clkPos.xy);
 float ring=smoothstep(.161,.174,radius), angle=atan(clkPos.y,clkPos.x);
 float pits=fract(sin(dot(floor(clkPos.xy*1200.),vec2(12.9898,78.233)))*43758.5453);
 float wear=clk_age*ring*smoothstep(.27,.75,pits+.32*sin(angle*13.));
 outgoingLight=mix(outgoingLight,outgoingLight*.3+vec3(.16,.045,.009)*pits,wear*.9);
 outgoingLight+=clk_shine*ring*pow(max(0.,cos(angle-clk_t*.8)),85.)*vec3(1.,.86,.75);
 float spot=exp(-85.*dot(clkPos.xy-vec2(.065*sin(clk_t*.6),.04*cos(clk_t*.6)),clkPos.xy-vec2(.065*sin(clk_t*.6),.04*cos(clk_t*.6))));
 outgoingLight*=mix(1.,.22+1.6*spot,clk_spot);
 outgoingLight*=mix(vec3(1.),vec3(.40,.50,.82),clk_day);
 outgoingLight=mix(outgoingLight,vec3(.13,.16,.22),clk_fog*smoothstep(40.,320.,vViewPosition.z));
 float grain=fract(sin(dot(gl_FragCoord.xy+floor(clk_t*16.),vec2(17.23,63.73)))*42758.);
 outgoingLight=mix(outgoingLight,mix(outgoingLight,vec3(dot(outgoingLight,vec3(.3,.59,.11))),.52)*vec3(.91,.78,.62)+.025*grain,clk_film);
 #include <opaque_fragment>`);
 };m.customProgramCacheKey=()=>key+'-clock49';m.needsUpdate=true;
 }
 const extras=root.clone(false);root.parent.add(extras);
 const fx=extras.clone(false);extras.add(fx);
 const pos=(x,y,z,side)=>[(x-256)*.163/(512*.441)*side,(256-y)*.163/(512*.441),z*side];
 const expanded=face.geometry.index?face.geometry.toNonIndexed():face.geometry;
 const Attr=expanded.attributes.position.constructor;
 function facet(points,indices,color,opacity,side){
  const g=new face.geometry.constructor();g.setAttribute('position',new Attr(new Float32Array(points.flatMap(p=>pos(...p,side))),3));g.setIndex(indices);g.computeVertexNormals();
  const mat=body.material.clone();mat.color.set(color);mat.emissive.set(color);mat.emissiveIntensity=.65;mat.metalness=.05;mat.roughness=.28;mat.transparent=true;mat.opacity=opacity;mat.depthWrite=false;mat.side=2;
  const mesh=body.clone(false);mesh.geometry=g;mesh.material=mat;mesh.renderOrder=2;mesh.position.set(0,0,0);mesh.scale.setScalar(1);mesh.rotation.set(0,0,0);fx.add(mesh)
 }
for(const side of [1,-1]){
 const corners=[[168,317],[256,165],[344,317]];
 const glass=[...corners.map(([x,y])=>[x,y,.0422]),...corners.map(([x,y])=>[x,y,.0472])];
 facet(glass,[3,4,5],0x87dbee,.065,side);
 facet(glass,[0,1,4,0,4,3,1,2,5,1,5,4,2,0,3,2,3,5],0xb4e4ff,.26,side);
 facet([[107,264,.0425],[210,241,.046],[210,244,.046],[107,269,.0425]],[0,1,2,0,2,3],0xf2f9ff,.84,side);
 const colors=[0xff2621,0xff8821,0xffed26,0x45de4c,0x2887ff,0x8636dc];
 colors.forEach((c,i)=>{
 const lo=i/colors.length,hi=(i+1)/colors.length;
 facet([[295+12*lo,228+23*lo,.047],[402,251+32*lo,.057],[402,251+32*hi,.057],[295+12*hi,228+23*hi,.047]],[0,1,2,0,2,3],c,.85,side)
 });
}
 const hub=root.getObjectByName('Hub');const grains=[];
 if(hub)for(const side of [1,-1])for(let i=0;i<16;i++){const m=hub.clone(false);m.material=hub.material.clone();m.material.color.set(0xffaa44);m.material.emissive.set(0xaa5b12);m.scale.setScalar(.18*(1-i/20));extras.add(m);grains.push({m,i,side})}
 let particleFX,raf=0,startTime=0,from=[],lastTouch=performance.now(),flight=null,preset=0,lastFrame=0;
 const modelCanvas=document.getElementById('glbScene36');
 const blocked=()=>document.getElementById('fxToggle')?.getAttribute('aria-pressed')==='false'||document.getElementById('toolEffects')?.getAttribute('aria-pressed')==='false';
 const zones = new Map([
  ['Europe/Moscow', 3],
  ['Asia/Magadan', 11]
 ]);
 let zone = '', formatter, cachedMinute, zonedHour;
 function selectZone(value) {
  zone = zones.has(value) ? value : '';
  cachedMinute = undefined;
  formatter = null;
  if (zone) {
   try {
    formatter = new Intl.DateTimeFormat('en-GB', {
     timeZone: zone, hour: '2-digit', hourCycle: 'h23'
    });
   } catch {
    // Older mobile engines can lack the IANA entry for Magadan.
   }
  }
 }
 function clockHour(date) {
  if (!zone) return date.getHours();
  const minute = Math.floor(date.getTime() / 60000);
  if (minute !== cachedMinute) {
   cachedMinute = minute;
   zonedHour = formatter ? Number(formatter.format(date)) :
    (date.getUTCHours() + zones.get(zone)) % 24;
  }
  return zonedHour;
 }
 function schedule(){if(!raf)raf=requestAnimationFrame(frame)}
 function frame(now){
  raf=0;const dt=Math.min(.06,(now-lastFrame)/1000);lastFrame=now;
  const active=!blocked(), busy=!!particleFX?.mode;
  extras.visible=active&&!busy;fx.visible=!!opts[9];
  const date=new Date(),sec=date.getSeconds()+date.getMilliseconds()/1000,min=(zone ? date.getUTCMinutes() : date.getMinutes())+sec/60;
  const hours=clockHour(date), hour=hours%12+min/60;
  const phase=Math.min(1,Math.max(0,(now-startTime)/2200)),sm=phase*phase*(3-2*phase);
  for(const [idx,h] of hands.entries()){
   if(busy)continue;
   if(active&&opts[11]){const goal=-h.side*2*Math.PI*({second:sec/60,minute:min/60,hour:hour/12}[h.type]);
    const origin=from[idx]??h.start;const travel=((h.side*(origin-goal))%(2*Math.PI)+2*Math.PI)%(2*Math.PI);
    h.o.rotation.z=phase===1?goal:origin-h.side*travel*sm;
   }else h.o.rotation.z=h.start;
  }
  for(const {m,i,side} of grains){m.visible=!!opts[12]&&!!opts[11];if(m.visible){const h=hands.find(h=>h.side===side&&h.type==='second');const angle=h.o.rotation.z+side*i*.016;m.position.set(-Math.sin(angle)*(.145+i*.0003),Math.cos(angle)*.145-i*i*.00004,side*.052)}}
  U.t.value=now/1000;U.age.value=active?(opts.age||0)/100:0;U.fog.value=active?(opts.fog||0)/100:0;
  U.day.value=active&&opts[13]?(.5+.5*Math.cos((hours+min/60)*Math.PI/12)):0;
  U.spot.value=+(active&&!!opts[14]);U.film.value=+(active&&!!opts[15]);U.shine.value=+(active&&!!opts[10]);
  const cam=window.clockCamera49;
  if(active&&cam&&!cam.busy()){
   if(flight){const v=Math.min(1,(now-flight.t)/850),u=v*v*(3-2*v);cam.set(flight.src.map((x,i)=>x+(flight.dst[i]-x)*u));if(v===1)flight=null}
   else if(opts[16]&&now-lastTouch>2200){const v=cam.get();v[0]+=Math.cos((now-lastTouch-2200)*.0005)*dt*3;cam.set(v)}
  }
  render();
  if(active&&(opts[10]||opts[11]||opts[13]||opts[14]||opts[15]||opts[16]||flight))schedule()
 }
 function toggle(id, timeZone = ''){
 if(id === 11) {
  opts[11] = !opts[11] || zone !== timeZone;
  selectZone(opts[11] ? timeZone : '');
  if(opts[11]) {
   from = hands.map(h => h.o.rotation.z);
   startTime = performance.now();
  }
 }
 else if(id===17){const cam=window.clockCamera49;if(!cam||cam.busy())return;const views=[[0,0,200],[35,22,180],[0,70,200],[0,0,110]],src=cam.get(),dst=views[preset++%views.length].slice();dst[0]=src[0]+((dst[0]-src[0]+540)%360-180);flight={t:performance.now(),src,dst}}
 else{opts[id]=!opts[id];if(id===12&&opts[id]&&!opts[11])toggle(11);}
 schedule();window.dispatchEvent(new Event('clock49-change'))}
 let tap=null;const ignore=e=>e.target.closest('button,input,select,aside,nav,#panel,#toolbar,#fxLab26,#gpu57Panel');
 document.addEventListener('pointerdown',e=>{if(ignore(e))return;lastTouch=performance.now();flight=null;tap=e.isPrimary?[e.clientX,e.clientY]:null},true);
 document.addEventListener('pointermove',e=>{if(e.buttons){lastTouch=performance.now();if(tap&&Math.hypot(e.clientX-tap[0],e.clientY-tap[1])>6)tap=null}},true);
 document.addEventListener('pointerup',e=>{if(!tap)return;tap=null;if(!opts[18]||blocked()||ignore(e))return;
 const view=window.clockCamera49?.math();if(!view)return;
 const rect=modelCanvas.getBoundingClientRect(),nx=2*(e.clientX-rect.left)/rect.width-1,ny=1-2*(e.clientY-rect.top)/rect.height;
 const v=root.position.clone();const mk=a=>v.clone().set(a.x,a.y,a.z);
 const ray=mk(view.f).addScaledVector(mk(view.right),nx*rect.width/rect.height*Math.tan(35*Math.PI/180)).addScaledVector(mk(view.up),ny*Math.tan(35*Math.PI/180));
 const start=root.worldToLocal(mk(view.cam)),end=root.worldToLocal(mk(view.cam).add(ray)),dir=end.sub(start),t=(Math.sign(start.z)*.042-start.z)/dir.z;
 if(t>0&&Math.hypot(start.x+t*dir.x,start.y+t*dir.y)<.163)toggle(11)
 },true);
 document.addEventListener('wheel',()=>{lastTouch=performance.now();flight=null},{passive:true});
 const api={toggle,get timeZone(){return zone},connect(f){particleFX=f;schedule()},state:()=>({...opts}),apply(s){Object.assign(opts,s||{});schedule()},refresh:schedule};
 return api;
}
