const spectrum=[0xff1839,0xff6916,0xffd12d,0x4eff61,0x10e4fa,0x4768ff,0xd947ff];
const clamp=x=>Math.max(0,Math.min(1,x));
const sweep=(p,a,b)=>clamp((p-a)/(b-a));

export function installSequence(root, rod, source, moon, crown, poster){
 const vec=(x,y,z)=>root.position.clone().set(x,y,z),up=vec(0,1,0);
 const clock=root.getObjectByName('MidnightClock');
 const clockPoint=(x,y,z=.047)=>vec((x-256)*.163/(512*.441),(256-y)*.163/(512*.441),z).applyMatrix4(clock.matrix);
 clock.updateMatrix();
 const entry=clockPoint(107,266),glass=clockPoint(210,243),split=clockPoint(301,239,.049);
 const exit=clockPoint(402,268,.057);
 const muralPoint=poster.position.clone().add(vec(1.59,.30,.015));
 const segment=(a,b,width,color)=>{
   const o=rod(a,b,width,color);
   o.material.transparent=true;o.material.depthWrite=false;o.material.blending=2;
   o.material.toneMapped=false;o.material.color.set(0x000000);o.material.emissive.set(color);o.material.emissiveIntensity=1.08;o.visible=false;
   o.frustumCulled=false;
   return o;
 };
 function line(o,a,b,radius,glow){
   o.visible=glow>.001&&a.distanceToSquared(b)>.000001;
   if(!o.visible)return;
   o.position.copy(a).lerp(b,.5);
   o.scale.set(radius,a.distanceTo(b),radius);
   o.quaternion.setFromUnitVectors(up,b.clone().sub(a).normalize());
   o.material.opacity=clamp(glow);
 }
 const white=segment(moon,entry,.016,0xe0f3ff);
 const whiteHaze=segment(moon,entry,.039,0x56b9ff);
 const discharge=Array.from({length:8},()=>segment(entry,glass,.0075,0xc0f3ff));
 const triangle=[[168,317],[256,165],[344,317]].map(([x,y])=>clockPoint(x,y));
 const edges=triangle.map((a,i)=>segment(a,triangle[(i+1)%3],.008,spectrum[i*2]));
 const dial=spectrum.map(c=>segment(split,exit,.008,c));
 const relay=spectrum.map(c=>segment(exit,crown.position,.02,c));
 const returnBeam=spectrum.map(c=>segment(crown.position,muralPoint,.018,c));
 const dots=(points,scale,material)=>glowDots(root,source,points,scale,material);
 const moonGlow=dots([moon],1.19,0x75baff);
 const clockGlow=dots([clockPoint(256,263,.073)],.36,0xe4beff);
 const treeGlow=dots([crown.position],.38,0x85e9ff);
 const needleGlow=dots(firTips(root),.020,0xa0defe,true);
 const muralWave={value:-1},muralPower={value:0};
 if(poster){
   const prior=poster.material.onBeforeCompile;
   poster.material.onBeforeCompile=function(shader,renderer){
     prior.call(this,shader,renderer);
     Object.assign(shader.uniforms,{muralWave,muralPower});
     shader.fragmentShader='uniform float muralWave;uniform float muralPower;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
       float y58=abs(vMapUv.y-.353);
       float chroma58=max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b))-min(diffuseColor.r,min(diffuseColor.g,diffuseColor.b));
       float gate58=smoothstep(.15,.43,chroma58)*(1.-smoothstep(.06,.085,y58));
       float crest58=exp(-pow((vMapUv.x-muralWave)*14.,2.));
       float sparkle58=.70+.30*sin(vMapUv.x*445.+muralWave*63.);
       outgoingLight+=diffuseColor.rgb*gate58*muralPower*(.72+3.4*crest58)*sparkle58;
       #include <opaque_fragment>
     `);
   };
   poster.material.customProgramCacheKey=()=> 'poster-light-wave58';
 }
 const band=makeTreeRing(root,source,vec);
 return ({progress:p,t,brightness,height,treePower})=>{
   const live=p>=0,energy=live?brightness:0;
   const near=moon.clone().lerp(entry,sweep(p,0,.19));
   const phase=live?(.70+.30*Math.sin(t*23)):0;
   line(white,moon,near,.016,energy*.86);
   line(whiteHaze,moon,near,.054,energy*.13);
   moonGlow.update(.52+energy*.26,t);
   const charge=sweep(p,.17,.35);
   for(let i=0;i<discharge.length;i++){
     const a=entry.clone().lerp(glass,charge*i/8),b=entry.clone().lerp(glass,charge*(i+1)/8);
     a.y+=Math.sin(t*53+i*4)*.010;a.z+=.008;
     b.y+=Math.sin(t*53+(i+1)*4)*.010;b.z+=.008;
     line(discharge[i],a,b,.0075,energy*phase*charge);
   }
   const flash=live?Math.exp(-(((p-.375)/.065)**2)):0;
   clockGlow.update(flash*energy,t);
   edges.forEach((o,i)=>{
     o.material.emissive.setHSL((t*.34+i/3)%1,.96,.49);
     line(o,triangle[i],triangle[(i+1)%3],.009,flash*energy*.82);
   });
   const through=sweep(p,.30,.45),towards=sweep(p,.44,.60);
   const across=sweep(p,.86,.96),signal=live?(1-sweep(p,.985,1)):0;
   for(let i=0;i<spectrum.length;i++){
     const dy=(3-i)*.015;
     const a=split.clone().add(vec(0,dy*.4,.014));
     const b=exit.clone().add(vec(0,dy,.020));
     line(dial[i],a,a.clone().lerp(b,through),.006,energy*through*.9);
     const comet=crown.position.clone().add(vec((i-3)*.008,dy*.55,0));
     line(relay[i],b,b.clone().lerp(comet,towards),.012,energy*towards*(1-.66*sweep(p,.60,.71))*signal);
     const posterStripe=muralPoint.clone().add(vec(0,dy*.92,0));
     const out=crown.position.clone().add(vec(0,dy,0));
     line(returnBeam[i],out,out.clone().lerp(posterStripe,across),.011,energy*across*signal);
   }
   const treeFlash=live?Math.exp(-(((p-.602)/.06)**2)):0;
   treeGlow.update(treeFlash*energy*1.1,t);
   needleGlow.update(treePower*.64,t,height);
   band.position.y=height;
   band.visible=p>.603&&p<.898;
   band.material.opacity=band.visible?Math.min(.62,energy*.51):0;
   muralPower.value=live?across*signal*Math.min(1,brightness):treePower*.37;
   muralWave.value=live?.87-1.10*sweep(p,.91,1):1.02-((t*.40)%1.3);
 };
}

function glowDots(root,source,points,radius,tint,twinkle=false){
 const positions=[],corners=[],ids=[];
 points.forEach((p,i)=>{
   for(const [x,y] of [[-1,-1],[1,-1],[-1,1],[-1,1],[1,-1],[1,1]]){
     positions.push(p.x,p.y,p.z);corners.push(x,y);ids.push(i);
   }
 });
 const g=new source.geometry.constructor(),Attribute=source.geometry.attributes.position.constructor;
 g.setAttribute('position',new Attribute(new Float32Array(positions),3));
 g.setAttribute('corner58',new Attribute(new Float32Array(corners),2));
 g.setAttribute('dotId',new Attribute(new Float32Array(ids),1));
 const o=source.clone();o.geometry=g;o.material=source.material.clone();o.material.color.set(tint);
 o.material.transparent=true;o.material.depthWrite=false;o.material.blending=2;o.material.side=2;o.frustumCulled=false;o.renderOrder=5;
 o.position.set(0,0,0);o.quaternion.identity();o.scale.setScalar(1);
 const clock={value:0},power={value:0},level={value:0};
 o.material.onBeforeCompile=shader=>{
   Object.assign(shader.uniforms,{time58:clock,glow58:power,height58:level,tint58:{value:o.material.color}});
   shader.vertexShader=`
     attribute vec2 corner58;attribute float dotId;
     uniform float time58,glow58,height58;
     varying vec2 uv58;varying float strength58;
     void main(){
       uv58=corner58;
       float sparkle=${twinkle?'pow(.5+.5*sin(dotId*5.81+time58*(1.9+mod(dotId,7.))),5.)':'1.'};
       strength58=glow58*sparkle;
       ${twinkle?'strength58*=.47+.53*exp(-pow((position.y-height58)*4.3,2.));':''}
       vec4 mv=modelViewMatrix*vec4(position,1.);
       mv.xy+=corner58*length(modelMatrix[0].xyz)*${radius.toFixed(5)};
       gl_Position=projectionMatrix*mv;
     }`;
   shader.fragmentShader=`
     uniform vec3 tint58;varying vec2 uv58;varying float strength58;
     void main(){
       float d=dot(uv58,uv58);
       float halo=exp(-4.3*d)*(1.-smoothstep(.60,1.,d));
       float glint=${twinkle?'exp(-22.*d)+exp(-31.*abs(uv58.x)-4.5*abs(uv58.y))*.37':'0.'};
       gl_FragColor=vec4(mix(tint58,vec3(.86,.95,1.),exp(-19.*d)),strength58*(halo*.44+glint));
     }`;
 };
 o.material.customProgramCacheKey=()=>`glow58-${radius}-${twinkle}`;
 root.add(o);
 return {update(g,t,h=0){o.visible=g>.001;power.value=g;clock.value=t;level.value=h}};
}
function firTips(root){
 const fir=root.getObjectByName('SnowFir'),a=fir.geometry.attributes.position,points=[];
 for(let i=31;i<a.count&&points.length<350;i+=67){
   const x=a.getX(i)+fir.position.x,y=a.getY(i)+fir.position.y,z=a.getZ(i)+fir.position.z;
   if(Math.hypot(x-2.99,z+1.15)<Math.max(.20,1.08-y*.29))continue;
   points.push({x,y:y+.006,z});
 }
 return points;
}
function makeTreeRing(root,source,vec){
 const o=source.clone(),g=new source.geometry.constructor(),positions=[],colors=[];
 const attr=source.geometry.attributes.position.constructor,m=source.material.clone();
 const color=m.color.clone();
 for(let i=0;i<64;i++){
   color.setHSL(i/64,.96,.52);
   const a=i/64*Math.PI*2,b=(i+1)/64*Math.PI*2;
   for(const [angle,y] of [[a,0],[b,0],[a,1],[a,1],[b,0],[b,1]]){
     positions.push(Math.cos(angle),y*.055,Math.sin(angle));
     colors.push(color.r,color.g,color.b);
   }
 }
 g.setAttribute('position',new attr(new Float32Array(positions),3));
 g.setAttribute('color',new attr(new Float32Array(colors),3));
 g.computeVertexNormals();
 m.vertexColors=true;m.color.set(0xffffff);m.side=2;m.transparent=true;m.depthWrite=false;m.blending=2;
 m.onBeforeCompile=shader=>{shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>','outgoingLight=diffuseColor.rgb*2.;\n#include <opaque_fragment>')};
 m.customProgramCacheKey=()=> 'fir-ring58';
 o.geometry=g;o.material=m;o.position.copy(vec(2.99,0,-1.15));o.scale.setScalar(1);o.quaternion.identity();
 o.frustumCulled=false;o.visible=false;
 o.onBeforeRender=()=>{const r=Math.max(.18,1.37-.30*o.position.y);o.scale.x=r;o.scale.z=r;o.rotation.y=o.position.y*1.6};
 root.add(o);return o;
}
