import {sampleMesh} from './surface-fire.mjs?rev=76';
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
const finite=(v,fallback)=>Number.isFinite(v)?v:fallback;

export function createSpiral({model,layer,canvas,Geometry,Attribute,Shader,Points,Vector,Vector2,Color},settings={}){
 let cloud,startTime=0;
 const duration=5200/clamp(finite(settings.speed,1),.2,5);
 function create(){
  const {pos,rgb,rand3}=sampleMesh(model,layer,768,12000,Vector,Vector2,Color);
  const geometry=new Geometry();
  for(const [key,data] of Object.entries({position:pos,color:rgb,random3:rand3})){
   geometry.setAttribute(key,new Attribute(data,3));
  }
  const material=new Shader({
   transparent:true,depthWrite:false,vertexColors:true,
   uniforms:{progress:{value:0},heightPx:{value:700},strength:{value:clamp(finite(settings.power,1),0,8)},
    width:{value:Math.sqrt(clamp(finite(settings.radius,100),0,600)/100)}},
   vertexShader:`
    attribute vec3 random3;
    uniform float progress,heightPx,strength,width;
    varying vec3 tint;
    varying float alpha;
    void main(){
     float weight=sin(progress*3.14159265);
     vec3 p=position;
     float angle=weight*4.5*(random3.z*.4+.8+position.y*.008)*strength;
     p.xz=mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*p.xz;
     p.y+=weight*(random3.y+.3)*22.*width;
     p.xz*=1.+weight*.4;
     vec4 mv=modelViewMatrix*vec4(p,1.);
     gl_Position=projectionMatrix*mv;
     gl_PointSize=clamp(heightPx/max(1.,-mv.z),1.,48.);
     tint=color;
     alpha=smoothstep(0.,.04,progress)*(1.-smoothstep(.96,1.,progress));
    }`,
   fragmentShader:`
    varying vec3 tint;
    varying float alpha;
    void main(){
     float r=length(gl_PointCoord-.5)*2.;
     if(r>=1.)discard;
     gl_FragColor=vec4(tint,alpha*(1.-smoothstep(.25,1.,r)));
     #include <colorspace_fragment>
    }`
  });
  const result=new Points(geometry,material);
  result.frustumCulled=false;
  layer.add(result);
  return result;
 }
 function start(){
  cloud ||=create();
  startTime=performance.now();
  cloud.visible=true;
 }
 function frame(now){
  if(!cloud?.visible)return;
  const phase=clamp((now-startTime)/duration,0,1);
  cloud.material.uniforms.progress.value=phase;
  cloud.material.uniforms.heightPx.value=canvas.height;
  model.visible=phase<.04||phase>.96;
  if(phase===1){
   cloud.visible=false;
   canvas.dispatchEvent(new Event('elka-spiral-complete'));
  }
 }
 return {start,frame};
}
