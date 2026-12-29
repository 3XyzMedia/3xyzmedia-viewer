import {sampleMesh} from './surface-fire.mjs?rev=76';
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
function setting(settings,id,fallback,min,max){
 const n=Number(settings[id]);
 return Number.isFinite(n)?clamp(n,min,max):fallback;
}

// Studio SPIRAL uses a shared depth-tested mask and the real tree surface in both views.
export function createStudioSpiral({model,layer,canvas,camera,Geometry,Attribute,Shader,Points,Vector,Vector2,Color},draw){
 const coverage={value:1};
 let cloud,sourceColors,startTime,duration=5000,complete;
 function makeCloud(){
  const {pos,rgb,rand3}=sampleMesh(model,layer,1024,20000,Vector,Vector2,Color);
  const geometry=new Geometry();
  sourceColors=rgb.slice();
  for(const [key,data] of Object.entries({position:pos,color:rgb,random3:rand3})){
   geometry.setAttribute(key,new Attribute(data,3));
  }
  const material=new Shader({
   transparent:true,depthWrite:false,vertexColors:true,
   uniforms:{mixing:{value:0},heightPx:{value:700},strength:{value:1},width:{value:1},alpha:{value:0}},
   vertexShader:`
    attribute vec3 random3;
    uniform float mixing,heightPx,strength,width;
    varying vec3 tint;
    mat2 turn(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
    void main(){
     float weight=sin(mixing*3.14159);
     vec3 p=position;
     float angle=weight*4.5*(random3.z*.4+.8+position.y*.008)*strength;
     p.xz=turn(angle)*p.xz;
     p.y+=weight*(random3.y+.3)*22.*width;
     p.xz*=1.+weight*.4;
     vec4 mv=modelViewMatrix*vec4(p,1.);
     gl_Position=projectionMatrix*mv;
     gl_PointSize=clamp(heightPx/max(1.,-mv.z),1.,48.);
     tint=color;
    }`,
   fragmentShader:`
    varying vec3 tint;
    uniform float alpha;
    void main(){
     float r=length(gl_PointCoord-.5)*2.;
     if(r>=1.)discard;
     gl_FragColor=vec4(tint,alpha*(1.-smoothstep(.28,1.,r)));
     #include <colorspace_fragment>
    }`
  });
  const result=new Points(geometry,material);
  result.frustumCulled=false;
  result.visible=false;
  layer.add(result);
  const materials=new Set();
  model.traverse(node=>{if(node.isMesh)for(const m of [].concat(node.material))materials.add(m);});
  for(const material of materials){
   const compile=material.onBeforeCompile,key=material.customProgramCacheKey();
   material.onBeforeCompile=function(shader,renderer){
    compile.call(this,shader,renderer);
    shader.uniforms.studioSpiralCoverage=coverage;
    shader.fragmentShader='uniform float studioSpiralCoverage;\n'+shader.fragmentShader.replace('#include <clipping_planes_fragment>',`
       #include <clipping_planes_fragment>
       if(studioSpiralCoverage<1.){
        vec2 pixel=floor(gl_FragCoord.xy);
        float threshold=fract(52.9829189*fract(dot(pixel,vec2(.06711056,.00583715))));
        if(threshold>=studioSpiralCoverage)discard;
       }`);
   };
   material.customProgramCacheKey=()=>key+'-studio-spiral';
   material.needsUpdate=true;
  }
  return result;
 }
 function snapshotColors(){
  if(!camera)return;
  const picture=document.createElement('canvas'),scale=Math.min(1,768/Math.max(canvas.width,canvas.height));
  picture.width=Math.max(1,Math.round(canvas.width*scale));
  picture.height=Math.max(1,Math.round(canvas.height*scale));
  const ctx=picture.getContext('2d',{willReadFrequently:true});
  if(!ctx)return;
  draw();
  const W=picture.width,H=picture.height;
  ctx.drawImage(canvas,0,0,W,H);
  const data=ctx.getImageData(0,0,W,H).data;
  const coords=cloud.geometry.attributes.position,colors=cloud.geometry.attributes.color;
  const projected=new Vector(),view=new Vector(),shade=new Color();
  const pixel=new Int32Array(coords.count).fill(-1),depth=new Float32Array(coords.count);
  const nearest=new Float32Array(W*H).fill(Infinity);
  colors.array.set(sourceColors);
  for(let i=0;i<coords.count;i++){
   view.fromBufferAttribute(coords,i).applyMatrix4(layer.matrixWorld).applyMatrix4(camera.matrixWorldInverse);
   if(view.z>=0)continue;
   projected.copy(view).applyMatrix4(camera.projectionMatrix);
   const x=Math.floor((projected.x+1)*W/2),y=Math.floor((1-projected.y)*H/2);
   if(x<0||x>=W||y<0||y>=H)continue;
   const k=y*W+x;
   depth[i]=-view.z;pixel[i]=k;nearest[k]=Math.min(nearest[k],depth[i]);
  }
  for(let i=0;i<coords.count;i++){
   const k=pixel[i],q=k*4;
   if(k<0||data[q+3]<245||depth[i]>nearest[k]+1)continue;
   shade.setRGB(data[q]/255,data[q+1]/255,data[q+2]/255,'srgb').toArray(colors.array,i*3);
  }
  colors.needsUpdate=true;
 }
 function stop(){
  if(!cloud?.visible)return;
  cloud.visible=false;
  model.visible=true;
  coverage.value=1;
  delete canvas.dataset.studioSpiral;
  const callback=complete;complete=null;
  callback?.();
 }
 function start(settings={},onComplete){
  stop();
  cloud ||=makeCloud();
  snapshotColors();
  const u=cloud.material.uniforms;
  u.strength.value=setting(settings,'power',1,.2,3);
  u.width.value=Math.sqrt(setting(settings,'radius',100,1,1500)/100);
  duration=5000/setting(settings,'speed',1,.25,4);
  startTime=performance.now();complete=onComplete;
  canvas.dataset.studioSpiral=[u.strength.value,100*u.width.value*u.width.value,5000/duration].join(',');
  cloud.visible=true;
 }
 function frame(now){
  if(!cloud?.visible)return;
  const elapsed=Math.max(0,now-startTime);
  if(elapsed>=duration){ stop();return; }
  const edge=Math.min(240,duration*.25);
  const ease=x=>{x=clamp(x,0,1);return x*x*(3-2*x);};
  const alpha=Math.min(ease(elapsed/edge),ease((duration-elapsed)/edge));
  coverage.value=1-alpha;
  model.visible=coverage.value>0;
  Object.assign(cloud.material.uniforms.mixing,{value:elapsed/duration});
  cloud.material.uniforms.alpha.value=alpha;
  cloud.material.uniforms.heightPx.value=canvas.height;
 }
 return {start,stop,frame,get active(){return Boolean(cloud?.visible);}};
}
