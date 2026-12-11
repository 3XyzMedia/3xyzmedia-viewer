import {meshFX as particles} from '../v50/mesh-fx52.js';
import {installClock} from './clock49.js';
import {installRoom} from './room.js';
export function meshFX(root,parent,render,label){
 const syncRender=render;const anchor=root.getObjectByName('MidnightClock');
 if(anchor){const draw=render;let queued=false;render=()=>{if(!queued){queued=true;requestAnimationFrame(()=>{queued=false;draw()})}}}
 const clock=installClock(anchor||root,render),fx=particles(root,parent,syncRender,label);
 if(clock){
   if(anchor){
     const room=installRoom(root,clock,particles,render,label);
     const toggle=clock.toggle,apply=clock.apply,state=clock.state,launch=fx.start;
     clock.toggle=id=>id===19?room.midnight():id===20?room.art():toggle(id);
     clock.apply=s=>{apply(s);if(typeof s?.roomFire==='boolean')room.turnFire(s.roomFire)};
     clock.state=()=>({...state(),...room.roomState()});
     fx.start=(mode,...args)=>mode==='fire'?room.turnFire(!room.fire):launch(mode,...args);
     window.midnightRoom=room;
   }
   window.clock49=clock;clock.connect(fx);window.dispatchEvent(new Event('clock49-ready'));
 }
 return fx;
}