export const modeLabels = {
  hero:'Земля', solstice:'Солнцестояние', terminator:'Терминатор',
  almucantar:'Альмукантарат', birthday:'22 декабря',
};
export const defaultButtons = Object.keys(modeLabels);
const labelControls = {
  gpu57Duration:[4,20], gpu57Hold:[0,6],
  gpu57RotX:[0,360], gpu57RotY:[0,360], gpu57RotZ:[0,360],
  gpu57OffX:[-5,5], gpu57OffY:[-5,5], gpu57OffZ:[-5,5],
  gpu57Scale:[.2,8], gpu57Spread:[.2,60], gpu57Size:[1,14],
  gpuZoom:[3,50], gpuModelRadius:[.3,3000], gpuBurstPower:[1,30],
};
export const defaultLabelFile='LABEL_RGB_20000.xyzrgb.bin';
export function labelTarget(value) {
  const name=typeof value==='string'?value.trim():'';
  if(!name||name===defaultLabelFile)return undefined;
  const url=publicMusic(name);
  if(url&&/\.xyzrgb\.bin$/i.test(new URL(url).pathname))return url;
  const file=name.replace(/^(?:\/VIEWER\/)?morph-targets\//,'');
  if(!/^[a-z0-9._-]{1,120}\.xyzrgb\.bin$/i.test(file)||file.includes('..'))return undefined;
  return new URL('morph-targets/'+file,'https://3xyzmedia.github.io/3xyzmedia-viewer/').href;
}
export function cleanLabel(value) {
  const settings=value?.controls||{};
  const controls={};
  for(const [id,[min,max]] of Object.entries(labelControls)){
    const raw=settings[id];
    if((typeof raw==='number'||typeof raw==='string'&&raw.trim())&&Number.isFinite(Number(raw))){
      controls[id]=Math.min(max,Math.max(min,Number(raw)));
    }
  }
  const front=value?.front;
  return {
    brand:value?.brand===true, shortcut:value?.shortcut===true, controls,
    color:['red','green','blue','purple','cyan'].includes(value?.color)?value.color:undefined,
    target:labelTarget(value?.target),
    front:Number.isFinite(front?.yaw)&&Number.isFinite(front?.pitch)?{
      yaw:front.yaw%360,pitch:Math.min(89.5,Math.max(-89.5,front.pitch)),
      roll:Number.isFinite(front.roll)?front.roll%360:undefined,
    }:undefined,
  };
}
export function publicMusic(value) {
  if(typeof value!=='string'||value.length>4096)return undefined;
  try {
    const url=new URL(value);
    if(url.protocol==='https:'&&!url.username&&!url.password)return url.href;
  }catch{}
}
export function publicShare(source) {
  const author = source.tropic || {};
  const buttons=author.buttons||defaultButtons;
  const music=source.me?publicMusic(source.mp):undefined;
  const data = {
    mode:buttons.includes(author.mode)?author.mode:'hero',
    buttons,
    brightness:author.brightness, saturation:author.saturation,
    music, volume:music?source.mv:undefined, gesture:music?!!source.musicGesture:undefined,
    clouds:author.clouds, glow:author.glow, lat:author.lat, lon:author.lon, height:author.height,
    p:source.p, m:source.m, o:source.o, d:source.d, u:source.u,
    play:!!source.b, speed:source.w, axes:!!source.x, fx:source.fm!==0,
    label:cleanLabel({
      brand:author.labelBrand,
      shortcut:!!source.ef&&source.fxButtons?.includes(8),
      controls:source.g20?.controls,
      color:source.g20?.controls?.gpu20kColorMode,
      target:source.g20?.controls?.gpuTargetName,
      front:author.labelFront,
    }),
    starFlight:source.sk==='flight'?{on:true,count:source.fc,speed:source.fs}:undefined,
    warp:source.h70?{on:true,count:source.hc70,speed:source.hs70,density:source.hd70}:undefined,
    tour:source.tour?.map(point=>point.map(n=>Math.round(n*1000)/1000)),
    seconds:source.ts, stops:!!source.tp,
  };
  const json=JSON.stringify(data).replace(/[\u007f-\uffff]/g,char=>'\\u'+char.charCodeAt(0).toString(16).padStart(4,'0'));
  const token=btoa(json).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
  const url = new URL('https://3xyzmedia.github.io/3xyzmedia-viewer/tropic/');
  url.searchParams.set('rev','7');
  url.searchParams.set('t',token);
  return url.href;
}
