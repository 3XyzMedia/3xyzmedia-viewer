export function finishRoom(root, rod, painting, lights) {
 const vector=(x,y,z)=>root.position.clone().set(x,y,z);
 const floor=root.getObjectByName('Island');
 const fireGlow={value:1}, treeGlow={value:0}, time={value:0};
 if(floor){
   const material=floor.material=floor.material.clone();
   material.depthWrite=false;
   const pixels=painting.material.map.clone();
   const baseFloor=new Image();
   pixels.source=new pixels.source.constructor(baseFloor);
   pixels.colorSpace='';pixels.flipY=false;
   const hasBake={value:0};
   baseFloor.onload=()=>{pixels.needsUpdate=true;hasBake.value=1};
   baseFloor.src=new URL('./floor57.jpg',import.meta.url).href;
   material.onBeforeCompile=shader=>{
     Object.assign(shader.uniforms,{fireGlow,treeGlow,time57:time, floorBake:{value:pixels}, hasBake});
     shader.vertexShader='varying vec3 islandPoint;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n islandPoint=position;');
     shader.fragmentShader=`
       varying vec3 islandPoint;
       uniform float fireGlow, treeGlow, time57;
       uniform sampler2D floorBake;
       uniform float hasBake;
       float g57(vec2 p,vec2 c,vec2 s) { vec2 d=(p-c)/s;return exp(-dot(d,d)); }
       vec3 reflection57(vec2 p,vec2 c,vec3 tint,float phase){
         float streak=g57(p,c,vec2(.11,.38))*.48+g57(p,c,vec2(.060,.115))*1.65;
         return tint*streak*(.78+.22*sin(time57*3.1+phase));
       }
     `+shader.fragmentShader.replace('#include <opaque_fragment>',`
       vec2 p57=islandPoint.xz;
       float radius=length(p57-vec2(0.,-.52))/4.52;
       float rim57=smoothstep(.70,1.0,radius);
       vec3 baked=texture2D(floorBake,(p57+vec2(0.,.52))/9.3+.5).rgb;
       vec3 floor57=mix(vec3(.008,.025,.052),baked*baked/.56,hasBake);
       floor57+=fireGlow*vec3(.94,.21,.014)*(g57(p57,vec2(.48,-.80),vec2(.72,1.32))*.60+g57(p57,vec2(.48,-.69),vec2(.24,.9))*.52);
       floor57+=treeGlow*1.65*reflection57(p57,vec2(2.78,-.32),vec3(.45,.16,.022),6.);
       floor57+=treeGlow*1.65*reflection57(p57,vec2(3.24,-.21),vec3(.011,.24,.63),7.);
       floor57+=treeGlow*1.65*reflection57(p57,vec2(3.04,.15),vec3(.44,.025,.031),8.);
       float blueVein=max(0.,baked.b-.61*baked.r-.15);
       float current58=pow(.5+.5*cos(p57.x*3.1-p57.y*2.7-time57*2.5),12.);
       floor57+=vec3(.11,.38,.76)*blueVein*current58*(.60+treeGlow*.9);
       outgoingLight=floor57;
       diffuseColor.a=clamp(.65+rim57*.20+length(floor57)*.33,.68,.98);
       #include <opaque_fragment>
     `);
   };
   material.customProgramCacheKey=()=> 'island-finish57';
 }
 const outline=painting.quaternion;
 function framePoint(x,y,z){return vector(x,y,z).applyQuaternion(outline).add(painting.position)}
 for(const axis of [-1,1]){
   const rails=[
     [framePoint(-.932,.646*axis,.007),framePoint(.932,.646*axis,.007)],
     [framePoint(.917*axis,-.686,.007),framePoint(.917*axis,.686,.007)],
   ];
   for(const [a,b] of rails){
     const dark=rod(a,b,.065,0x563015);
     dark.material.metalness=.19;dark.material.roughness=.32;dark.material.emissiveIntensity=.1;
     const gold=rod(a.clone().add(vector(0,0,.033)),b.clone().add(vector(0,0,.033)),.018,0xe6a652);
     gold.material.metalness=.83;gold.material.roughness=.17;gold.material.emissiveIntensity=.32;
   }
 }
 const goldTrim=rod(framePoint(-.47,.72,.15),framePoint(.47,.72,.15),.033,0xdeb061);
 goldTrim.material.metalness=.65;goldTrim.material.roughness=.15;goldTrim.material.emissiveIntensity=.42;
 for(const object of lights){
   if(!object.name.startsWith('Bauble_'))continue;
   object.scale.multiplyScalar(1.34);
   const material=object.material;material.roughness=.125;material.metalness=.52;material.envMapIntensity=1.5;
   const bulbId=Number(object.name.split('_')[1]);
   if(bulbId%3===0)material.onBeforeCompile=shader=>{
     shader.vertexShader='varying vec3 ornamentPoint;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n ornamentPoint=position;');
     shader.fragmentShader='varying vec3 ornamentPoint;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
       #include <color_fragment>
       float a57=atan(ornamentPoint.z,ornamentPoint.x);
       float fluting=pow(.5+.5*cos(a57*12.+ornamentPoint.y*5.),9.);
       float band=exp(-pow(ornamentPoint.y*12.,2.));
       diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.91,.48,.12),max(fluting*.78,band*.49));
     `);
   };
 }
 return (seconds,fire,tree)=>{time.value=seconds;fireGlow.value=fire? .88+.12*Math.sin(seconds*7.7):0;treeGlow.value=tree};
}
