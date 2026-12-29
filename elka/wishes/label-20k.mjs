import {sampleMesh} from './surface-fire.mjs?rev=76';

// Playback-only LABEL: no Studio panel, editor, or other FX implementations.
const count=20000,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const ease=v=>{v=clamp(v,0,1);return v*v*(3-2*v);};
const rad=Math.PI/180;
function setting(s,k,fallback,min,max){
 const v=Number(s[k]);return Number.isFinite(v)?clamp(v,min,max):fallback;
}
export function createLabel20K({model,layer,canvas,camera,Geometry,Attribute,Shader,Points,Vector,Vector2,Color},draw,cameraState,settings,targetUrl){
 const coverage={value:1};
 let cloud,sourceColors,labelRadius=0,startTime=0,complete,loading,run=0;
 const move=setting(settings,'gpu57Duration',10,4,20),hold=setting(settings,'gpu57Hold',2.5,0,6),duration=move+hold;
 async function build(){
  const response=await fetch(targetUrl);
  if(!response.ok)throw Error('Не загружена RGB-надпись');
  const bytes=await response.arrayBuffer();
  if(bytes.byteLength!==count*24)throw Error('Неверный размер RGB-надписи');
  const label=new Float32Array(bytes);
  const {pos,rgb,rand3}=sampleMesh(model,layer,1024,count,Vector,Vector2,Color);
  const dest=new Float32Array(count*3),labelColor=new Float32Array(count*3);
  for(let i=0;i<count;i++){
   const j=i*6;
   dest.set([label[j]*135,(label[j+2]-.172)*135,-label[j+1]*135],i*3);
   labelColor.set(label.subarray(j+3,j+6),i*3);
   labelRadius=Math.max(labelRadius,Math.hypot(...dest.subarray(i*3,i*3+3)));
  }
  sourceColors=rgb.slice();
  const geometry=new Geometry();
  for(const [key,data] of Object.entries({position:pos,color:rgb,random3:rand3,dest,labelColor}))geometry.setAttribute(key,new Attribute(data,3));
  const color=({red:'#ff3030',green:'#50ff22',blue:'#3388ff',purple:'#bb44ff',cyan:'#00ffff'})[settings.gpu20kColorMode];
  const material=new Shader({
   transparent:true,depthWrite:false,vertexColors:true,
   uniforms:{mixing:{value:0},scatter:{value:0},alpha:{value:0},heightPx:{value:700},dotSize:{value:.55},
    strength:{value:setting(settings,'gpu57Spread',4.5,.1,20)/4.5*Math.sqrt(setting(settings,'gpuModelRadius',80,1,1000)/80)*setting(settings,'gpuBurstPower',4,.1,20)/4},
    labelScale:{value:1},
    angles:{value:new Vector(setting(settings,'gpu57RotX',0,-360,360)*rad,(setting(settings,'gpu57RotZ',180,-360,360)-180)*rad,-setting(settings,'gpu57RotY',0,-360,360)*rad)},
    shift:{value:new Vector(setting(settings,'gpu57OffX',0,-100,100)*10,setting(settings,'gpu57OffZ',0,-100,100)*10,-setting(settings,'gpu57OffY',0,-100,100)*10)},
    ink:{value:new Color(color||'#ffffff')},useInk:{value:color?1:0},
    labelRight:{value:new Vector(1,0,0)},labelUp:{value:new Vector(0,1,0)},labelBack:{value:new Vector(0,0,1)},labelCenter:{value:new Vector()}},
   vertexShader:`
    attribute vec3 random3,dest,labelColor;
    uniform float scatter,mixing,heightPx,strength,dotSize,labelScale,useInk;
    uniform vec3 angles,shift,ink,labelRight,labelUp,labelBack,labelCenter;
    varying vec3 tint;
    mat2 turn(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
    void main(){
     vec3 target=dest*labelScale;
     target.yz=turn(angles.x)*target.yz;target.xz=turn(angles.y)*target.xz;target.xy=turn(angles.z)*target.xy;
     target+=shift;target=labelRight*target.x+labelUp*target.y+labelBack*target.z+labelCenter;
     vec3 dir=normalize(position+(random3-.5)*35.+vec3(.001));
     vec3 p=mix(position,target,mixing)+dir*(25.+random3.z*65.)*scatter*strength*2.4;
     tint=mix(color,mix(labelColor,ink,useInk),mixing);
     vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;
     gl_PointSize=clamp(1.65*dotSize*heightPx/max(1.,-mv.z),1.,48.);
    }`,
   fragmentShader:`
    uniform float alpha;varying vec3 tint;
    void main(){float r=length(gl_PointCoord-.5)*2.;if(r>=1.)discard;
     gl_FragColor=vec4(tint,alpha*(1.-smoothstep(.28,1.,r)));
     #include <colorspace_fragment>
    }`
  });
  const result=new Points(geometry,material);
  result.frustumCulled=false;result.visible=false;layer.add(result);
  const materials=new Set();
  model.traverse(node=>{if(node.isMesh)for(const m of [].concat(node.material))materials.add(m);});
  for(const material of materials){
   const compile=material.onBeforeCompile,key=material.customProgramCacheKey();
   material.onBeforeCompile=function(shader,renderer){
    compile.call(this,shader,renderer);
    shader.uniforms.labelCoverage=coverage;
    shader.fragmentShader='uniform float labelCoverage;\n'+shader.fragmentShader.replace('#include <clipping_planes_fragment>',`
     #include <clipping_planes_fragment>
     if(labelCoverage<1.){vec2 pixel=floor(gl_FragCoord.xy);float threshold=fract(52.9829189*fract(dot(pixel,vec2(.06711056,.00583715))));if(threshold>=labelCoverage)discard;}
    `);
   };
   material.customProgramCacheKey=()=>key+'-public-label20k';
   material.needsUpdate=true;
  }
  return result;
 }
 function snapshotColors(){
  const picture=document.createElement('canvas'),scale=Math.min(1,768/Math.max(canvas.width,canvas.height));
  picture.width=Math.max(1,Math.round(canvas.width*scale));picture.height=Math.max(1,Math.round(canvas.height*scale));
  const ctx=picture.getContext('2d',{willReadFrequently:true});if(!ctx)return;
  draw();
  const W=picture.width,H=picture.height;
  ctx.drawImage(canvas,0,0,W,H);
  const data=ctx.getImageData(0,0,W,H).data;
  const coords=cloud.geometry.attributes.position,colors=cloud.geometry.attributes.color;
  const projected=new Vector(),view=new Vector(),shade=new Color();
  const pixel=new Int32Array(coords.count).fill(-1),depth=new Float32Array(coords.count),nearest=new Float32Array(W*H).fill(Infinity);
  colors.array.set(sourceColors);
  for(let i=0;i<coords.count;i++){
   view.fromBufferAttribute(coords,i).applyMatrix4(layer.matrixWorld).applyMatrix4(camera.matrixWorldInverse);
   if(view.z>=0)continue;
   projected.copy(view).applyMatrix4(camera.projectionMatrix);
   const x=Math.floor((projected.x+1)*W/2),y=Math.floor((1-projected.y)*H/2);
   if(x<0||x>=W||y<0||y>=H)continue;
   const k=y*W+x;depth[i]=-view.z;pixel[i]=k;nearest[k]=Math.min(nearest[k],depth[i]);
  }
  for(let i=0;i<coords.count;i++){
   const k=pixel[i],q=k*4;
   if(k<0||data[q+3]<245||depth[i]>nearest[k]+1)continue;
   shade.setRGB(data[q]/255,data[q+1]/255,data[q+2]/255,'srgb').toArray(colors.array,i*3);
  }
  colors.needsUpdate=true;
 }
 function stop(){
  ++run;
  if(cloud?.visible){cloud.visible=false;model.visible=true;coverage.value=1;}
  delete canvas.dataset.label20k;
  const callback=complete;complete=null;callback?.();
 }
 async function start(onComplete){
  stop();
  const id=++run;complete=onComplete;
  try{
   loading ||= build().then(result=>cloud=result).catch(error=>{loading=null;throw error;});
   await loading;if(id!==run)return;
   snapshotColors();
   startTime=performance.now();cloud.visible=true;canvas.dataset.label20k='active';
   frame(startTime);
  }catch(error){if(id===run)stop();throw error;}
 }
 function frame(now){
  if(!cloud?.visible)return;
  const elapsed=Math.max(0,(now-startTime)/1000);
  if(elapsed>=duration){stop();return;}
  const edge=Math.max(0,Math.min(elapsed,duration-elapsed)),half=move/2,launch=Math.min(2.5,half*.5);
  const label=ease((edge-launch)/(half-launch)),spread=Math.sin(Math.PI*Math.min(edge/launch,1)*.5)*(1-label);
  const particles=ease(edge/Math.min(.24,launch*.5));
  coverage.value=1-particles;model.visible=coverage.value>0;
  const u=cloud.material.uniforms;
  u.mixing.value=label;u.scatter.value=spread;u.alpha.value=particles;
  u.dotSize.value=.55+(setting(settings,'gpu57Size',5.2,.05,30)/7.5-.55)*label;u.heightPx.value=canvas.height;
  const view=cameraState(),inv=layer.matrixWorld.clone().invert();
  for(const [key,basis] of [['labelRight',view.right],['labelUp',view.up],['labelBack',{x:-view.f.x,y:-view.f.y,z:-view.f.z}]])
   u[key].value.set(basis.x,basis.y,basis.z).transformDirection(inv);
  u.labelCenter.value.set(...view.target).applyMatrix4(inv);
  const maxScale=view.distance*Math.sin(Math.atan(Math.tan(camera.fov*Math.PI/360)*Math.min(camera.aspect,1))*.86)/Math.max(labelRadius,.001);
  u.labelScale.value=Math.min(setting(settings,'gpu57Scale',1.6,.01,20)/1.6*11.2/setting(settings,'gpuZoom',11.2,.1,100),maxScale);
  canvas.dataset.labelMix=label.toFixed(3);
 }
 return {start,stop,frame,get active(){return Boolean(complete);}};
}
