// Screen effects extracted from Studio.
export function createStudioAtmosphere(snowCanvas,fwCanvas,state){
const snowCtx=snowCanvas.getContext('2d',{alpha:true}),fwCtx=fwCanvas.getContext('2d',{alpha:true});
const mobile=matchMedia('(max-width: 700px)').matches;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const effectiveQuality=()=>['low','high'].includes(state.qm)?state.qm:mobile||matchMedia('(pointer:coarse)').matches?'low':'high';
const enabled=state.fm!==0&&state.fm!==false;
const weatherMode=enabled?(state.wx||'snow'):'off';
const weatherIntensity=Math.max(10,Math.min(100,Number(state.wi)||50));
const weatherSpeed=Math.max(.5,Math.min(3,Number(state.ws)||1));
let snowW=0,snowH=0,snowParticles=[],snowFrame=0,snowLastTime=0;
const fireworksEnabled=false; // Continuous fireworks disabled; ELKA party remains independent.
const fireworksIntensity=Math.max(20,Math.min(100,Number(state.fi)||70));
const fireworksRate=Math.max(10,Math.min(100,Number(state.fr)||45));
let fwFrame=0,fwLast=0,fwNextAt=0,fwRockets=[],fwParticles=[],partyTimers=[];
let audioContext;
function resizeOverlayCanvas(canvas, ctx){
  const autoMobile = window.matchMedia('(max-width: 700px)').matches; const dpr = Math.min(window.devicePixelRatio || 1, effectiveQuality()==='low'?.75:(autoMobile?1.2:1.65));
  canvas.width = Math.round(window.innerWidth * dpr);
  canvas.height = Math.round(window.innerHeight * dpr);
  canvas.style.width = window.innerWidth + 'px'; canvas.style.height = window.innerHeight + 'px';
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return {w:window.innerWidth,h:window.innerHeight,dpr};
}
function makeWeatherParticle(randomY = false){
  const depth = 0.25 + Math.random() * 0.75;
  return {
    x: Math.random() * Math.max(1, snowW),
    y: randomY ? Math.random() * Math.max(1, snowH) : -10 - Math.random() * 35,
    r: 0.45 + depth * 1.65,
    vy: (0.45 + depth * 1.65) * weatherSpeed,
    vx: (Math.random() - 0.5) * 0.55,
    drift: Math.random() * Math.PI * 2,
    driftSpeed: 0.35 + Math.random() * 0.9,
    alpha: 0.22 + depth * 0.63,
    depth,
    length: 7 + depth * 17,
    rainLength: 5 + depth * 17,
    rainWidth: 0.45 + depth * 0.75,
    rainDrift: (Math.random() - 0.5) * 0.55,
    rainAlpha: 0.12 + depth * 0.30
  };
}
function drawScreenWeather(now){
  if(weatherMode === 'off') return;
  const dtSeconds = snowLastTime ? Math.min(0.05, Math.max(0, (now - snowLastTime) / 1000)) : 1/60;
  const dt = dtSeconds * 60; snowLastTime = now;
  snowCtx.clearRect(0, 0, snowW, snowH);
  for(const p of snowParticles){
    if(weatherMode === 'snow'){
      p.y += p.vy * dt;
      p.drift += 0.012 * p.driftSpeed * dt;
      p.x += (p.vx + Math.sin(p.drift) * 0.38) * dt;
      if(p.y > snowH + 30){ Object.assign(p, makeWeatherParticle(false)); p.y = -10; }
      if(p.x < -25) p.x = snowW + 10; else if(p.x > snowW + 25) p.x = -10;
      snowCtx.globalAlpha = p.alpha; snowCtx.fillStyle = '#ffffff';
      snowCtx.beginPath(); snowCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2); snowCtx.fill();
    } else {
      // Rain varies in length, width, brightness and trajectory so it does not read as uniform stripes.
      const heavy = weatherMode === 'heavy';
      const fall = (2.5 + p.depth * (heavy ? 8.2 : 6.2)) * weatherSpeed;
      const drift = (heavy ? 1.05 : 0.72) + p.rainDrift;
      p.y += fall * dt; p.x += drift * dt;
      if(p.y > snowH + p.rainLength + 10){ Object.assign(p, makeWeatherParticle(false)); p.y = -p.rainLength - Math.random()*40; p.x=Math.random()*snowW; }
      if(p.x > snowW + 15) p.x = -10;
      snowCtx.globalAlpha = Math.min(0.62, p.rainAlpha * (heavy ? 1.25 : 1));
      snowCtx.strokeStyle = p.depth > 0.72 ? 'rgba(225,239,255,0.95)' : 'rgba(170,205,238,0.9)';
      snowCtx.lineWidth = p.rainWidth * (heavy ? 1.15 : 0.82);
      snowCtx.beginPath(); snowCtx.moveTo(p.x, p.y);
      snowCtx.lineTo(p.x - drift * (p.rainLength / Math.max(2,fall)), p.y + p.rainLength);
      snowCtx.stroke();
      // Tiny soft highlight gives a few near drops a more liquid, glinting look.
      if(p.depth > 0.84 && Math.random() > 0.72){ snowCtx.globalAlpha *= 0.45; snowCtx.fillStyle='#e8f4ff'; snowCtx.beginPath(); snowCtx.arc(p.x,p.y,0.55,0,Math.PI*2); snowCtx.fill(); }
    }
  }
  snowCtx.globalAlpha = 1;
  snowFrame = requestAnimationFrame(drawScreenWeather);
}
const fwPalette=['#fff7d6','#ffd36a','#ff9d45','#ff5c8a','#ff64d8','#b99bff','#7cecff','#8affc1','#ffffff'];
function resizeFireworks(){resizeOverlayCanvas(fwCanvas,fwCtx)}
function fwRand(a,b){return a+Math.random()*(b-a)}
function launchFirework(x,y,manual=false){
  const w=window.innerWidth,h=window.innerHeight;
  x=x==null?fwRand(w*.12,w*.88):x; y=y==null?fwRand(h*.12,h*.55):y;
  const startY=h+fwRand(10,h*.14), color=fwPalette[Math.floor(Math.random()*fwPalette.length)];
  fwRockets.push({x,y:startY,tx:x,ty:y,v:fwRand(5.4,8.6),color,age:0,manual});
  if(fwRockets.length>10)fwRockets.shift();
}
function burstFirework(x,y,color,party){
  const level=fireworksIntensity/100;
  const styles=['chrysanthemum','peony','ring','willow','palm'];
  const style=styles[Math.floor(Math.random()*styles.length)];
  const count=Math.round((style==='ring'?68:style==='willow'?95:82)*(.55+level*.72));
  const base=fwPalette[Math.floor(Math.random()*fwPalette.length)];
  for(let i=0;i<count;i++){
    const angle=(Math.PI*2*i/count)+fwRand(-.025,.025);
    let speed=style==='ring'?fwRand(2.2,3.8):style==='willow'?fwRand(1.0,3.4):fwRand(1.4,4.8);
    if(style==='palm'&&i%5===0)speed*=1.3;
    const hueColor=(Math.random()<.58?base:(Math.random()<.5?color:fwPalette[Math.floor(Math.random()*fwPalette.length)]));
    fwParticles.push({x,y,party,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed,life:style==='willow'?fwRand(100,165):fwRand(55,105),age:0,color:hueColor,r:style==='willow'?fwRand(.65,1.45):fwRand(.7,1.8),gravity:style==='willow'?.035:.055,drag:style==='willow'?.986:.978,twinkle:Math.random()<.28,trail:style==='willow'||Math.random()<.28});
  }
  // A small secondary glitter ring gives the burst a fine, airy edge instead of a solid ball.
  const glitter=Math.round(24+level*22);
  for(let i=0;i<glitter;i++){const a=Math.random()*Math.PI*2,sp=fwRand(.6,2.2);fwParticles.push({x,y,party,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,life:fwRand(65,125),age:0,color:Math.random()<.7?'#fff2bc':base,r:fwRand(.35,.85),gravity:.04,drag:.985,twinkle:true,trail:true});}
  if(fwParticles.length>2600)fwParticles.splice(0,fwParticles.length-2600);
}
function drawFireworks(now){
  const w=window.innerWidth,h=window.innerHeight,dt=fwLast?Math.min(2,(now-fwLast)/16.67):1;fwLast=now;
  fwCtx.clearRect(0,0,w,h);fwCtx.globalCompositeOperation='lighter';
  if(fireworksEnabled&&now>=fwNextAt){launchFirework();const base=2800-(fireworksRate*22);fwNextAt=now+base+Math.random()*Math.max(600,2400-fireworksRate*14)}
  const nextR=[];
  for(const r of fwRockets){r.age+=dt;const dx=r.tx-r.x,dy=r.ty-r.y,dist=Math.hypot(dx,dy);const step=Math.min(dist,r.v*dt*2.2);r.x+=dx/(dist||1)*step;r.y+=dy/(dist||1)*step;
    fwCtx.globalAlpha=.9;fwCtx.strokeStyle=r.color;fwCtx.lineWidth=1.2;fwCtx.beginPath();fwCtx.moveTo(r.x,r.y+9);fwCtx.lineTo(r.x-dx/(dist||1)*9,r.y-dy/(dist||1)*9);fwCtx.stroke();fwCtx.fillStyle='#fff9df';fwCtx.beginPath();fwCtx.arc(r.x,r.y,1.7,0,Math.PI*2);fwCtx.fill();
    if(dist<r.v*dt*2.6||r.age>95){burstFirework(r.tx,r.ty,r.color,r.manual==='elka');if(r.manual==='elka')playElkaSaluteSound();}else nextR.push(r);
  }
  fwRockets=nextR;
  const alive=[];
  for(const p of fwParticles){p.age+=dt;if(p.age>=p.life)continue;p.vx*=Math.pow(p.drag,dt);p.vy=p.vy*Math.pow(p.drag,dt)+p.gravity*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;
    const fade=Math.max(0,1-p.age/p.life),tw=p.twinkle?(.55+.45*Math.sin(p.age*.65)):1;fwCtx.globalAlpha=fade*tw*(fireworksIntensity/78);fwCtx.fillStyle=p.color;
    if(p.trail){fwCtx.strokeStyle=p.color;fwCtx.lineWidth=Math.max(.35,p.r*.7);fwCtx.beginPath();fwCtx.moveTo(p.x-p.vx*1.9,p.y-p.vy*1.9);fwCtx.lineTo(p.x,p.y);fwCtx.stroke()}
    fwCtx.beginPath();fwCtx.arc(p.x,p.y,p.r,0,Math.PI*2);fwCtx.fill();alive.push(p);
  }
  fwParticles=alive;fwCtx.globalAlpha=1;fwCtx.globalCompositeOperation='source-over';if(!fireworksEnabled&&fwParticles.length===0&&fwRockets.length===0){fwFrame=0;fwCanvas.style.display='none';fwCtx.clearRect(0,0,fwCanvas.width,fwCanvas.height);return;}fwFrame=requestAnimationFrame(drawFireworks);
}
function playElkaSaluteSound(){
 if(audioContext?.state!=='running')return;
 const ac=audioContext,start=ac.currentTime;
 const noise=ac.createBuffer(1,Math.round(ac.sampleRate*.52),ac.sampleRate);
 const samples=noise.getChannelData(0);
 let memory=0;
 for(let i=0;i<samples.length;i++){
  const t=i/ac.sampleRate;
  memory=memory*.88+(Math.random()*2-1)*.12;
  const envelope=Math.exp(-t*12)+.12*Math.exp(-t*5);
  samples[i]=memory*envelope*.63;
 }
 const source=ac.createBufferSource(), tone=ac.createOscillator(), gain=ac.createGain(), low=ac.createGain();
 const filter=ac.createBiquadFilter();filter.type='lowpass';filter.frequency.value=1500;
 source.buffer=noise;
 gain.gain.value=.29;
 tone.type='sine';tone.frequency.setValueAtTime(82,start);tone.frequency.exponentialRampToValueAtTime(42,start+.22);
 low.gain.setValueAtTime(.017,start);low.gain.exponentialRampToValueAtTime(.0001,start+.25);
 source.connect(filter);filter.connect(gain);gain.connect(ac.destination);
 tone.connect(low);low.connect(ac.destination);
 source.start(start);tone.start(start);tone.stop(start+.27);
}

function resize(){
 if(snowFrame)({w:snowW,h:snowH}=resizeOverlayCanvas(snowCanvas,snowCtx));
 if(fwFrame)resizeFireworks();
}
function ensureFireworks(){
 if(fwFrame||!fwCtx)return;
 resizeFireworks();
 fwCanvas.style.display='block';
 fwLast=0;
 fwFrame=requestAnimationFrame(drawFireworks);
}
function start(){
 if(snowCtx&&['snow','rain','heavy'].includes(weatherMode)){
  ({w:snowW,h:snowH}=resizeOverlayCanvas(snowCanvas,snowCtx));
  const low=effectiveQuality()==='low';
  const cap=low?(mobile?100:180):(mobile?450:850);
  const base=Math.min(cap,Math.max(100,Math.floor(snowW*snowH/(low?4200:1900))));
  snowParticles=Array.from({length:Math.max(60,Math.floor(base*weatherIntensity/50))},()=>makeWeatherParticle(true));
  snowCanvas.style.display='block';
  snowFrame=requestAnimationFrame(drawScreenWeather);
 }
 if(fireworksEnabled){
  fwNextAt=performance.now()+500;
  ensureFireworks();
 }
 addEventListener('resize',resize);
}
function stopParty(){
 for(const timer of partyTimers)clearTimeout(timer);
 partyTimers=[];
 fwRockets=fwRockets.filter(rocket=>rocket.manual!=='elka');
 fwParticles=fwParticles.filter(particle=>!particle.party);
}
function startParty(){
 if(!enabled||state.clock?.elkaSalute===false||!fwCtx)return;
 stopParty();
 if(state.clock?.elkaSaluteSound!==false){
  const Audio=window.AudioContext||window.webkitAudioContext;
  if(Audio){
   audioContext ||= new Audio();
   audioContext.resume().catch(()=>{});
  }
 }
 for(const [delay,x,y] of [[0,.22,.38],[440,.78,.31],[940,.72,.48]]){
  const launch=()=>{
   ensureFireworks();
   launchFirework(innerWidth*x,innerHeight*y,'elka');
  };
  if(delay)partyTimers.push(setTimeout(launch,delay));else launch();
 }
}
function stop(){
 stopParty();
 cancelAnimationFrame(snowFrame);
 cancelAnimationFrame(fwFrame);
 snowFrame=fwFrame=0;
 removeEventListener('resize',resize);
 audioContext?.close().catch(()=>{});
}
return {start,stop,startParty,stopParty};
}
