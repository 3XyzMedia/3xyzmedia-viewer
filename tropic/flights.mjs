const bounded=(n,fallback,min,max)=>Number.isFinite(n)?Math.min(max,Math.max(min,n)):fallback;
const colors=['186,228,255','255,227,181','127,204,255','227,192,255','189,254,248'];
const waveColors=['84,193,255','123,220,255','194,238,255','175,159,255'];

export function makeFlight(config, streaks){
  if(!config||typeof config!=='object')return null;
  const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
  function resize(){
    const scale=Math.min(1,1100/Math.max(innerWidth,innerHeight));
    const w=Math.max(1,Math.round(innerWidth*scale)),h=Math.max(1,Math.round(innerHeight*scale));
    if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
    return {scale,w,h};
  }
  resize();
  if(!ctx)return null;
  const mobile=matchMedia('(pointer:coarse)').matches;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const settings=kind=>typeof config.read==='function'?config.read(kind):config[kind];
  const points=Array.from({length:mobile?385:680},(_,index)=>{
    const angle=(index*.381966011+.036*Math.random())*Math.PI*2;
    return {x:Math.cos(angle),y:Math.sin(angle),depth:(index*.618033989)%1,
      size:.36+.64*Math.random(),color:(streaks?waveColors:colors)[index%(streaks?waveColors.length:colors.length)]};
  });
  let running=false,previous=0,frame=0;
  function paint(now){
    if(!running)return;
    const {scale,w,h}=resize();
    ctx.clearRect(0,0,w,h);
    ctx.globalCompositeOperation='lighter';
    const dt=Math.min(.062,(now-(previous||now))/1000);
    previous=now;
    const speed=bounded(settings('speed'),streaks?3:1,.2,12)*(reduced?.45:1);
    const density=bounded(settings('density'),streaks?65:100,5,100)/100;
    const count=Math.min(points.length,Math.max(14,Math.round(density*(streaks
      ? bounded(settings('count'),250,25,1200)*1.25
      : bounded(settings('count'),100,10,200)*(mobile?2.45:3.85)))));
    const radius=Math.min(w,h)*.47,cx=w*.5,cy=h*.49;
    function project(depth){return radius*(.48+depth*depth*1.63);}
    for(let i=0;i<count;i++){
      const star=points[i];
      star.depth=(star.depth+dt*speed*(streaks?.23:.49)*star.size)%1;
      const depth=star.depth;
      const envelope=Math.min(1,depth*8,(1-depth)*7);
      const alpha=envelope*(.49+.51*depth);
      const position=project(depth);
      const x=cx+star.x*position,y=cy+star.y*position;
      if(streaks){
        const tail=project(Math.max(0,depth-(.14+.047*speed)*star.size));
        // Give the ray a visible length even when the frame interval is short.
        ctx.strokeStyle=`rgba(${star.color},${.42*alpha})`;
        ctx.lineWidth=(1.15+1.6*depth)*Math.max(.7,scale);
        ctx.beginPath();ctx.moveTo(cx+star.x*tail,cy+star.y*tail);ctx.lineTo(x,y);ctx.stroke();
        const tip=tail+(position-tail)*.69;
        ctx.strokeStyle=`rgba(227,247,255,${.84*alpha})`;
        ctx.lineWidth=(.82+1.1*depth)*Math.max(.7,scale);
        ctx.beginPath();ctx.moveTo(cx+star.x*tip,cy+star.y*tip);ctx.lineTo(x,y);ctx.stroke();
      }else{
        const size=(1.1+2.55*depth)*star.size*Math.max(.7,scale);
        ctx.fillStyle=`rgba(${star.color},${.19*alpha})`;
        ctx.beginPath();ctx.arc(x,y,size*2.35,0,Math.PI*2);ctx.fill();
        ctx.fillStyle=`rgba(${star.color},${alpha})`;
        ctx.beginPath();ctx.arc(x,y,size,0,Math.PI*2);ctx.fill();
      }
    }
    frame=requestAnimationFrame(paint);
  }
  return {
    canvas,active:()=>running,
    set(on){
      if(running===on)return;
      running=on;
      cancelAnimationFrame(frame);
      previous=0;
      if(on)paint(performance.now());
    },
  };
}
