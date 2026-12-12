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
 // The two closed wooden chocks cradle the lower edge of the clock.
 for(const side of [-1,1]){
   const silhouette=[[.13,.027],[.53,.027],[.51,.082],[.40,.12],[.31,.215],[.203,.258],[.145,.176]];
   const positions=[],uv=[],indices=[];
   for(const z of [-.176,.176])
     for(const [x,y] of silhouette){positions.push(side*x,y,z);uv.push(x*1.5,y*2.7);}
   const count=silhouette.length;
   for(let i=1;i<count-1;i++)indices.push(0,i+1,i,count,count+i,count+i+1);
   for(let i=0;i<count;i++){
     const next=(i+1)%count;
     indices.push(i,next,i+count,next,next+count,i+count);
   }
   if(side<0)for(let i=0;i<indices.length;i+=3)[indices[i+1],indices[i+2]]=[indices[i+2],indices[i+1]];
   add('Solid walnut clock chock',mantel,edge,mesh(positions,uv,indices),.48,1.548,-1.69);
 }
 block('Concealed ledge below dial',wood,.48,1.625,-1.70,.32,.151,.22);

 function lathe(profile,sides=36,start=0,arc=Math.PI*2){
   const vertices=[],uv=[],indices=[];
   profile.forEach(([radius,y],row)=>{
     for(let i=0;i<=sides;i++){
       const angle=start+i*arc/sides;
       vertices.push(radius*Math.cos(angle),y,radius*Math.sin(angle));
       uv.push(1-i/sides,1-row/(profile.length-1));
       if(row>0&&i<sides){
         const a=(row-1)*(sides+1)+i,b=a+sides+1;
         indices.push(a,b,a+1,b,b+1,a+1);
       }
     }
   });
   return mesh(vertices,uv,indices);
 }
 const bottle=material(mantel,0x243b20,{metal:.30,rough:.19});
 const foil=material(mantel,0xe0b354,{metal:.72,rough:.25});
 const label=material(mantel,0xffffff,{metal:0,rough:.84,glow:.08});
 const glass=material(mantel,0xc1ebff,{metal:.38,rough:.10,opacity:.38,glow:.09});
 const wine=material(mantel,0xe3aa49,{metal:.18,rough:.21,opacity:.67,glow:.13});
 const body=[[0,.028],[.055,.019],[.077,.002],[.092,.005],[.104,.020],[.105,.075],
   [.104,.234],[.100,.270],[.093,.303],[.082,.328],[.065,.351],[.049,.371],
   [.037,.398],[.033,.442],[.033,.503],[.039,.519],[.039,.539],[.030,.547],[0,.547]];
 const x=.46,y=.599,z=.51;
 add('Soviet sparkling wine bottle',mantel,bottle,lathe(body),x,y,z);
 add('Crimped gold champagne capsule',mantel,foil,lathe([[.047,.375],[.043,.394],[.036,.414],
   [.035,.501],[.042,.513],[.043,.532],[.040,.547],[.035,.553],[0,.554]]),x,y,z);
 const img=new Image(),map=mantel.material.map.clone();
 map.source=new map.source.constructor(img);map.flipY=false;map.colorSpace='srgb';
 label.map=map;label.emissiveMap=map;
 const frontLabel=add('Historical Soviet champagne label',mantel,label,
   lathe([[.106,.084],[.1055,.238]],36,.25,Math.PI-.50),x,y,z);
 frontLabel.visible=false;
 img.onload=()=>{map.needsUpdate=true;frontLabel.visible=true};
 img.src=new URL('./soviet-champagne60.jpg',import.meta.url).href;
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
 const items=[[-.63,1.650,-1.65,.196],[1.42,1.6365,-1.65,.169],[1.69,1.6255,-1.57,.147]];
 items.forEach(([x,y,z,size],i)=>{
   const m=material(sphere,lacquer[i],{metal:.53,rough:.17,glow:.075});
   add('Christmas ornament on the mantel',sphere,m,sphere.geometry,x,y,z).scale.setScalar(size);
   const pin=lathe([[.018,0],[.017,.026],[0,.028]],16);
   add('Mantel ornament cap',mantel,foil,pin,x,y+size*.46,z);
 });
}
