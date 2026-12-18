const compat62=new URLSearchParams(location.search).get('compat')!=='0';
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
 const relay=makeClockFan(root,source,exit,crown.position,vec);
 const dots=(points,scale,material)=>glowDots(root,source,points,scale,material);
 const moonGlow=dots([moon],1.19,0x75baff);
 const clockGlow=dots([clockPoint(256,263,.073)],.36,0xe4beff);
 const treeGlow=dots([crown.position],.38,0x85e9ff);
 const needleGlow=dots(firTips(root),.020,0xa0defe,true);
 const muralWave={value:-1},muralPower={value:0};
 const simplePoster=poster?.material?.isMeshBasicMaterial===true;
 const posterBase=simplePoster?poster.material.color.clone():null;
 if(poster&&!simplePoster){
   const prior=poster.material.onBeforeCompile;
   poster.material.onBeforeCompile=function(shader,renderer){
     prior.call(this,shader,renderer);
     Object.assign(shader.uniforms,{muralWave,muralPower});
     shader.fragmentShader='uniform float muralWave;uniform float muralPower;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
       vec3 original60=texture2D(map,vMapUv).rgb;
       vec3 broad61=texture2D(map,vec2(vMapUv.x,.354)).rgb;
       float core61=max(broad61.r,max(broad61.g,broad61.b));
       float base61=min(broad61.r,min(broad61.g,broad61.b));
       float crest61=max(original60.r,max(original60.g,original60.b));
       float valley61=min(original60.r,min(original60.g,original60.b));
       float y61=abs(vMapUv.y-.354);
       float stripe61=smoothstep(.072,.30,crest61-valley61)*(1.-smoothstep(.067,.080,y61));
       float wave61=exp(-pow((vMapUv.x-muralWave)*5.5,2.));
       float halo61=smoothstep(.10,.36,core61-base61)*exp(-pow(y61*13.,2.));
       vec3 clean61=pow(max(vec3(0.),original60-vec3(valley61))/max(.05,crest61-valley61),vec3(.62));
       vec3 rim61=pow(max(vec3(0.),broad61-vec3(base61))/max(.05,core61-base61),vec3(.72));
       // Put contrast behind the spectrum instead of lifting the entire poster.
       float recess61=(1.-stripe61)*muralPower*(.56+.12*halo61);
       outgoingLight*=1.-recess61;
       outgoingLight=mix(outgoingLight,clean61*(1.15+.52*wave61),muralPower*stripe61);
       outgoingLight+=muralPower*rim61*halo61*(.34+.42*wave61)*(1.-stripe61);
       diffuseColor.a=max(diffuseColor.a,muralPower*halo61*.48);
       #include <opaque_fragment>
     `);
   };
   poster.material.customProgramCacheKey=()=> 'poster-light-wave61';
 }
 const band=makeTreeRing(root,source,vec);
 return ({progress:p,t,brightness,height,ringHeight,treePower,posterPower})=>{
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
   const through=sweep(p,.30,.45),towards=sweep(p,.43,.57);
   relay.update(towards,height,energy*(1-sweep(p,.925,.986)),t);
   for(let i=0;i<spectrum.length;i++){
     const dy=(3-i)*.015;
     const a=split.clone().add(vec(0,dy*.4,.014));
     const b=exit.clone().add(vec(0,dy,.020));
     line(dial[i],a,a.clone().lerp(b,through),.006,energy*through*.9);

   }
   const treeFlash=live?Math.exp(-(((p-.602)/.06)**2)):0;
   treeGlow.update(treeFlash*energy*1.1,t);
   needleGlow.update(treePower*.64,t,height);
   band.position.y=ringHeight;
   band.visible=p>.60&&p<.969;
   band.material.opacity=band.visible?Math.min(.95,energy*.87)*(1-.32*sweep(p,.933,.969)):0;
   muralPower.value=posterPower;
   if(simplePoster)poster.material.color.copy(posterBase).multiplyScalar(1+Math.max(0,posterPower)*.22);
   muralWave.value=1.15-((t*.52)%1.30);
 };
}

function makeClockFan(root,source,origin,apex,vec){
 const object=source.clone();
 const geometry=new source.geometry.constructor(),Attribute=source.geometry.attributes.position.constructor;
 // Seven adjacent strips share both edges, so the spectrum reads as one cone.
 const xyz=[],uv=[],rgb=[];
 const corners=[[0,0],[1,0],[0,1],[0,1],[1,0],[1,1]];
 const color=source.material.color.clone();
 for(let band=0;band<spectrum.length;band++){
   color.set(spectrum[spectrum.length-1-band]);
   for(const [along,cross] of corners){
     xyz.push(0,0,0);uv.push(along,(band+cross)/spectrum.length);
     rgb.push(color.r,color.g,color.b);
   }
 }
 const positions=new Attribute(new Float32Array(xyz),3);
 geometry.setAttribute('position',positions);
 geometry.setAttribute('uv',new Attribute(new Float32Array(uv),2));
 geometry.setAttribute('color',new Attribute(new Float32Array(rgb),3));
 object.geometry=geometry;
 object.position.set(0,0,0);object.scale.setScalar(1);object.quaternion.identity();
 object.frustumCulled=false;object.renderOrder=2;
 const m=object.material=source.material.clone();
 m.vertexColors=true;m.side=2;m.blending=2;m.transparent=true;m.depthWrite=false;m.toneMapped=false;
 m.onBeforeCompile=shader=>{
   shader.uniforms.power59={get value(){return m.opacity}};
   shader.vertexShader=`
     varying vec2 fanUV;varying vec3 fanColor;
     void main(){fanUV=uv;fanColor=color;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
   `;
   shader.fragmentShader=`
     uniform float power59;varying vec2 fanUV;varying vec3 fanColor;
     void main(){
       float border=smoothstep(0.,.13,fanUV.y)*(1.-smoothstep(.86,1.,fanUV.y));
       float glow=(.62+.38*fanUV.x)*(1.-.66*smoothstep(.86,1.,fanUV.x))*border*power59;
       gl_FragColor=vec4(pow(fanColor,vec3(.69)),glow);
     }
   `;
 };
 m.customProgramCacheKey=()=> 'clock-spectrum-fan60';
 root.add(object);
 const early=origin.clone(),late=origin.clone();
 const axis=vec(0,0,0),across=vec(0,1,0),tip=apex.clone();
 const center=origin.clone().add(vec(0,0,.02));
 return {update(progress,height,power,t){
   object.visible=progress>.01&&power>.002;
   if(!object.visible)return;
   m.opacity=Math.min(.75,power*.73);
   tip.copy(apex);tip.y=height;tip.z+=Math.max(0,apex.y-height)*.34;
   axis.copy(tip).sub(center).normalize();
   across.set(0,1,0).addScaledVector(axis,-axis.y).normalize();
   late.copy(center).lerp(tip,progress);
   const width=.044+progress*(.29+.048*Math.sin(t*2.7));
   let index=0;
   for(let band=0;band<spectrum.length;band++){
     for(const [along,cross] of corners){
       const bandOffset=((band+cross)/spectrum.length-.5)*2;
       early.copy(along?late:center).addScaledVector(across,bandOffset*(along?width:.034));
       positions.setXYZ(index++,early.x,early.y,early.z);
     }
   }
   positions.needsUpdate=true;
 }};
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
       mv.xy+=corner58*length(modelMatrix[0].xyz)*${(radius*(compat62?.56:1)).toFixed(5)};
       gl_Position=projectionMatrix*mv;
     }`;
   shader.fragmentShader=`
     uniform vec3 tint58;varying vec2 uv58;varying float strength58;
     void main(){
       float d=dot(uv58,uv58);
       float halo=exp(-4.3*d)*(1.-smoothstep(.60,1.,d));
       float glint=${twinkle?'exp(-22.*d)+exp(-31.*abs(uv58.x)-4.5*abs(uv58.y))*.37':'0.'};
       gl_FragColor=vec4(mix(tint58,vec3(.86,.95,1.),exp(-19.*d)),strength58*(halo*.44+glint)*${compat62?'.65':'1.'});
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
 const o=source.clone(),g=new source.geometry.constructor(),positions=[],colors=[],uv=[];
 const attr=source.geometry.attributes.position.constructor,m=source.material.clone();
 const color=m.color.clone();
 for(let i=0;i<64;i++){
   const a=i/64*Math.PI*2,b=(i+1)/64*Math.PI*2;
   for(const [angle,y] of [[a,0],[b,0],[a,1],[a,1],[b,0],[b,1]]){
     color.setHSL(angle/(2*Math.PI),.97,.49);
     positions.push(Math.cos(angle),.19*(y-.5),Math.sin(angle));
     colors.push(color.r,color.g,color.b);uv.push(angle/(2*Math.PI),y);
   }
 }
 g.setAttribute('position',new attr(new Float32Array(positions),3));
 g.setAttribute('color',new attr(new Float32Array(colors),3));
 g.setAttribute('uv',new attr(new Float32Array(uv),2));
 m.vertexColors=true;m.side=2;m.transparent=true;m.depthWrite=false;m.blending=2;m.toneMapped=false;
 m.onBeforeCompile=shader=>{
   shader.uniforms.ringPower60={get value(){return m.opacity}};
   shader.vertexShader=`
     varying vec2 bandUV;varying vec3 bandColor;
     void main(){bandUV=uv;bandColor=color;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
   `;
   shader.fragmentShader=`
     uniform float ringPower60;varying vec2 bandUV;varying vec3 bandColor;
     void main(){
       float d=abs(bandUV.y-.5);
       float intensity=(.21*exp(-16.*d*d)+.75*exp(-115.*d*d))*(1.-smoothstep(.36,.5,d));
       vec3 hue=pow(bandColor,vec3(.55));
       gl_FragColor=vec4(mix(hue,vec3(1.,.89,.8),.16*exp(-220.*d*d)),intensity*ringPower60);
     }
   `;
 };
 m.customProgramCacheKey=()=> 'fir-ring60';
 o.geometry=g;o.material=m;o.position.copy(vec(2.99,0,-1.15));o.scale.setScalar(1);o.quaternion.identity();
 o.frustumCulled=false;o.visible=false;o.renderOrder=4;
 o.onBeforeRender=()=>{const r=Math.max(.31,1.53-.37*o.position.y);o.scale.x=r;o.scale.z=r;o.rotation.y=o.position.y*1.6};
 root.add(o);return o;
}
