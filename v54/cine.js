export function cinematic(root){
 const get=n=>root.getObjectByName(n),time={value:0},phase={value:-1},power={value:1},inverse={value:root.matrixWorld.clone().invert()};
 const noise=`
 float hash54(vec2 v){return fract(sin(dot(v,vec2(127.1,311.7)))*43758.5);}
 float noise54(vec2 v){vec2 i=floor(v),f=fract(v);f=f*f*(3.-2.*f);return mix(mix(hash54(i),hash54(i+vec2(1,0)),f.x),mix(hash54(i+vec2(0,1)),hash54(i+1.),f.x),f.y);}
 float fog54(vec2 v){return noise54(v)*.52+noise54(2.1*v+3.)*.28+noise54(4.23*v+13.)*.14+noise54(8.57*v)*.06;}
 vec3 rgb54(float y){return .5+.5*cos(6.28318*(.80*y+vec3(0.,-.333,-.667)));}
 `;
 function paint(o,key,body,blend=true){
  const m=o.material=o.material.clone(),prior=m.onBeforeCompile,cache=m.customProgramCacheKey();m.transparent=blend;m.depthWrite=!blend;
  m.onBeforeCompile=function(s,r){prior.call(this,s,r);Object.assign(s.uniforms,{rmTime:time,rmPhase:phase,rmFire:power,rmInverse:inverse});
   s.vertexShader='varying vec2 ru;varying vec3 rp;uniform mat4 rmInverse;\n'+s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nru=uv;rp=(rmInverse*modelMatrix*vec4(transformed,1.)).xyz;');
   s.fragmentShader='varying vec2 ru;varying vec3 rp;uniform float rmTime,rmPhase,rmFire;\n'+noise+s.fragmentShader.replace('#include <opaque_fragment>',body+'\n#include <opaque_fragment>');};
  m.customProgramCacheKey=()=>cache+key;m.needsUpdate=true;
 }
 for(let i=0;i<4;i++)paint(get('HearthVeil_'+i),'fire'+i,`
 float y=1.-ru.y,t=rmTime*.90+${i}.74;float n=fog54(vec2(ru.x*5.,y*3.1-t));float x=ru.x+(n-.5)*(.08+.27*y);
 float f=fog54(vec2(x*10.+2.*n,4.7*y-t*2.7));float tip=.44+.17*sin(x*17.+${i}.0)+.09*sin(36.*x-t)+(f-.5)*1.12;float heat=clamp(2.9*(tip-y)+f*.24,0.,1.);
 diffuseColor.a=rmFire*smoothstep(-.03,.12,tip-y)*smoothstep(.0,.13,x)*(1.-smoothstep(.84,1.,x))*smoothstep(.0,.06,y)*(.26+.5*f);
 outgoingLight=mix(vec3(.64,.028,.002),vec3(2.4,.48,.015),smoothstep(.10,.72,heat));outgoingLight=mix(outgoingLight,vec3(4.,2.,.42),smoothstep(.72,1.,heat));`);
 paint(get('MoonHaze'),'incident',`float y=abs(ru.y-.5)*2.;diffuseColor.a=smoothstep(2.,5.,rmPhase)*(1.-smoothstep(10.,12.,rmPhase))*(.08+.22*fog54(vec2(ru.x*6.-rmTime*.12,ru.y)))*exp(-4.*y*y)*(1.-smoothstep(.78,1.,y));outgoingLight=vec3(.69,.82,1.);`);
 paint(get('SpectralHaze'),'spectrum',`diffuseColor.a=smoothstep(5.3,6.45,rmPhase)*(1.-smoothstep(10.3,12.,rmPhase))*(.08+.30*fog54(vec2(ru.x*5.-rmTime*.1,ru.y*2.)))*smoothstep(0.,.16,ru.y)*(1.-smoothstep(.84,1.,ru.y))*(1.-smoothstep(.89,1.,ru.x));outgoingLight=rgb54(ru.y);`);
 paint(get('MoonHalo'),'halo',`float d=length((ru-.5)*2.);diffuseColor.a=.23*exp(-5.*d*d)*(1.-smoothstep(.68,1.,d));outgoingLight=vec3(.47,.59,1.);`);
 paint(get('LunarPool'),'pool',`vec2 q=ru;diffuseColor.a=.25*smoothstep(.15,4.,rmPhase)*(1.-smoothstep(9.,12.,rmPhase))*smoothstep(.0,.17,q.x)*(1.-smoothstep(.83,1.,q.x))*smoothstep(.0,.19,q.y)*(1.-smoothstep(.80,1.,q.y))*smoothstep(.012,.06,abs(q.x-.5));outgoingLight=vec3(.32,.43,.69);`);
 root.traverse(o=>{if(!o.isMesh||(!o.name.startsWith('Bauble_')&&o.name!=='SnowFir'))return;const ball=o.name!=='SnowFir';
 paint(o,ball?'arc':'bough',`float dy=rp.y-(2.84-clamp((rmPhase-6.38)/3.2,0.,1.)*2.34);float band=exp(-pow(abs(dy)/${ball?'.077':'.16'},2.));outgoingLight+=rgb54(clamp(.5+dy*3.+(rp.x-2.99)*.2,0.,1.))*band*smoothstep(6.35,6.8,rmPhase)*(1.-smoothstep(10.,12.,rmPhase))*${ball?'1.35':'.26'};`,false)});
 const light=get('Firelight'),base=light.intensity;
 return(t,p,on)=>{time.value=t;phase.value=p;power.value=on?1:0;inverse.value.copy(root.matrixWorld).invert();light.intensity=on?base*(.93+.09*Math.sin(t*7.1)+.07*Math.sin(t*11.4)):0};
}
