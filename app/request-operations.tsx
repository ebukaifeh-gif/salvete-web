"use client";
import {useState} from "react";
import {defaultOperations,isSupport,type RequestAction,type RequestItem,type RequestOperations} from "./model";

export default function Operations({request:r,manager,onAction}:{request:RequestItem;manager:boolean;onAction:(action:RequestAction)=>void}){
 const saved={...defaultOperations,...r.operations};
 const [draft,setDraft]=useState(saved);const [amount,setAmount]=useState(saved.quote?.toString()??"");const [error,setError]=useState("");const [amending,setAmending]=useState(false);const [details,setDetails]=useState(r.details);const [cancel,setCancel]=useState(false);
 const closed=["Completed","Declined","Cancelled"].includes(r.status);
 function act(action:RequestAction){try{onAction(action);setError("");setAmending(false);setCancel(false)}catch(e){setError((e as Error).message)}}
 return <section className="operations-panel" aria-label={manager?"Team workflow":"Manage your request"}>
 <h3>{manager?"Team workflow":"Your options"}</h3>
 <p className="fine">{isSupport(r)?"Support request · no charge":"Service request · sample payment controls, no real checkout"}</p>
 {manager?<form onSubmit={e=>{e.preventDefault();act({type:"assign",...draft,quote:amount===""?null:Number(amount)})}}>
 <div className="form-grid"><label className="field"><span>Assigned team</span><select value={draft.assignee} onChange={e=>setDraft({...draft,assignee:e.target.value})}>{["Unassigned","Host desk","Housekeeping","Maintenance","Transport"].map(v=><option key={v}>{v}</option>)}</select></label><label className="field"><span>Priority</span><select value={draft.priority} onChange={e=>setDraft({...draft,priority:e.target.value as RequestOperations["priority"]})}>{["Routine","Soon","Urgent"].map(v=><option key={v}>{v}</option>)}</select></label></div>
 <label className="field"><span>Follow up by · Lagos time</span><input type="datetime-local" min="2026-10-16T09:00" value={draft.due} onChange={e=>setDraft({...draft,due:e.target.value})}/></label>
 <label className="field"><span>Internal handover note · hidden from guest view</span><textarea rows={3} maxLength={1500} value={draft.note} onChange={e=>setDraft({...draft,note:e.target.value})}/></label>
 {!isSupport(r)&&<label className="field"><span>Confirmed total · NGN, all fees included</span><input inputMode="numeric" type="number" min="1" max="10000000" step="1" value={amount} onChange={e=>setAmount(e.target.value)} disabled={["Paid","Refunded"].includes(saved.payment)}/><small>Leave blank until availability and the itemised price are confirmed. Explain inclusions in the guest response.</small></label>}
 <button className="btn secondary large" type="submit">Save team details & quote</button>
 </form>:<>
 {saved.quote!==null&&!isSupport(r)&&<div className="quote-card"><span>HOST-CONFIRMED TOTAL</span><strong>₦{saved.quote.toLocaleString("en-NG")}</strong><p>Includes all quoted fees. Sample payment: {saved.payment.toLowerCase()}.</p>{!closed&&["Approved","Scheduled"].includes(r.status)&&!saved.accepted&&<button className="btn primary" onClick={()=>act({type:"accept"})}>Accept sample total</button>}{!closed&&saved.accepted&&["Awaiting payment","Failed"].includes(saved.payment)&&<><p className="fine">Choose an outcome to test checkout. No card details are requested.</p><div className="button-row"><button className="btn primary" onClick={()=>act({type:"pay",success:true})}>Simulate success</button><button className="btn secondary" onClick={()=>act({type:"pay",success:false})}>Simulate failure</button></div></>}</div>}
 {r.status==="Awaiting review"&&<button className="btn secondary" onClick={()=>setAmending(!amending)}>{amending?"Discard edits":"Amend request"}</button>}
 {amending&&<form onSubmit={e=>{e.preventDefault();act({type:"amend",details})}}>{Object.entries(details).map(([k,v])=><label className="field" key={k}><span>{k}</span><textarea maxLength={1500} value={v} onChange={e=>setDetails({...details,[k]:e.target.value})}/></label>)}<button className="btn primary">Save amendments</button></form>}
 {!closed&&saved.payment!=="Paid"&&<button className="text-btn cancel-request" onClick={()=>setCancel(true)}>Cancel this request</button>}
 {cancel&&<div className="notice"><p>Cancel this sample request? Your stay remains unchanged.</p><div className="button-row"><button className="btn secondary" onClick={()=>setCancel(false)}>Keep request</button><button className="btn primary" onClick={()=>act({type:"cancel"})}>Confirm cancellation</button></div></div>}
 {saved.payment==="Paid"&&<p className="notice">Contact the host for changes or a refund. The manager can simulate a full refund.</p>}
 </>}
 {manager&&saved.quote!==null&&<p className="notice">Sample payment: <strong>{saved.payment}</strong> · {saved.accepted?"Quote accepted":"Awaiting guest acceptance"}</p>}
 {manager&&saved.payment==="Paid"&&<button className="btn secondary" onClick={()=>act({type:"refund"})}>Simulate full refund</button>}
 {error&&<p role="alert" className="error">{error}</p>}
 <p className="fine">All actions are local to this tab. Internal notes are hidden in the guest interface, not protected by production authentication.</p>
 </section>
}
