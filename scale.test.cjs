const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const html=fs.readFileSync(__dirname+'/index.html','utf8');
const scripts=[...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
const {plan}=vm.runInNewContext(scripts[0]+';({plan})');
const model=[80,60,100],bed=[220,220,250];
test('2.5 inches to millimetres',()=>{
  const p=plan(model,bed,3,2,2.5*25.4,false);
  assert.equal(p.ratio,0.635);
  assert.equal(p.size.map(n=>n.toFixed(1)).join(','),'50.8,38.1,63.5');
});
test('rotation respects original target axis',()=>{
  assert.ok(plan(model,[65,85,110],0,0,80,false).rotate);
  assert.equal(plan(model,[65,85,110],0,0,80,true).over.length,0);
});
test('height overflow cannot rotate away',()=>{
  const p=plan(model,[100,100,90],0,2,100,false);
  assert.equal(p.over.join(),'Z');
  assert.equal(p.rotate,false);
  assert.equal(p.max,0.9);
});
test('both bed edges count',()=>{
  const p=plan(model,[90,70,100],5,1,60,false);
  assert.equal(p.max,1);
  assert.equal(p.over.length,0);
});
test('invalid entries fail',()=>{
  for(const n of [NaN,Infinity,-1,0]) assert.throws(()=>plan(model,bed,3,2,n,false));
  for(const gap of [-1,110,NaN]) assert.throws(()=>plan(model,bed,gap,2,100,false));
});
test('fit works across 200 orientations and bed sizes',()=>{
  for(let i=1;i<=200;i++){
    const b=[130+i,280-i,80+i],axis=i%3;
    const p=plan(model,b,4,axis,100,i%2);
    const at=target=>plan(model,b,4,axis,target,i%2).over.length;
    assert.equal(at(p.max*model[axis]),0);
    assert.ok(at(p.max*model[axis]*1.001)>0);
  }
});
test('UI scripts parse',()=>scripts.forEach(code=>new vm.Script(code)));

