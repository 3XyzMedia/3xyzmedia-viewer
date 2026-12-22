const bounded=(n,fallback,min,max)=>Number.isFinite(n)?Math.min(max,Math.max(min,n)):fallback;
const colors=['210,235,255','255,224,185','186,218,255','220,193,255','171,245,255','255,203,219'];
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;

export function makeFlight(config, streaks){
  if(!config||typeof config!=='object')return null;
  const canvas=document.createElement('canvas'), ctx=canvas.getContext('2d');
  if(!ctx)return null;
  const mobile=matchMedia('(pointer:coarse)').matches;
  const speed=bounded(config.speed,streaks?3:1,.2,12)*(reduced?.35:1);
  const density=bounded(config.density,65,5,100)/100;
  const count=Math.round(streaks
    ? bounded(config.count,250,25,mobile?420:1200)*density
    : bounded(config.count,100,10,200)*(mobile?2.3:4.5));
  const points=Array.from({length:count},()=>{
    const angle=Math.random()*Math.PI*2;
    return {x:Math.cos(angle),y:Math.sin(angle),depth:.04+Math.random()*.96,
      size:Math.random(),color:colors[Math.floor(Math.random()*colors.length)]};
  });
  let running=false, previous=0, frame=0;
  function paint(now){
    if(!running)return;
    const scale=Math.min(1,860/Math.max(innerWidth,innerHeight));
    const w=Math.max(1,Math.round(innerWidth*scale)), h=Math.max(1,Math.round(innerHeight*scale));
    if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
    ctx.clearRect(0,0,w,h);
    ctx.globalCompositeOperation='lighter';
    const dt=Math.min(.05,(now-(previous||now))/1000);
    previous=now;
    const cx=w*.5,cy=h*.49;
    for(const star of points){
      const before=star.depth;
      star.depth+=dt*speed*(streaks?.15+before*.48:.055+.025*star.size);
      if(star.depth>=1){star.depth=.04;continue;}
      const k=star.depth*star.depth, lastK=before*before;
      const x=star.x*w*.76,y=star.y*h*.67;
      const color=`rgba(${star.color},${.16+.75*k})`;
      if(streaks){
        ctx.strokeStyle=color;ctx.lineWidth=(.6+star.size*.8)*scale;
        ctx.beginPath();ctx.moveTo(cx+lastK*x,cy+lastK*y);ctx.lineTo(cx+k*x,cy+k*y);ctx.stroke();
      }else{
        ctx.fillStyle=color;ctx.beginPath();
        ctx.arc(cx+k*x,cy+k*y,(.2+1.9*k)*(.68+.65*star.size)*scale,0,Math.PI*2);
        ctx.fill();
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
      if(on)frame=requestAnimationFrame(paint);
    },
  };
}
