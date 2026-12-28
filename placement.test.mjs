import * as precision from './vendor/placement.mjs';
import fs from 'node:fs';
import assert from 'node:assert/strict';
const s=fs.readFileSync('index.html','utf8');
const part=(a,b)=>s.slice(s.indexOf(a),s.indexOf(b,s.indexOf(a)));
const src=part('const compositeHands','function selectedIds')+part('function validLandmark','function applySelection')+part('const trackStates=',"$('targetFPS').oninput")+part('const gestures=',"$('leaveFull').onclick")+part('function closest','const gestures=')+part('const impactTimes=',"Events.on(engine,'beforeUpdate'")+part('function gestureTick',"Events.on(render,'afterRender'");
for(const mode of ['move','grab'])for(const filter of ['direct','adaptive','kalman'])new Function('precision','assert','mode','filter',`
const isPlay=m=>m==="move"||m==="grab",moveDrag=null;let time=100,active=true,paused=false,calibration=null,points=[],lastVideo=-1,lastDetect=0,raf=0,actualDelegate='CPU';
const performance={now:()=>time},requestAnimationFrame=()=>0,clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),video={currentTime:0,readyState:4},status={};
const cameraFit=()=>({w:1000,h:650}),selectedIds=()=>[33],mapCamera=p=>({x:p.x*1000,y:p.y*650}),tracker={detectForVideo:()=>({landmarks:[lm]})};
const values={handFilter:filter,targetFPS:30,limit:1200,recover:100,vis:.55,smooth:.35,power:1,dwell:.4},$=id=>({value:values[id]});
const world={},body={mass:1,velocity:{x:0,y:0},angularVelocity:0,inertia:200,position:{x:300,y:325}},mc={},Composite={allBodies:()=>[body],add(){},remove(){}},Body={setAngularVelocity:(b,v)=>b.spin=v,setVelocity(b,v){b.v=v}},Query={point:()=>[body]},Constraint={create:v=>v};
const lm=[];lm[15]={x:.9,y:.9};
function stopPose(){throw Error('detect failed')}
${src}
function tick(x,missing=false){
 time+=40;video.currentTime++;for(const i of [17,19,21])lm[i]={x:x/1000,y:.5,visibility:1};
 if(missing)delete lm[19];
 detect(time);updateVirtual();gestureTick();
}
for(let i=0;i<18;i++)tick(300);
assert.equal(gestures.size,mode==='grab'?1:0);
pushToys({id:33,x:365,y:315,px:245,py:315,vx:10,vy:0});
if(mode==='move'){
 assert.ok(body.v.x>0);assert.ok(body.spin>0);
 console.log(mode,filter,'push without pickup passed');return;
}
assert.equal(body.v,undefined);assert.ok(gestures.get(33)?.joint);
for(let i=0;i<5;i++)tick(300+(i%2?4:-4));
assert.ok(Math.abs(points[0].x-300)<4);
tick(340);tick(380);assert.ok(points[0].x>340);const beforeLoss=points[0].x;
tick(384,true);assert.ok(points[0].partial);assert.ok(Math.abs(gestures.get(33).joint.pointA.x-beforeLoss-4)<.01);assert.ok(gestures.get(33).joint);assert.ok(points[0].unstable);
tick(380);assert.equal(points[0].vx,0);
for(let i=0;i<11;i++)tick(380);
assert.equal(gestures.size,0);assert.deepEqual(body.v,{x:0,y:0});
for(let i=0;i<32;i++)tick(300);
assert.ok(gestures.get(33)?.joint);
for(let i=0;i<7;i++)tick(300,true);
assert.equal(gestures.size,0);assert.deepEqual(body.v,{x:0,y:0});
for(let i=0;i<32;i++)tick(300);
tick(340);releaseHand(33,true);if(mode==='grab')assert.ok(body.v.x>0);else{assert.equal(body.spin,0);assert.equal(body.v.x,0)}
releaseHand(33,false);
for(let i=0;i<18;i++)tick(300);
const before=gestures.get(33).start;
for(let i=0;i<4;i++)tick(300,true);
assert.equal(gestures.get(33).start,before);assert.equal(gestures.get(33).joint,undefined);
tick(300);assert.ok(gestures.get(33).start>before);
for(let i=0;i<10;i++)tick(300);
assert.ok(gestures.get(33).joint);
tick(850);assert.ok(points[0].unstable);assert.ok(gestures.get(33).joint);
tick(300);assert.equal(points[0].vx,0);
console.log(mode,filter,'Grab, carry, short loss, place, long loss, release passed');
`)(precision,assert,mode,filter);
