export type Status = "Awaiting review" | "Approved" | "Declined" | "Scheduled" | "Completed" | "Cancelled";
export type RequestItem = { id:string; guest:string; property:string; service:string; price:string; status:Status; details:Record<string,string>; response:string; created:string; schedule?:string; token:string; operations?:RequestOperations };
export type Activity = {id:string; text:string; time:string};
export type Property = {id:string; name:string; network:string; password:string; arrival:string; rules:string; contact:string; services:string[]; guide?:Record<string,string>};
export type Service = {id:string;name:string;eyebrow:string;price:string;icon:string;description:string;duration:string;image:string;kind?:string;items?:string[]; pricing?:{type:"fixed"|"from"|"quote";amount:number;currency:"NGN";unit:string;inclusions:string}};
export type DemoState = {version:1; catalogue?:Service[]; requests:RequestItem[]; properties:Property[]; activity:Activity[]; accessUntil:number};
export const statuses:Status[] = ["Awaiting review","Approved","Declined","Scheduled","Completed","Cancelled"];
export const services:Service[] = [
 {id:"airport", pricing:{type:"from",amount:25000,currency:"NGN",unit:"per vehicle",inclusions:"One airport transfer; final fare depends on terminal, vehicle and waiting time."}, name:"Airport pickup", eyebrow:"A smoother arrival", price:"From ₦25,000", icon:"plane", description:"A comfortable ride from the airport to your front door.", duration:"Arranged around your flight", image:"exterior"},
 {id:"fridge", pricing:{type:"from",amount:10000,currency:"NGN",unit:"handling fee",inclusions:"Groceries are additional. Approve an itemised total before shopping."}, items:["Milk","Eggs","Bread","Bottled water","Fruit","Juice"], name:"Fridge stocking", eyebrow:"Come home to the essentials", price:"From ₦10,000 + groceries", icon:"basket", description:"Your favourite essentials, ready before you arrive.", duration:"Request before arrival", image:"kitchen"},
 {id:"cleaning", pricing:{type:"fixed",amount:15000,currency:"NGN",unit:"per visit",inclusions:"One apartment refresh with linen; no additional demo fees."}, name:"Additional housekeeping", eyebrow:"A little fresh start", price:"₦15,000", icon:"sparkles", description:"Fresh linen and a thoughtful refresh of your apartment.", duration:"Choose a convenient time", image:"bedroom"},
 {id:"late", pricing:{type:"fixed",amount:20000,currency:"NGN",unit:"per approved extension",inclusions:"Checkout up to 6 PM, subject to the next arrival and cleaning schedule."}, name:"Late checkout", eyebrow:"Stay a little longer", price:"₦20,000", icon:"clock", description:"Make your last morning an unhurried one.", duration:"Subject to host approval", image:"living"},
 {id:"extend", pricing:{type:"quote",amount:0,currency:"NGN",unit:"per additional night",inclusions:"Availability and the complete extension price require confirmation."}, name:"Extend your stay", eyebrow:"More time, more Lagos", price:"Price confirmed by host", icon:"calendar", description:"Let us know how much longer you would like to stay.", duration:"Availability must be confirmed", image:"bedroom"},
 {id:"laundry", pricing:{type:"quote",amount:0,currency:"NGN",unit:"per collection",inclusions:"An itemised quote is agreed before cleaning; no work begins without approval."}, name:"Laundry service", eyebrow:"One less thing to do", price:"Quote before cleaning", icon:"shirt", description:"Laundry collected at your door and returned with care.", duration:"Collection by arrangement", image:"kitchen"},
];
export const stays = [
 {guest:"Ada Okafor", property:"The Amber Suite", checkin:"17 Oct 2026", checkout:"20 Oct 2026", guests:2, status:"Upcoming", access:"Not opened", ref:"AST-1048"},
 {guest:"Tomi Williams", property:"The Onyx Suite", checkin:"14 Oct 2026", checkout:"16 Oct 2026", guests:2, status:"Departing today", access:"Opened", ref:"AST-1046"},
 {guest:"Daniel Mensah", property:"The Onyx Suite", checkin:"18 Oct 2026", checkout:"22 Oct 2026", guests:1, status:"Upcoming", access:"Not opened", ref:"AST-1052"},
];
export function seedState():DemoState {return {version:1,accessUntil:0,properties:[
 {id:"amber",name:"The Amber Suite",network:"AsterHouse_Guest",password:"WelcomeToAster",arrival:"Check in from 2:00 PM. Meet our host at the reception desk for a welcome and key handover. One parking space is available; let the host know before arrival. This is a fictional property in Victoria Island, Lagos; no real address or entry codes are provided.",rules:"No smoking indoors. No unapproved parties. Maximum occupancy: 4 guests. Visitors must be registered with the host and leave by 10:00 PM. Keep noise low after 10:00 PM. Treat furnishings with care and report damage promptly.",contact:"Aster House host desk — demo contact only",services:services.map(s=>s.id)},
 {id:"onyx",name:"The Onyx Suite",network:"AsterHouse_Onyx",password:"OnyxWelcome",arrival:"Check in from 2:00 PM at the reception desk. Your host will show you to the suite. Sample instructions only.",rules:"No smoking. No parties without approval. Maximum occupancy: 2 guests. Quiet hours begin at 10:00 PM.",contact:"Aster House host desk — demo contact only",services:services.map(s=>s.id)},
 ], requests:[
 {id:"AH-104",guest:"Tomi Williams",property:"The Onyx Suite",service:"Late checkout",price:"₦20,000",status:"Awaiting review",details:{"Requested time":"14:00","Date":"2026-10-16","Note":"My flight leaves later in the afternoon."},response:"",created:"2026-10-16T08:30:00+01:00",token:"seed104"},
 {id:"AH-103",guest:"Daniel Mensah",property:"The Onyx Suite",service:"Airport pickup",price:"From ₦25,000",status:"Scheduled",details:{"Flight number":"DEMO 212","Arrival date":"2026-10-18","Arrival time":"15:30","Passengers":"1"},response:"Your sample transfer is scheduled. Your host will confirm the pickup details.",schedule:"2026-10-18T15:30",created:"2026-10-16T08:15:00+01:00",token:"seed103"},
 ],activity:[{id:"a1",text:"Tomi requested late checkout",time:"2026-10-16T08:30:00+01:00"},{id:"a2",text:"Daniel’s airport pickup was scheduled",time:"2026-10-16T08:15:00+01:00"}]};}
export function validateRequest(service:string,d:Record<string,string>):string {
 if(Object.values(d).some(v=>v.length>1500))return "Please keep each answer under 1,500 characters.";
 const missingFields=(keys:string[])=>keys.some(k=>!d[k]?.trim());
 const validDate=(s:string)=>/^\d{4}-\d{2}-\d{2}$/.test(s)&&!Number.isNaN(Date.parse(s+"T12:00:00Z"))&&new Date(s+"T12:00:00Z").toISOString().slice(0,10)===s;
 for(const [key,value] of Object.entries(d)){if(key.toLowerCase().includes("time")&&value&&!/^([01]\d|2[0-3]):[0-5]\d$/.test(value))return "Enter a valid time.";}
 if(service==="Airport pickup"){
  if(missingFields(["Flight number","Arrival date","Arrival time","Airport","Passengers"]))return "Add your flight, airport, arrival date, time and passenger count.";
  if(!validDate(d["Arrival date"])||d["Arrival date"]<"2026-10-16"||d["Arrival date"]>"2026-10-20")return "Choose an arrival date between 16 and 20 October 2026 for this sample stay.";
  if(!/^[1-6]$/.test(d.Passengers))return "Choose between 1 and 6 passengers.";
 }
 if(service==="Fridge stocking" && missingFields(["Shopping list","Budget","Delivery date","Delivery time"]))return "Add a shopping list, grocery budget and delivery date and time.";
 if(service==="Additional housekeeping" && missingFields(["Preferred date","Preferred time"]))return "Choose a cleaning date and time.";
 if(service==="Laundry service" && missingFields(["Collection date","Collection time","Items"]))return "Choose a collection date and time and an estimated item count.";
 if(service==="Laundry service"&&(!/^\d+$/.test(d.Items)||+d.Items<1||+d.Items>50))return "Enter an item count between 1 and 50.";
 for(const k of ["Delivery date","Preferred date","Collection date"]){if(d[k]&&(!validDate(d[k])||d[k]<"2026-10-17"||d[k]>"2026-10-20"))return "Choose a date within the sample stay: 17–20 October 2026.";}
 if(service==="Late checkout" && (!d["Requested time"]||d["Requested time"]<="11:00"||d["Requested time"]>"18:00"))return "Choose a checkout time after 11:00 AM and no later than 6:00 PM.";
 if(service==="Extend your stay" && (!validDate(d["New checkout date"])||d["New checkout date"]<="2026-10-20"||d["New checkout date"]>"2026-11-03"))return "Choose a new checkout date from 21 October to 3 November 2026.";
 if(service==="Report an issue" && missingFields(["Category","Description","Urgency","Staff entry","Contact method"]))return "Complete the issue details, urgency, staff-entry preference and contact method.";
 if(service==="Message the host" && missingFields(["Message"]))return "Write a message for your host.";
 if(service==="Stay feedback"&&d.Rating&&!/^[1-5] — /.test(d.Rating))return "Choose a rating from 1 to 5.";
 if(service==="Stay feedback" && missingFields(["Rating","Feedback"]))return "Choose a rating and add your feedback.";
 return "";
}
export function addRequest(state:DemoState,item:RequestItem):DemoState {
 if(state.requests.some(r=>r.token===item.token))return state;
 return {...state,requests:[item,...state.requests].slice(0,1000),activity:[{id:item.id,text:`${item.guest} submitted ${item.service.toLowerCase()}`,time:item.created},...state.activity].slice(0,300)};
}
export function updateRequest(state:DemoState,id:string,status:Status,response:string,schedule?:string):DemoState {
 const r=state.requests.find(r=>r.id===id); if(!r)throw Error("Request not found");
 if(!statuses.includes(status))throw Error("Choose a valid status");
 if(["Completed","Declined","Cancelled"].includes(r.status)&&status!==r.status)throw Error("This request is closed. Create a new request instead.");
 if(["Declined","Cancelled"].includes(status)&&r.operations?.payment==="Paid")throw Error("Refund the sample payment before closing this request.");
 if(status==="Completed"&&r.operations?.quote!=null&&r.operations.payment!=="Paid")throw Error("The confirmed quote must be paid before marking this service complete.");
 if(status==="Completed"&&r.status!=="Approved"&&r.status!=="Scheduled"&&r.status!=="Completed")throw Error("Approve or schedule the request before completing it.");
 if(status==="Declined"&&!response.trim())throw Error("Add a reason so the guest understands the decision.");
 if(status==="Scheduled"&&(!schedule||!/^2026-\d{2}-\d{2}T\d{2}:\d{2}$/.test(schedule)||Number.isNaN(Date.parse(schedule))||schedule<"2026-10-16T09:00"))throw Error("Choose a scheduled date and time.");
 if(response.length>1500)throw Error("Keep the response under 1,500 characters.");
 const time=new Date(Date.parse("2026-10-16T09:00:00+01:00")+(state.activity.length+state.requests.length)*60_000).toISOString();
 return {...state,requests:state.requests.map(item=>{if(item.id!==id)return item;const {schedule:_oldSchedule,...base}=item;void _oldSchedule;return {...base,status,response:response.trim(),...(status==="Scheduled"?{schedule}:{})}}),activity:[{id:`${id}-${Date.now()}-${Math.random().toString(36).slice(2)}`,text:`${r.service} for ${r.guest}: ${status.toLowerCase()}`,time},...state.activity].slice(0,300)};
}

export function updateCatalogue(state:DemoState,next:Service[]):DemoState {
 if(next.length>100)throw Error("The demo supports up to 100 services.");
 for(const item of next){if(![item.id,item.name,item.price,item.description,item.eyebrow,item.duration,item.image,item.icon].every(v=>typeof v==="string"))throw Error("Invalid service details.");if(item.pricing&&(!["fixed","from","quote"].includes(item.pricing.type)||item.pricing.currency!=="NGN"||!Number.isSafeInteger(item.pricing.amount)||item.pricing.amount<0||item.pricing.amount>10000000||typeof item.pricing.unit!=="string"||typeof item.pricing.inclusions!=="string"))throw Error("Invalid pricing details.");if(item.items&&(!Array.isArray(item.items)||item.items.some(v=>typeof v!=="string")))throw Error("Invalid grocery items.");}
 const previous=state.catalogue??services;
 const names=next.map(item=>item.name.trim().toLowerCase());
 if(next.some(item=>!item.name.trim()||!item.price.trim()||!item.description.trim()))throw Error("Complete all required service details.");
 if(new Set(names).size!==names.length||new Set(next.map(item=>item.id)).size!==next.length)throw Error("Services must have unique names and identifiers.");
 const additions=next.filter(item=>!previous.some(old=>old.id===item.id)).map(item=>item.id);
 return {...state,catalogue:next,properties:state.properties.map(property=>({...property,services:[...property.services.filter(id=>next.some(item=>item.id===id)),...additions]}))};
}

export type RequestOperations = {assignee:string;priority:"Routine"|"Soon"|"Urgent";due:string;note:string;quote:number|null;accepted:boolean;payment:"Not requested"|"Awaiting payment"|"Paid"|"Failed"|"Refunded"};
export const defaultOperations:RequestOperations={assignee:"Unassigned",priority:"Routine",due:"",note:"",quote:null,accepted:false,payment:"Not requested"};
export type RequestAction={type:"assign";assignee:string;priority:RequestOperations["priority"];due:string;note:string;quote:number|null}|{type:"accept"}|{type:"pay";success:boolean}|{type:"refund"}|{type:"cancel"}|{type:"amend";details:Record<string,string>};
export function isSupport(r:RequestItem){return ["Report an issue","Message the host","Stay feedback"].includes(r.service)}
export function applyRequestAction(state:DemoState,id:string,action:RequestAction):DemoState {
 const r=state.requests.find(item=>item.id===id);if(!r)throw Error("Request not found.");
 const next={...r};const op={...defaultOperations,...r.operations};let description="";
 const closed=["Completed","Declined","Cancelled"].includes(r.status);
 if(action.type==="assign"){
  if(!["Unassigned","Host desk","Housekeeping","Maintenance","Transport"].includes(action.assignee)||!["Routine","Soon","Urgent"].includes(action.priority))throw Error("Choose a valid team and priority.");
  if(action.note.length>1500)throw Error("Keep internal notes under 1,500 characters.");
  if(action.due&&(!/^2026-\d{2}-\d{2}T\d{2}:\d{2}$/.test(action.due)||!Number.isFinite(Date.parse(action.due))||action.due<"2026-10-16T09:00"))throw Error("Choose a valid due time after the sample clock: 16 October, 9 AM Lagos.");
  if(action.quote!==null&&(!Number.isSafeInteger(action.quote)||action.quote<=0||action.quote>10000000))throw Error("Enter a whole-naira total between ₦1 and ₦10,000,000.");
  if(op.quote!==action.quote&&["Paid","Refunded"].includes(op.payment))throw Error("A paid quote cannot be changed. Refund and create a new request.");
  if(isSupport(r)&&action.quote!==null)throw Error("Support requests have no charge.");
  const changed=op.quote!==action.quote;
  Object.assign(op,{assignee:action.assignee,priority:action.priority,due:action.due,note:action.note.trim(),quote:action.quote,...(changed?{accepted:false,payment:action.quote===null?"Not requested":"Awaiting payment"}:{})});description="Manager updated assignment, priority, due time or quote";
 }else if(action.type==="accept"){
  if(closed||!["Approved","Scheduled"].includes(r.status)||op.quote===null)throw Error("The host must approve the request and confirm the total first.");
  op.accepted=true;description="Guest accepted the confirmed sample total";
 }else if(action.type==="pay"){
  if(closed||!op.accepted||op.quote===null||!["Awaiting payment","Failed"].includes(op.payment))throw Error("Accept an approved quote before simulating payment.");
  op.payment=action.success?"Paid":"Failed";description=action.success?"Sample payment succeeded — no money moved":"Sample payment failed — retry available";
 }else if(action.type==="refund"){
  if(op.payment!=="Paid")throw Error("Only a paid sample transaction can be refunded.");op.payment="Refunded";description="Sample payment refunded — no money moved";
 }else if(action.type==="cancel"){
  if(closed||op.payment==="Paid")throw Error("Contact the host about a closed or paid request. A paid request needs a refund first.");next.status="Cancelled";next.schedule=undefined;description="Guest cancelled the sample request";
 }else if(action.type==="amend"){
  if(r.status!=="Awaiting review")throw Error("Only requests awaiting review can be amended. Contact the host for other changes.");
  const kind=(state.catalogue??services).find(s=>s.name===r.service)?.kind??r.service;
  const error=validateRequest(kind,action.details);if(error)throw Error(error);
  if(!Object.values(action.details).some(v=>v.trim()))throw Error("Add request details.");
  next.details=action.details;op.accepted=false;description="Guest amended request details";
 }
 next.operations=op;
 const time=new Date(Date.parse("2026-10-16T09:00:00+01:00")+(state.activity.length+state.requests.length)*60000).toISOString();
 return {...state,requests:state.requests.map(item=>item.id===id?next:item),activity:[{id:`${id}-${state.activity.length}-${action.type}`,text:`${id}: ${description}`,time},...state.activity].slice(0,300)};
}
export function servicePrice(service:Service){const p=service.pricing;if(!p)return service.price;return p.type==="quote"?"Quote required":`${p.type==="from"?"From ":""}₦${p.amount.toLocaleString("en-NG")} ${p.unit}`}
export function restoreDemo(raw:string|null):DemoState {
 if(!raw)return seedState();
 try {const s=JSON.parse(raw) as DemoState;
 if(s.version!==1||!Number.isFinite(s.accessUntil)||!Array.isArray(s.requests)||s.requests.length>1000||!Array.isArray(s.properties)||s.properties.length!==2||!Array.isArray(s.activity)||s.activity.length>300)throw Error();
 for(const p of s.properties)if(!["amber","onyx"].includes(p.id)||![p.name,p.network,p.password,p.arrival,p.rules,p.contact].every(v=>typeof v==="string")||!Array.isArray(p.services)||p.services.some(v=>typeof v!=="string")||(p.guide&&Object.values(p.guide).some(v=>typeof v!=="string")))throw Error();
 if(new Set(s.properties.map(p=>p.id)).size!==2)throw Error();
 for(const r of s.requests)if(![r.id,r.guest,r.property,r.service,r.price,r.response,r.created,r.token].every(v=>typeof v==="string")||!statuses.includes(r.status)||!Number.isFinite(Date.parse(r.created))||!r.details||typeof r.details!=="object"||Object.values(r.details).some(v=>typeof v!=="string"))throw Error();
 for(const a of s.activity)if(![a.id,a.text,a.time].every(v=>typeof v==="string")||!Number.isFinite(Date.parse(a.time)))throw Error();
 for(const r of s.requests){const o=r.operations;if(o&&(!["Unassigned","Host desk","Housekeeping","Maintenance","Transport"].includes(o.assignee)||!["Routine","Soon","Urgent"].includes(o.priority)||!["Not requested","Awaiting payment","Paid","Failed","Refunded"].includes(o.payment)||typeof o.note!=="string"||typeof o.due!=="string"||typeof o.accepted!=="boolean"||(o.quote!==null&&(!Number.isSafeInteger(o.quote)||o.quote<=0))))throw Error();}
 if(s.catalogue){if(!Array.isArray(s.catalogue)||s.catalogue.length>100)throw Error();updateCatalogue(s,s.catalogue)}
 return s;
 }catch{return seedState()}
}
