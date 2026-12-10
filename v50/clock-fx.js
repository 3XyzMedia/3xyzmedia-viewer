import {meshFX as particles} from '../v40/mesh-fx47.js';
import {installClock} from './clock49.js';
export function meshFX(root, parent, render, label){
 const clock=installClock(root,render);
 const fx=particles(root,parent,render,label);
 if(clock){window.clock49=clock;clock.connect(fx);window.dispatchEvent(new Event('clock49-ready'))}
 return fx;
}
