export function furnishRoom(root, rod, prism, crown) {
 const get=name=>root.getObjectByName(name);
 const vec=(x,y,z)=>root.position.clone().set(x,y,z);
 const stand=(x,y,z,r,h,tint)=>{
   const wood=rod(vec(x,y,z),vec(x,y+h,z),r,tint);
   wood.material.emissiveIntensity=.08;
   wood.material.metalness=.26;
   wood.material.roughness=.34;
   return wood;
 };
 const standTrim=(x,y,z,r,h)=>stand(x,y,z,r,h,0xc1894f);
 stand(.48,1.55,-1.7,.45,.065,0x522414);
 standTrim(.48,1.612,-1.7,.415,.019);
 stand(.48,1.627,-1.7,.33,.13,0x542a20);
 for(const side of [-1,1]){
   const shoe=rod(vec(.48+side*.22,1.66,-1.85),vec(.48+side*.22,1.735,-1.55),.054,0x8c522d);
   shoe.material.emissiveIntensity=.09;
 }
 // Clock face and the original clock overlays share the parent transform.
 prism.geometry=crown.geometry;
 prism.position.set(-1.27,.875,.84);
 prism.scale.setScalar(.85);
 prism.material=crown.material.clone();
 prism.material.onBeforeCompile=crown.material.onBeforeCompile;
 stand(-1.27,.596,.84,.285,.063,0x4a2d24);
 standTrim(-1.27,.656,.84,.269,.014);
 const drawing=get('Sketchbook');
 drawing.position.set(-.61,.607,1.01);
 drawing.scale.set(.42,.43,.001);
 const plan=drawing.clone();
 plan.name='Original topographic plan';
 plan.position.set(.085,.609,.77);
 plan.scale.set(.73,.548,.001);
 plan.material=drawing.material.clone();
 const img=new Image(),map=plan.material.map.clone();
 map.source=new map.source.constructor(img);
 img.onload=()=>{map.needsUpdate=true;plan.visible=true};
 img.src=new URL('./topoplan58.jpg',import.meta.url).href;
 plan.material.map=map;plan.material.emissiveMap=map;plan.material.metalness=0;plan.material.roughness=1;
 plan.material.emissive.set(0xa6a6a6);plan.material.emissiveIntensity=.30;
 plan.visible=false;root.add(plan);
 // Separate trim surfaces and remove overlap at rug corners.
 let edge=0;
 root.traverse(o=>{
   if(o.name.startsWith('Rugselvedge')||o.name.startsWith('Rug selvedge')){
     o.position.y=.045;
     if(edge++<2)o.scale.z=1.733;
   }
   if(o.name.startsWith('Mantelcornice')||o.name.startsWith('Mantel cornice'))o.position.z+=.021;
   if(o.name.startsWith('Moulding')){o.position.z+=.012;o.scale.x+=.018}
 });
 addBlanket(root,vec);
 return seconds=>{
   prism.rotation.y=seconds*.74;
   prism.material.emissive.setHSL((seconds*.20+.42)%1,.95,.30);
   prism.material.emissiveIntensity=1.05;
 };
}

function addBlanket(root,vec){
 const sofa=root.children.find(o=>/^Sofa.?upholstered.?base$/i.test(o.name));
 if(!sofa)return;
 const fabric=sofa.clone();
 fabric.name='Folded wool throw';
 fabric.position.copy(sofa.position);
 fabric.quaternion.copy(sofa.quaternion);
 fabric.scale.setScalar(1);
 const vertices=[],uv=[],indices=[];
 const columns=24,rows=28;
 for(let row=0;row<=rows;row++){
   const t=row/rows;
   // The throw crosses the cushion, curls over its edge and hangs down.
   const lip=Math.max(0,(t-.64)/.36);
   for(let col=0;col<=columns;col++){
     const u=col/columns;
     const fold=Math.sin(u*25+t*4)*(.025+lip*.028)+Math.sin(u*52-t*3)*.008;
     vertices.push(.04+u*.60+t*.13,.390+fold-.44*lip*lip,.04+.54*Math.min(t/.66,1)+.068*lip);
     uv.push(u,t);
     if(row<rows&&col<columns){const i=row*(columns+1)+col;indices.push(i,i+columns+1,i+1,i+1,i+columns+1,i+columns+2)}
   }
 }
 const geometry=new sofa.geometry.constructor(),Attribute=sofa.geometry.attributes.position.constructor;
 geometry.setAttribute('position',new Attribute(new Float32Array(vertices),3));
 geometry.setAttribute('uv',new Attribute(new Float32Array(uv),2));
 geometry.setIndex(indices);geometry.computeVertexNormals();
 fabric.geometry=geometry;
 fabric.material=sofa.material.clone();
 fabric.material.map=null;fabric.material.normalMap=null;fabric.material.side=2;
 fabric.material.color.set(0xd2a67e);fabric.material.roughness=.94;
 fabric.material.onBeforeCompile=shader=>{
   shader.vertexShader='varying vec2 clothUV;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n clothUV=uv;');
   shader.fragmentShader='varying vec2 clothUV;\n'+shader.fragmentShader.replace('#include <color_fragment>',`
     #include <color_fragment>
     float xStripe=sin(clothUV.x*39.0),yStripe=sin(clothUV.y*47.0);
     float checks=(.75+.17*xStripe+.16*yStripe);
     float yarn=.94+.06*sin(clothUV.x*710.)*sin(clothUV.y*850.);
     diffuseColor.rgb*=checks*yarn;
     diffuseColor.rgb+=vec3(.11,.055,.021)*(step(.90,xStripe)+step(.91,yStripe));
   `);
 };
 root.add(fabric);
}
