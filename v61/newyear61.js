export function remainingUntilNewYear(now){
 const midnight=new Date(now.getFullYear()+1,0,1,0,0,0,0);
 const total=Math.max(0,Math.floor((midnight-now)/60000));
 return {days:Math.floor(total/1440),hours:Math.floor(total/60)%24,minutes:total%60};
}

export function prepareCountdown(poster){
 if(!poster)return ()=>{};
 const style=document.createElement('style');
 style.textContent=`
   #midnightCountdown61[hidden]{display:none}
   #midnightCountdown61{position:fixed;z-index:12;transform:translate(-50%,-100%);pointer-events:none;
     min-width:188px;padding:8px 14px 9px;border:1px solid #a5ff5a;border-radius:9px;
     background:linear-gradient(180deg,rgba(8,19,19,.97),rgba(2,7,10,.96));
     box-shadow:0 0 7px #bdff00,0 0 20px rgba(161,255,0,.54),0 0 37px rgba(8,255,224,.31),inset 0 0 13px rgba(90,255,135,.19);
     color:#eafff0;text-align:center;letter-spacing:.07em;
     font-family:Arial,Helvetica,sans-serif}
   #midnightCountdown61 strong{display:block;color:#eafff0;font-size:10px;font-weight:700;letter-spacing:.18em}
   #midnightCountdown61 .countdown-values{margin-top:5px;display:flex;justify-content:center;gap:12px;align-items:baseline}
   #midnightCountdown61 b{color:#caff90;font-size:21px;font-variant-numeric:tabular-nums;font-weight:700;text-shadow:0 0 7px rgba(165,255,90,.75)}
   #midnightCountdown61 small{font-size:10px;color:#c7e9d1;margin-left:3px;letter-spacing:0}
   @media(max-width:600px){
     #midnightCountdown61{min-width:151px;padding:6px 9px 7px}
     #midnightCountdown61 .countdown-values{gap:7px;margin-top:3px}
     #midnightCountdown61 b{font-size:17px}
   }
 `;
 document.head.append(style);
 const panel=document.createElement('section');panel.id='midnightCountdown61';panel.hidden=true;
 const title=document.createElement('strong');title.textContent='ДО НОВОГО ГОДА';
 const output=document.createElement('div');output.className='countdown-values';output.setAttribute('role','timer');
 const units=[['days','дн.','дни'],['hours','ч','часы'],['minutes','мин','минуты']];
 const values=units.map(([key,abbr,label])=>{
   const cell=document.createElement('span'),number=document.createElement('b'),suffix=document.createElement('small');
   suffix.textContent=abbr;suffix.setAttribute('aria-hidden','true');
   cell.append(number,suffix);output.append(cell);
   return {key,label,number};
 });
 panel.append(title,output);document.body.append(panel);
 const world=poster.position.clone();
 let lastMinute=null;
 return visible=>{
   const camera=window.clockCamera49?.math(),canvas=document.getElementById('glbScene36');
   if(!visible||!camera||!canvas){panel.hidden=true;return}
   // Local poster geometry runs from -0.5 to +0.5. The label follows its top centre.
   poster.localToWorld(world.set(0,.61,.62));
   world.sub(camera.cam);
   const depth=world.dot(camera.f),rect=canvas.getBoundingClientRect();
   const pixelScale=rect.height/(2*Math.tan(35*Math.PI/180)*depth);
   const x=rect.left+rect.width/2+world.dot(camera.right)*pixelScale;
   const y=rect.top+rect.height/2-world.dot(camera.up)*pixelScale;
   if(depth<=.01||x<rect.left||x>rect.right||y<rect.top+38||y>rect.bottom){panel.hidden=true;return}
   const now=new Date(),minute=Math.floor(now.getTime()/60000);
   if(minute!==lastMinute){
     const time=remainingUntilNewYear(now);
     for(const {key,label,number} of values){
       number.textContent=key==='days'?String(time[key]):String(time[key]).padStart(2,'0');
       number.setAttribute('aria-label',label+' '+time[key]);
     }
     lastMinute=minute;
   }
   panel.hidden=false;
   const half=panel.offsetWidth/2+8;
   panel.style.left=Math.max(rect.left+half,Math.min(rect.right-half,x)).toFixed(1)+'px';
   panel.style.top=y.toFixed(1)+'px';
 };
}
