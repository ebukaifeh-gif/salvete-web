export type Status = "Awaiting review" | "Approved" | "Declined" | "Scheduled" | "Completed";
export type RequestItem = { id:string; guest:string; property:string; service:string; price:string; status:Status; details:Record<string,string>; response:string; created:string; schedule?:string; token:string };
export type Activity = {id:string; text:string; time:string};
export type Property = {id:string; name:string; network:string; password:string; arrival:string; rules:string; contact:string; services:string[]};
export type Service = {id:string;name:string;eyebrow:string;price:string;icon:string;description:string;duration:string;image:string;kind?:string;items?:string[]};
export type DemoState = {version:1; catalogue?:Service[]; requests:RequestItem[]; properties:Property[]; activity:Activity[]; accessUntil:number};
export const statuses:Status[] = ["Awaiting review","Approved","Declined","Scheduled","Completed"];
export const services:Service[] = [
 {id:"airport", name:"Airport pickup", eyebrow:"A smoother arrival", price:"From ₦25,000", icon:"plane", description:"A comfortable ride from the airport to your front door.", duration:"Arranged around your flight", image:"exterior"},
 {id:"fridge", items:["Milk","Eggs","Bread","Bottled water","Fruit","Juice"], name:"Fridge stocking", eyebrow:"Come home to the essentials", price:"From ₦10,000 + groceries", icon:"basket", description:"Your favourite essentials, ready before you arrive.", duration:"Request before arrival", image:"kitchen"},
 {id:"cleaning", name:"Additional housekeeping", eyebrow:"A little fresh start", price:"₦15,000", icon:"sparkles", description:"Fresh linen and a thoughtful refresh of your apartment.", duration:"Choose a convenient time", image:"bedroom"},
 {id:"late", name:"Late checkout", eyebrow:"Stay a little longer", price:"₦20,000", icon:"clock", description:"Make your last morning an unhurried one.", duration:"Subject to host approval", image:"living"},
 {id:"extend", name:"Extend your stay", eyebrow:"More time, more Lagos", price:"Price confirmed by host", icon:"calendar", description:"Let us know how much longer you would like to stay.", duration:"Availability must be confirmed", image:"bedroom"},
 {id:"laundry", name:"Laundry service", eyebrow:"One less thing to do", price:"Quoted after collection", icon:"shirt", description:"Laundry collected at your door and returned with care.", duration:"Collection by arrangement", image:"kitchen"},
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
 if(status==="Declined"&&!response.trim())throw Error("Add a reason so the guest understands the decision.");
 if(status==="Scheduled"&&(!schedule||Number.isNaN(Date.parse(schedule))))throw Error("Choose a scheduled date and time.");
 if(response.length>1500)throw Error("Keep the response under 1,500 characters.");
 const time=new Date(Date.parse("2026-10-16T09:00:00+01:00")+(state.activity.length+state.requests.length)*60_000).toISOString();
 return {...state,requests:state.requests.map(item=>{if(item.id!==id)return item;const {schedule:_oldSchedule,...base}=item;void _oldSchedule;return {...base,status,response:response.trim(),...(status==="Scheduled"?{schedule}:{})}}),activity:[{id:`${id}-${Date.now()}-${Math.random().toString(36).slice(2)}`,text:`${r.service} for ${r.guest}: ${status.toLowerCase()}`,time},...state.activity].slice(0,300)};
}

export function updateCatalogue(state:DemoState,next:Service[]):DemoState {
 const previous=state.catalogue??services;
 const names=next.map(item=>item.name.trim().toLowerCase());
 if(next.some(item=>!item.name.trim()||!item.price.trim()||!item.description.trim()))throw Error("Complete all required service details.");
 if(new Set(names).size!==names.length||new Set(next.map(item=>item.id)).size!==next.length)throw Error("Services must have unique names and identifiers.");
 const additions=next.filter(item=>!previous.some(old=>old.id===item.id)).map(item=>item.id);
 return {...state,catalogue:next,properties:state.properties.map(property=>({...property,services:[...property.services.filter(id=>next.some(item=>item.id===id)),...additions]}))};
}
