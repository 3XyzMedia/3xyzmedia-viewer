export const modeLabels = {
  hero:'Земля', solstice:'Солнцестояние', terminator:'Терминатор',
  almucantar:'Альмукантарат', birthday:'22 декабря',
};
export const defaultButtons = Object.keys(modeLabels);
export function publicShare(source) {
  const author = source.tropic || {};
  const data = {
    mode:author.mode || 'hero',
    buttons:author.buttons || defaultButtons,
    clouds:author.clouds, glow:author.glow, lat:author.lat, lon:author.lon, height:author.height,
    p:source.p, m:source.m, o:source.o, d:source.d, u:source.u,
    play:!!source.b, speed:source.w, fx:source.fm!==0,
    tour:source.tour?.map(point=>point.map(n=>Math.round(n*1000)/1000)),
    seconds:source.ts, stops:!!source.tp,
  };
  const token=btoa(JSON.stringify(data)).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
  const url = new URL('https://3xyzmedia.github.io/3xyzmedia-viewer/tropic/');
  url.searchParams.set('t',token);
  return url.href;
}
