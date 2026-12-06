import assert from 'node:assert/strict';import {notes,hz,name,geometry,cross,distance} from './core.mjs';
assert.deepEqual(notes(60,7,'pentatonic'),[60,62,64,67,69,72,74]);
assert.deepEqual(notes(60,8,'major'),[60,62,64,65,67,69,71,72]);
assert.deepEqual(notes(60,7,'minor'),[60,62,63,65,67,68,70]);
assert.equal(hz(69),440);assert.equal(name(60),'Đô 4');assert.equal(distance({x:0,y:0},{x:3,y:4}),5);
const s={x1:10,y1:20,x2:90,y2:20};assert.equal(cross({x:40,y:10},{x:40,y:30},s),true);assert.equal(cross({x:40,y:30},{x:40,y:10},s),true);assert.equal(cross({x:5,y:10},{x:5,y:30},s),false);assert.equal(cross({x:40,y:10},{x:50,y:12},s),false);assert.equal(cross(null,{x:40,y:20},s),false);assert.equal(geometry(9,1000,600).length,9);assert.equal(cross({x:40,y:10},{x:40,y:50},{x1:10,y1:20,x2:90,y2:40}),true);
console.log('13 assertions PASS');