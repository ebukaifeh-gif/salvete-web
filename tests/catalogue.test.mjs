import test from 'node:test';
import assert from 'node:assert/strict';
import {seedState,services,updateCatalogue} from '../app/model.ts';
test('adding a service makes it available to both properties and preserves history',()=>{
 const state=seedState();const item={...services[0],id:'new',name:'Breakfast',kind:'Custom service'};
 const next=updateCatalogue(state,[...services,item]);
 assert.ok(next.properties.every(p=>p.services.includes('new')));assert.deepEqual(next.requests,state.requests);assert.equal(state.catalogue,undefined);
});
test('editing a service preserves property availability and fridge choices',()=>{
 let state=seedState();state.properties[1].services=state.properties[1].services.filter(id=>id!=='fridge');
 const next=updateCatalogue(state,services.map(s=>s.id==='fridge'?{...s,name:'Stock my fridge',kind:s.name,items:['Milk','Bread']}:s));
 assert.ok(!next.properties[1].services.includes('fridge'));assert.deepEqual(next.catalogue.find(s=>s.id==='fridge').items,['Milk','Bread']);
 assert.equal(next.catalogue.find(s=>s.id==='fridge').kind,'Fridge stocking');
});
test('removal clears availability but retains existing requests, including empty catalogue',()=>{
 const state=seedState();const next=updateCatalogue(state,[]);assert.deepEqual(next.catalogue,[]);assert.ok(next.properties.every(p=>p.services.length===0));assert.deepEqual(next.requests,state.requests);
});
test('duplicate and incomplete services are rejected',()=>{
 assert.throws(()=>updateCatalogue(seedState(),[services[0],{...services[0],id:'duplicate'}]));
 assert.throws(()=>updateCatalogue(seedState(),[{...services[0],name:' '}]))
});
