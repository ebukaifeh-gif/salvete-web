export type AnalyticsRange="7d"|"30d"|"90d";
export const reportingEnd="15 October 2026";
// A separate, fictional historical ledger. Never presented as live product traction.
const definitions=[{label:"Airport pickup",amount:25000,cost:18000},{label:"Late checkout",amount:20000,cost:4000},{label:"Additional housekeeping",amount:15000,cost:11000}];
export const sampleLedger=Array.from({length:18},(_,i)=>{
 const service=definitions[i%3];const daysAgo=i<3?i+1:i<6?12+i:35+i*2;
 const date=new Date(Date.UTC(2026,9,16-daysAgo)).toISOString().slice(0,10);
 return {id:`H-${100+i}`,date,property:i%2?"The Onyx Suite":"The Amber Suite",service:service.label,gross:service.amount,fulfilmentCost:service.cost,paymentFee:Math.round(service.amount*.015)};
});
export type AnalyticsSnapshot={activation:number;revenue:number;responseMinutes:number;satisfaction:number;activeGuests:number;delivered:number;fulfilmentCost:number;paymentFees:number;contribution:number;ledger:typeof sampleLedger;trend:number[];funnel:{label:string;value:number}[];services:{label:string;value:number;share:number}[]};
function snapshot(days:number):AnalyticsSnapshot{
 const cutoff=new Date(Date.UTC(2026,9,16-days)).toISOString().slice(0,10);const ledger=sampleLedger.filter(r=>r.date>=cutoff);
 const revenue=ledger.reduce((s,r)=>s+r.gross,0);const fulfilmentCost=ledger.reduce((s,r)=>s+r.fulfilmentCost,0);const paymentFees=ledger.reduce((s,r)=>s+r.paymentFee,0);
 const delivered=days===7?5:days===30?18:54;const opened=days===7?4:days===30?14:42;
 const services=definitions.map(d=>({label:d.label,value:ledger.filter(r=>r.service===d.label).reduce((s,r)=>s+r.gross,0),share:0}));
 services.forEach((r,i)=>{r.share=i===services.length-1?100-services.slice(0,i).reduce((s,r)=>s+r.share,0):Math.round(r.value/revenue*100)});
 const trend=Array.from({length:days},(_,i)=>{const date=new Date(Date.UTC(2026,9,16-days+i)).toISOString().slice(0,10);return ledger.filter(r=>r.date===date).reduce((s,r)=>s+r.gross,0)});
 return {activation:Math.round(opened/delivered*100),revenue,responseMinutes:11,satisfaction:4.7,activeGuests:opened,delivered,fulfilmentCost,paymentFees,contribution:revenue-fulfilmentCost-paymentFees,ledger,trend,funnel:[{label:"Service requests",value:ledger.length+2},{label:"Approved requests",value:ledger.length+1},{label:"Paid requests",value:ledger.length},{label:"Fulfilled requests",value:ledger.length}],services};
}
export const analyticsSnapshots:Record<AnalyticsRange,AnalyticsSnapshot>={"7d":snapshot(7),"30d":snapshot(30),"90d":snapshot(90)};
export function buildTrendPath(values:number[],width=620,height=220){if(values.length<2||values.some(v=>!Number.isFinite(v)))return "";const min=0;const max=Math.max(1,...values);return values.map((v,i)=>`${i?"L":"M"}${(i/(values.length-1)*width).toFixed(1)},${(height-(v-min)/max*(height-28)-14).toFixed(1)}`).join(" ")}
export function getConversion(s:AnalyticsSnapshot){return s.funnel[0]?.value?Math.round((s.funnel.at(-1)!.value/s.funnel[0].value)*100):0}
