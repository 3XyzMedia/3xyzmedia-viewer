const clamp=(value,min,max)=>Math.max(min,Math.min(max,value));
const number=(value,fallback,min,max)=>Number.isFinite(value)?clamp(value,min,max):fallback;
const color=(value,fallback)=>typeof value==='string'&&/^#[a-f0-9]{6}$/i.test(value)?value:fallback;

export function hasModelFire(state) {
 if(!state||state.fm===0||state.fm===false)return false;
 if(typeof state.elkaFire==='boolean')return state.elkaFire;
 return state.nf?.playing===true ||
  ((state.em===6||state.em===10)&&(Boolean(state.ea)||state.fl?.model===true));
}

export function createSurfaceFire({model,layer,canvas,Geometry,Attribute,Shader,Points,Vector,Vector2,Color}) {
 const count=4000;
 let particles,clock=0,last=0;
 function build(){
  const {pos,rgb,rand3,normals}=sampleMesh(model,layer,1024,count,Vector,Vector2,Color);
  const geometry=new Geometry();
  for(const [name,data] of Object.entries({position:pos,color:rgb,random3:rand3,surfaceNormal:normals})){
   geometry.setAttribute(name,new Attribute(data,3));
  }
  const material=new Shader({
   transparent:true,depthWrite:false,vertexColors:true,
   uniforms:{time:{value:0},heightPx:{value:700},strength:{value:1},hot:{value:new Color()},
    cold:{value:new Color()},lift:{value:1},offset:{value:0},width:{value:1},dotSize:{value:1},
    axis:{value:new Vector(0,1,0)},normalFire:{value:0},palette:{value:0}},
   vertexShader:`
    attribute vec3 random3,surfaceNormal;
    uniform vec3 hot,cold,axis;
    uniform float normalFire,time,heightPx,strength,palette,lift,offset,width,dotSize;
    varying vec3 tint;
    varying float fade;
    vec3 spectrum(float v){return .5+.5*cos(6.28318*(v+vec3(0.,.667,.333)));}
    void main(){
     float age=fract(time*(.48+random3.y*.52)+random3.x);
     vec3 direction=normalFire>.5?normalize(surfaceNormal):axis;
     vec3 side=normalize(cross(direction,abs(direction.y)>.9?vec3(1.,0.,0.):vec3(0.,1.,0.)));
     vec3 p=position+direction*(offset+lift*age*(12.+random3.z*23.)*strength);
     p+=age*width*(side*sin(age*6.+random3.z*26.)*4.+cross(direction,side)*cos(age*7.+random3.x*17.)*3.);
     tint=mix(hot,cold,smoothstep(.12,.85,age));
     if(palette>.5)tint=palette<1.5?spectrum(random3.z+age*.12):mix(color,cold,age*.5);
     float size=dotSize*(.35+1.25*random3.z)*(1.-age*.6);
     fade=sin(age*3.14159)*.8;
     vec4 mv=modelViewMatrix*vec4(p,1.);
     gl_Position=projectionMatrix*mv;
     gl_PointSize=clamp(size*heightPx/max(1.,-mv.z),1.,48.);
    }`,
   fragmentShader:`
    varying vec3 tint;
    varying float fade;
    void main(){
     float r=length(gl_PointCoord-.5)*2.;
     if(r>=1.)discard;
     gl_FragColor=vec4(tint,fade*(1.-smoothstep(.28,1.,r)));
     #include <colorspace_fragment>
    }`
  });
  const result=new Points(geometry,material);
  result.frustumCulled=false;
  result.name='ElkaModelFire';
  layer.add(result);
  return result;
 }
 function start(){
  if(!particles)particles=build();
  particles.visible=true;
  clock=0;last=0;
  canvas.dataset.modelFire='active';
 }
 function stop(){
  if(particles)particles.visible=false;
  delete canvas.dataset.modelFire;
 }
 function frame(now,state){
  if(!particles?.visible)return;
  const u=particles.material.uniforms;
  clock+=last?clamp((now-last)/1000,0,.1)*number(state.et,1,.1,8):0;
  last=now;
  const axis=/^-?[XYZ]$|^normal$/.test(state.mesh44?.fireAxis17)?state.mesh44.fireAxis17:'Y';
  const sign=axis.startsWith('-')?-1:1;
  u.axis.value.set(axis.endsWith('X')?sign:0,axis.endsWith('Y')?sign:0,axis.endsWith('Z')?sign:0);
  u.normalFire.value=axis==='normal'?1:0;
  u.hot.value.set(color(state.meshFlame38?.[0],'#fff19b'));
  u.cold.value.set(color(state.meshFlame38?.[1],'#ee3418'));
  u.palette.value=number(Number(state.mesh44?.meshPalette44),0,0,2);
  u.dotSize.value=number(Number(state.mesh44?.meshFireSize44),.75,.05,12);
  u.lift.value=number(state.eh,1,0,8);
  u.offset.value=number(state.eo,0,-200,200);
  u.strength.value=number(state.ep,1,0,8);
  u.width.value=Math.sqrt(number(state.er,100,0,600)/100);
  u.time.value=clock;
  u.heightPx.value=canvas.height;
 }
 return {start,stop,frame,get active(){return Boolean(particles?.visible)}};
}

// The Studio fire sampler, scoped to this shared surface effect.
export function sampleMesh(f,t,textureLimit,ct,Vector,Vector2,Color){t.updateWorldMatrix(!0,!0);let e=t.matrixWorld.clone().invert(),n=[],i=[],s=new Map,r=0;if(f.traverse(x=>{if(!x.isMesh||!x.visible)return;let g=x.geometry,y=g.attributes.position,b=x.material,A=e.clone().multiply(x.matrixWorld),S=g.index,handedness=Math.sign(A.determinant()),w=M=>new Vector().fromBufferAttribute(y,M).applyMatrix4(A);for(let M=0;M+2<(S?.count??y.count);M+=3){let E=[M,M+1,M+2].map(O=>S?S.getX(O):O),[P,I,C]=E.map(w),z=I.sub(P),L=C.sub(P),D=z.clone().cross(L).length();if(!D)continue;r+=D,i.push(r);let G=Array.isArray(b)?b[g.groups.find(O=>M>=O.start&&M<O.start+O.count)?.materialIndex??0]:b;n.push({a:P,ab:z,ac:L,ids:E,g,material:G,normal:z.clone().cross(L).divideScalar(D).multiplyScalar(handedness)})}}),!r)throw Error("\u0414\u043B\u044F FX \u043D\u0443\u0436\u043D\u0430 \u043F\u043E\u0432\u0435\u0440\u0445\u043D\u043E\u0441\u0442\u044C \u043C\u0435\u0448\u0430");function a(x){if(!s.has(x)){let g=x.image,y=document.createElement("canvas");y.width=Math.max(1,Math.round(g.width*Math.min(1,textureLimit/g.width))),y.height=Math.max(1,Math.round(g.height*Math.min(1,textureLimit/g.width)));let b=y.getContext("2d",{willReadFrequently:!0});b.drawImage(g,0,0,y.width,y.height),s.set(x,{w:y.width,h:y.height,data:b.getImageData(0,0,y.width,y.height).data})}return s.get(x)}let o=42;function c(){return o=Math.imul(o,1664525)+1013904223>>>0,o/4294967296}let l=new Float32Array(ct*3),h=new Float32Array(ct*3),u=new Float32Array(ct*3),normals=new Float32Array(ct*3),d=new Vector2(),p=new Color(),m=new Color();for(let x=0;x<ct;x++){let g=c()*r,y=0,b=i.length-1;for(;y<b;){let D=y+b>>1;i[D]<g?y=D+1:b=D}let{a:A,ab:S,ac:w,g:M,ids:E,material:P,normal}=n[y],I=c(),C=c();I+C>1&&(I=1-I,C=1-C);let z=[1-I-C,I,C];normal.toArray(normals,x*3);A.clone().addScaledVector(S,I).addScaledVector(w,C).toArray(l,x*3),p.copy(P.color??m.set(16777215));let L=P.map,Y=M.attributes[L?.channel?"uv"+L.channel:"uv"];if(L&&Y){d.set(0,0),E.forEach((O,mt)=>{d.x+=Y.getX(O)*z[mt],d.y+=Y.getY(O)*z[mt]}),L.updateMatrix(),L.transformUv(d);let D=a(L),G=4*(Math.min(D.h-1,Math.max(0,Math.floor(d.y*D.h)))*D.w+Math.min(D.w-1,Math.max(0,Math.floor(d.x*D.w))));p.multiply(m.setRGB(D.data[G]/255,D.data[G+1]/255,D.data[G+2]/255,"srgb"))}if(P.vertexColors&&M.attributes.color){let D=M.attributes.color;m.setRGB(0,0,0),E.forEach((G,O)=>{m.r+=z[O]*D.getX(G),m.g+=z[O]*D.getY(G),m.b+=z[O]*D.getZ(G)}),p.multiply(m)}p.toArray(h,x*3),u.set([c(),c(),c()],x*3)}return{pos:l,rgb:h,rand3:u,normals}}
