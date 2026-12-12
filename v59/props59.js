export function decorateRoom(root){
 const mantel=root.getObjectByName('Mantel');
 const sphere=root.children.find(o=>o.isMesh&&/^Bauble_/.test(o.name));
 if(!mantel||!sphere)return;
 const Attribute=mantel.geometry.attributes.position.constructor;
 const material=(source,color,{metal=.08,rough=.35,opacity=1,glow=0,wood=false}={})=>{
   const m=source.material.clone();
   if(!wood){m.map=null;m.normalMap=null;m.roughnessMap=null;m.metalnessMap=null}
   m.color.set(color);m.metalness=metal;m.roughness=rough;
   m.transparent=opacity<1;m.opacity=opacity;m.depthWrite=!m.transparent;m.side=m.transparent?2:0;
   m.emissive.set(color);m.emissiveIntensity=glow;
   return m;
 };
 const wood=material(mantel,0x966449,{wood:true,rough:.36});
 const edge=material(mantel,0xbc845c,{wood:true,rough:.30});
 const bronze=material(mantel,0xbb783d,{metal:.70,rough:.27});
 function add(name,source,mat,geometry,x,y,z){
   const o=source.clone(false);o.name=name;o.material=mat;o.geometry=geometry;
   o.position.set(x,y,z);o.quaternion.identity();o.scale.setScalar(1);
   o.visible=true;root.add(o);return o;
 }
 function mesh(positions,uv,indices){
   const g=new mantel.geometry.constructor();
   g.setAttribute('position',new Attribute(new Float32Array(positions),3));
   g.setAttribute('uv',new Attribute(new Float32Array(uv),2));
   g.setIndex(indices);g.computeVertexNormals();return g;
 }
 function block(name,mat,x,y,z,width,height,depth){
   const m=add(name,mantel,mat,mantel.geometry,x,y,z);m.scale.set(width,height,depth);return m;
 }
 block('Carved mantle clock plinth',wood,.48,1.581,-1.69,1.91,.067,.40);
 block('Carved mantle clock step',edge,.48,1.630,-1.69,1.81,.049,.365);
 block('Carved mantle clock bead',bronze,.48,1.603,-1.474,1.78,.008,.013);
 // A shallow saddle under the dial and curved wooden shoulders tapering to both ends.
 const outline=[[-.88,0],[-.88,.080],[-.75,.057],[-.64,.054],[-.53,.087],[-.41,.148],
   [-.30,.204],[-.21,.214],[-.14,.167],[0,.122],[.14,.167],[.21,.214],[.30,.204],
   [.41,.148],[.53,.087],[.64,.054],[.75,.057],[.88,.080],[.88,0]];
 const positions=[],uv=[],indices=[];
 for(const z of [-.141,.151]){
   outline.forEach(([x,y])=>{positions.push(x,y,z);uv.push(x*.56+.5,y*3.1)});
 }
 const n=outline.length;
 for(let i=0;i<n-1;i++){
   const j=i+1;
   indices.push(i,j,n+i,j,n+j,n+i);
 }
 // Front and rear each use a row of quads above the level base.
 for(const side of [0,1]){
   const z=side?.151:-.141;
   for(let i=1;i<n-2;i++){
     const [a,ha]=outline[i],[b,hb]=outline[i+1],k=positions.length/3;
     positions.push(a,0,z,b,0,z,b,hb,z,a,ha,z);
     uv.push(a*.56+.5,0,b*.56+.5,0,b*.56+.5,hb*3.1,a*.56+.5,ha*3.1);
     if(side)indices.push(k,k+1,k+2,k,k+2,k+3);else indices.push(k,k+2,k+1,k,k+3,k+2);
   }
 }
 add('Curved walnut clock saddle',mantel,edge,mesh(positions,uv,indices),.48,1.643,-1.71);

 function lathe(profile,sides=28){
   const vertices=[],uv=[],indices=[];
   profile.forEach(([radius,y],row)=>{
     for(let i=0;i<=sides;i++){
       const angle=i*Math.PI*2/sides;
       vertices.push(radius*Math.cos(angle),y,radius*Math.sin(angle));
       uv.push(i/sides,row/(profile.length-1));
       if(row>0&&i<sides){
         const a=(row-1)*(sides+1)+i,b=a+sides+1;
         indices.push(a,b,a+1,b,b+1,a+1);
       }
     }
   });
   return mesh(vertices,uv,indices);
 }
 const bottle=material(mantel,0x254930,{metal:.32,rough:.16});
 const foil=material(mantel,0xcfa45c,{metal:.62,rough:.23});
 const cream=material(mantel,0xffe6a1,{metal:.10,rough:.69,glow:.08});
 const glass=material(mantel,0xc1ebff,{metal:.38,rough:.10,opacity:.38,glow:.09});
 const wine=material(mantel,0xe3aa49,{metal:.18,rough:.21,opacity:.67,glow:.13});
 const body=[[0,.006],[.069,.002],[.079,.012],[.080,.245],[.076,.267],[.061,.289],[.036,.315],
   [.029,.351],[.027,.466],[.032,.472],[.032,.484],[0,.484]];
 add('Green champagne bottle',mantel,bottle,lathe(body),.46,.599,.51);
 add('Bottle neck foil',mantel,foil,lathe([[.029,.365],[.029,.456],[.034,.475],[.034,.492],[0,.492]]),.46,.599,.51);
 add('Cream bottle label',mantel,cream,lathe([[.0805,.081],[.0805,.171]]),.46,.599,.51);
 add('Gold label edge',mantel,foil,lathe([[.081,.169],[.081,.175]]),.46,.599,.51);
 const goblet=lathe([[0,0],[.055,0],[.059,.009],[.025,.016],[.011,.023],[.009,.122],
   [.025,.144],[.043,.180],[.053,.218],[.053,.263],[.049,.276],[.046,.272],[.048,.252],
   [.048,.219],[.033,.172],[.018,.148],[0,.139]]);
 const drink=lathe([[0,.147],[.025,.155],[.036,.180],[.046,.211],[0,.211]]);
 for(const [x,z] of [[.28,1.19],[.59,.99]]){
   const bowl=add('Champagne flute',mantel,glass,goblet,x,.600,z);
   bowl.renderOrder=2;
   add('Sparkling gold champagne',mantel,wine,drink,x,.600,z).renderOrder=1;
 }
 const lacquer=[0xbf2436,0xd7a03a,0x116c57];
 const items=[[-.58,1.664,-1.66,.196],[1.44,1.652,-1.66,.169],[1.67,1.638,-1.55,.147]];
 items.forEach(([x,y,z,size],i)=>{
   const m=material(sphere,lacquer[i],{metal:.53,rough:.17,glow:.075});
   add('Christmas ornament on the mantel',sphere,m,sphere.geometry,x,y,z).scale.setScalar(size);
   const pin=lathe([[.018,0],[.017,.026],[0,.028]],16);
   add('Mantel ornament cap',mantel,foil,pin,x,y+size*.46,z);
 });
}
