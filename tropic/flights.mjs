const bounded=(value, fallback, min, max)=>
  Number.isFinite(value)?Math.min(max,Math.max(min,value)):fallback;

export function makeFlight(config, streaks){
  if(config?.on!==true)return null;
  const {makeStars,drawStars,drawSpace}=window.xyzStudioFlights;
  const canvas=document.createElement('canvas'), ctx=canvas.getContext('2d',{alpha:true});
  if(!ctx)return null;
  const lowQuality=matchMedia('(pointer:coarse), (max-width: 700px)').matches;
  const speed=bounded(config.speed,streaks?3:1,.2,12);
  const count=bounded(config.count,streaks?250:100,streaks?25:10,streaks?1200:200);
  const density=bounded(config.density,65,5,100);
  let frame=0, previous=0, running=false, particles=[];
  function resize(force=false){
    const w=innerWidth,h=innerHeight;
    const dpr=Math.min(devicePixelRatio||1,!streaks&&lowQuality?.7:1.5);
    const width=Math.round(w*dpr),height=Math.round(h*dpr);
    if(force||canvas.width!==width||canvas.height!==height){
      canvas.width=width;canvas.height=height;
      ctx.setTransform(dpr,0,0,dpr,0,0);
      if(!streaks)particles=makeStars(w,h,count,lowQuality);
    }
    return {w,h};
  }
  resize(true);
  function paint(now){
    if(!running)return;
    const {w,h}=resize();
    const dt=Math.min(.05,previous?(now-previous)/1000:.016);
    previous=now;
    ctx.clearRect(0,0,w,h);
    if(streaks)drawSpace(ctx,particles,w,h,dt,count,speed,density);
    else drawStars(ctx,particles,w,h,now,dt,speed);
    frame=requestAnimationFrame(paint);
  }
  return {canvas,active:()=>running,set(on){
    if(running===on)return;
    running=on;
    cancelAnimationFrame(frame);
    previous=0;
    if(on)paint(performance.now());
    else if(streaks)particles=[];
  }};
}
