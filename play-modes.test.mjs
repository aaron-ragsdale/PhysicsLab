// Exercise the real initialization and pointer handlers with a minimal DOM and physics adapter.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const html=fs.readFileSync('index.html','utf8');
const el=()=>({
 style:{},classList:{toggle(){}},dataset:{},children:[],handlers:{},
 append(b){this.children.push(b)},setAttribute(k,v){this[k]=v},
 addEventListener(k,f){(this.handlers[k]??=[]).push(f)},
 getBoundingClientRect:()=>({left:0,top:0,width:1000,height:650}),
 setPointerCapture(){},querySelectorAll:()=>[],emit(k,e){for(const f of this.handlers[k])f(e)}
});
const nodes={};
for(const [,id] of html.split('<script')[0].matchAll(/ id="([^"]+)"/g)){
 assert.ok(!nodes[id],id);nodes[id]=el();
}
nodes.choices.children=['move','grab'].map(mode=>({...el(),dataset:{mode}}));
for(const [id,value] of Object.entries({material:'rubber',power:1,size:40,gravity:1,speed:1,handFilter:'adaptive',preset:'park'}))nodes[id].value=value;
const document={...el(),getElementById:id=>nodes[id],createElement:el};
const all=[],mc={constraint:{},collisionFilter:{}},make=(x,y,...args)=>({position:{x,y},bounds:{min:{x:x-20,y:y-20},max:{x:x+20,y:y+20}},plugin:{},mass:1,inertia:200,velocity:{x:0,y:0},angularVelocity:0,...args.at(-1)});
const Matter={
 Engine:{create:()=>({world:{},gravity:{},timing:{}})},Render:{create:()=>({}),run(){}},Runner:{create:()=>({}),run(){}},
 Mouse:{create:()=>({})},MouseConstraint:{create:()=>mc},Constraint:{create:o=>o},Events:{on(){}},
 Body:{setVelocity(b,v){b.velocity=v},setAngularVelocity(b,v){b.angularVelocity=v},setPosition(b,p){b.position=p}},
 Bodies:{rectangle:make,circle:make,polygon:make},Composite:{add(w,b){all.push(...[b].flat())},clear(){all.length=0},allBodies:()=>all.filter(b=>b.position)},
 Query:{point:(list,p)=>list.filter(b=>Math.hypot(b.position.x-p.x,b.position.y-p.y)<30)}
};
const saved=new Map();
vm.runInNewContext(html.split('<script>')[1].split('</script>')[0],{document,window:{...el(),Matter},Matter,localStorage:{getItem:k=>saved.get(k),setItem:(k,v)=>saved.set(k,v)},performance});
assert.equal(nodes.choices.children[0]['aria-pressed'],'true');
const ball=all.find(b=>b.label==='ball');
let time=0;const send=(kind,x,y)=>nodes.scene.emit(kind,{timeStamp:time+=32,type:kind,clientX:x,clientY:y,pointerId:1,button:0,preventDefault(){}});
send('pointerdown',75,140);send('pointermove',195,140);send('pointerup',200,140);
assert.equal(ball.position.x,150);assert.ok(ball.velocity.x>0);assert.ok(ball.angularVelocity>0);
nodes.choices.children[1].onclick();
assert.equal(mc.collisionFilter.mask,0xffffffff);
assert.equal(saved.get('physics.playMode'),'grab');
const box=all.find(b=>b.label==='box');
send('pointerdown',210,180);send('pointermove',330,180);send('pointerup',345,180);
assert.equal(box.velocity.x,0);assert.equal(box.angularVelocity,0);
nodes.tools.children.find(b=>b.dataset.mode==='ball').onclick();
assert.equal(mc.collisionFilter.mask,0);
send('pointerdown',100,100);assert.equal(all.at(-1).label,'ball');
nodes.choices.children[0].onclick();send('pointerdown',100,100);send('pointercancel',100,100);send('pointermove',400,450);
assert.equal(all.at(-1).velocity.x,0);
console.log('Initialization, tool selection, swipe impacts, protected approach, cancellation and persistence passed');
