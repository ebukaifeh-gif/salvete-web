import test from 'node:test';
import assert from 'node:assert/strict';
import {seedState,services,validateRequest,addRequest,updateRequest} from '../app/model.ts';
const valid={
 'Airport pickup':{'Flight number':'DEMO 204','Airport':'Murtala Muhammed — International','Arrival date':'2026-10-17','Arrival time':'14:30',Passengers:'2'},
 'Fridge stocking':{'Shopping list':'Milk and bread',Budget:'₦10,000–₦20,000','Delivery date':'2026-10-17','Delivery time':'15:00'},
 'Additional housekeeping':{'Preferred date':'2026-10-18','Preferred time':'12:00'},
 'Late checkout':{'Requested time':'14:00'},
 'Extend your stay':{'New checkout date':'2026-10-22'},
 'Laundry service':{'Collection date':'2026-10-18','Collection time':'10:00',Items:'5'},
 'Report an issue':{Category:'Wi-Fi',Description:'Sample issue',Urgency:'Routine','Staff entry':'Please contact me before entering','Contact method':'In-app response'},
 'Message the host':{Message:'Sample dinner recommendation request'},
 'Stay feedback':{Rating:'5 — Excellent',Feedback:'A lovely sample stay'},
};
for(const [name,data] of Object.entries(valid)){
 test(name+' validates complete details',()=>assert.equal(validateRequest(name,data),''));
 test(name+' rejects empty details',()=>assert.notEqual(validateRequest(name,{}),''));
}
test('boundary checkout and extension validation',()=>{
 for(const t of ['','10:59','11:00','18:01','25:99'])assert.notEqual(validateRequest('Late checkout',{'Requested time':t}), '');
 for(const t of ['11:01','18:00'])assert.equal(validateRequest('Late checkout',{'Requested time':t}), '');
 for(const d of ['2026-10-19','2026-10-20','2026-11-04','invalid','2026-10-32'])assert.notEqual(validateRequest('Extend your stay',{'New checkout date':d}),'');
});
test('invalid arrival dates, times, passenger counts and long notes are rejected',()=>{
 const b=valid['Airport pickup'];
 for(const d of ['2026-10-15','2026-10-21','2026-02-30','nonsense'])assert.notEqual(validateRequest('Airport pickup',{...b,'Arrival date':d}),'');
 for(const t of ['25:00','ab:cd','3:7'])assert.notEqual(validateRequest('Airport pickup',{...b,'Arrival time':t}),'');
 for(const n of ['0','7','2.5','x'])assert.notEqual(validateRequest('Airport pickup',{...b,Passengers:n}),'');
 assert.notEqual(validateRequest('Airport pickup',{...b,Notes:'a'.repeat(1501)}),'');
});
test('stay-bound service dates validated',()=>{
 for(const [name,key] of [['Fridge stocking','Delivery date'],['Additional housekeeping','Preferred date'],['Laundry service','Collection date']])
  for(const d of ['2026-10-16','2026-10-21','bad'])assert.notEqual(validateRequest(name,{...valid[name],[key]:d}),'');
});
const makeRequest=(i=0)=>({id:'TEST-'+i,guest:'Ada Okafor',property:'The Amber Suite',service:'Airport pickup',price:'From ₦25,000',status:'Awaiting review',details:valid['Airport pickup'],response:'',created:'2026-10-16T10:00:00+01:00',token:'test-token-'+i});
test('guest submission, approval, decline and reset journey',()=>{
 let s=addRequest(seedState(),makeRequest());assert.equal(s.requests[0].status,'Awaiting review');
 s=updateRequest(s,'TEST-0','Approved','Your sample pickup is approved.');assert.equal(s.requests[0].response,'Your sample pickup is approved.');
 assert.throws(()=>updateRequest(s,'TEST-0','Declined',''),/reason/);
 s=updateRequest(s,'TEST-0','Declined','No availability.');assert.equal(s.requests[0].status,'Declined');
 assert.equal(seedState().requests.length,2);
});
test('rapid repeated submission is idempotent, including after serialisation',()=>{
 let s=seedState();for(let i=0;i<100;i++)s=addRequest(s,makeRequest());assert.equal(s.requests.length,3);
 s=JSON.parse(JSON.stringify(s));s=addRequest(s,makeRequest());assert.equal(s.requests.length,3);
});
test('scheduling requires a valid date and missing requests do not mutate state',()=>{
 const s=addRequest(seedState(),makeRequest());
 assert.throws(()=>updateRequest(s,'TEST-0','Scheduled',''),/date/);
 assert.throws(()=>updateRequest(s,'TEST-0','Scheduled','','not-a-date'),/date/);
 assert.throws(()=>updateRequest(s,'missing','Approved',''),/not found/);
 const n=updateRequest(s,'TEST-0','Scheduled','Confirmed','2026-10-17T14:30');assert.equal(n.requests[0].schedule,'2026-10-17T14:30');assert.equal(s.requests[0].status,'Awaiting review');
 const cleared=updateRequest(n,'TEST-0','Declined','No longer available.');assert.equal('schedule' in cleared.requests[0],false);
});
test('250 request data-volume stress: insert, search, filter, update and restore',()=>{
 let s=seedState();const start=performance.now();for(let i=0;i<250;i++)s=addRequest(s,makeRequest(i));
 assert.equal(s.requests.length,252);assert.equal(s.requests.filter(r=>r.guest==='Ada Okafor').length,250);
 assert.equal(s.requests.filter(r=>r.id==='TEST-125').length,1);
 for(let i=0;i<250;i++)s=updateRequest(s,'TEST-'+i,'Approved','Sample approval');
 assert.equal(s.requests.filter(r=>r.status==='Approved').length,250);
 assert.equal(new Set(s.requests.map(r=>r.id)).size,s.requests.length);
 assert.deepEqual(JSON.parse(JSON.stringify(s)),s);assert.ok(performance.now()-start<2000,'Model stress test exceeded two seconds');
});
test('sample data has two apartments and no payment status',()=>{
 const s=seedState();assert.equal(s.properties.length,2);assert.equal(services.length,6);
 for(const r of s.requests)assert.equal('paid' in r,false);
});
