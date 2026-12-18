import {meshFX as particles} from '../v50/mesh-fx52.js';
import {installClock} from '../v61/clock49.js';
import {installRoom} from '../v63/room.js';
export function meshFX(root,parent,render,label,safeAssets){
 const syncRender=render;const anchor=root.getObjectByName('MidnightClock');
 if(anchor){const draw=render;let queued=false;render=()=>{if(!queued){queued=true;requestAnimationFrame(()=>{queued=false;draw()})}}}
 if(anchor)anchor.position.y+=.16;
 const clock=installClock(anchor||root,render);
 if(safeAssets)safeAssets(root,anchor,'poster');
 const fx=particles(root,parent,syncRender,label);
 if(safeAssets)safeAssets(root,anchor,'clock');
 if(clock){
   if(anchor){
     const room=installRoom(root,clock,particles,render,label);
     const toggle=clock.toggle,apply=clock.apply,state=clock.state,launch=fx.start;
     clock.toggleHands55=()=>toggle(11);clock.toggle=id=>id===21?room.tree():id===11?room.time():id===19?room.midnight():id===20?room.art():toggle(id);
     clock.apply=s=>{apply(s);room.restore(s)};
     clock.state=()=>({...state(),...room.roomState()});
     fx.start=(mode,...args)=>mode==='fire'?room.turnFire(!room.fire):launch(mode,...args);
     window.midnightRoom=room;
   }
   window.clock49=clock;clock.connect(fx);window.dispatchEvent(new Event('clock49-ready'));
 }
 return fx;
}