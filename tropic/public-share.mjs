export const modeLabels = {
  hero:'Земля', solstice:'Солнцестояние', terminator:'Терминатор',
  almucantar:'Альмукантарат', birthday:'22 декабря',
};
export const defaultButtons = Object.keys(modeLabels);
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
    play:!!source.b, speed:source.w, fx:source.fm!==0,
    starFlight:source.sk==='flight'?{on:true,count:source.fc,speed:source.fs}:undefined,
    warp:source.h70?{on:true,count:source.hc70,speed:source.hs70,density:source.hd70}:undefined,
    tour:source.tour?.map(point=>point.map(n=>Math.round(n*1000)/1000)),
    seconds:source.ts, stops:!!source.tp,
  };
  const token=btoa(JSON.stringify(data)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
  const url = new URL('https://3xyzmedia.github.io/3xyzmedia-viewer/tropic/');
  url.searchParams.set('rev','4');
  url.searchParams.set('t',token);
  return url.href;
}
