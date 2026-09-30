import test from 'node:test';
import assert from 'node:assert/strict';
import {analyticsSnapshots,buildTrendPath,getConversion} from '../app/analytics-data.ts';

test('every analytics range contains coherent non-negative sample data',()=>{
  for(const snapshot of Object.values(analyticsSnapshots)){
    assert.ok(snapshot.activation>=0&&snapshot.activation<=100);
    assert.ok(snapshot.satisfaction>=0&&snapshot.satisfaction<=5);
    assert.ok(snapshot.revenue>=0&&snapshot.responseMinutes>=0);
    assert.ok(snapshot.trend.length>=2);
    assert.equal(snapshot.services.reduce((total,item)=>total+item.value,0),snapshot.revenue);
    assert.equal(snapshot.services.reduce((total,item)=>total+item.share,0),100);
    for(let i=1;i<snapshot.funnel.length;i++)assert.ok(snapshot.funnel[i].value<=snapshot.funnel[i-1].value);
  }
});

test('trend path is finite and spans the full chart width',()=>{
  const path=buildTrendPath([10,20,15,30],620,220);
  assert.match(path,/^M0\.0,/);
  assert.match(path,/L620\.0,/);
  assert.doesNotMatch(path,/NaN|Infinity/);
  assert.equal(buildTrendPath([1]),'');
});

test('conversion is rounded safely',()=>{
  assert.equal(getConversion(analyticsSnapshots['30d']),25);
  assert.equal(getConversion({...analyticsSnapshots['30d'],funnel:[]}),0);
});

test('10,000-point analytics rendering stress stays deterministic',()=>{
  const values=Array.from({length:10000},(_,index)=>30+((index*17)%71));
  const path=buildTrendPath(values,1000,300);
  assert.equal((path.match(/[ML]/g)||[]).length,10000);
  assert.doesNotMatch(path,/NaN|Infinity/);
  assert.equal(path,buildTrendPath(values,1000,300));
});
