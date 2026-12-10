 "use client";
import { useEffect,useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

type Order={id:string;order_code:string;product:string|null;quantity:number|null;status:string|null;shipping_method:string|null;tracking_number:string|null;note:string|null};
const statuses=["pending","confirmed","preparing","shipped","delivered","cancelled"];
export default function Admin(){
 const [orders,setOrders]=useState<Order[]>([]); const [busy,setBusy]=useState(true); const [error,setError]=useState(""); const router=useRouter();
 async function load(){setBusy(true);const {data,error}=await supabase.from("orders").select("*").order("created_at",{ascending:false});if(error)setError(error.message);else setOrders((data||[]) as Order[]);setBusy(false);}
 useEffect(()=>{(async()=>{const {data}=await supabase.auth.getSession();if(!data.session){router.replace("/login");return;} await load();})();},[]);
 async function update(id:string,field:string,value:string){const {error}=await supabase.from("orders").update({[field]:value}).eq("id",id);if(error){setError(error.message);return;}await load();}
 async function signout(){await supabase.auth.signOut();router.push("/");}
 return <main className="page"><section className="adminWrap"><header className="adminHead"><div><div className="logo">JEAN</div><h1>จัดการออเดอร์</h1></div><button className="lightBtn" onClick={signout}>ออกจากระบบ</button></header><button className="refresh" onClick={load}>↻ โหลดรายการใหม่</button>{error&&<p className="message">{error}</p>}{busy?<p>กำลังโหลด...</p>:orders.length===0?<p>ยังไม่มีออเดอร์</p>:orders.map(o=><article className="orderCard" key={o.id}><div className="orderTitle"><b>{o.order_code}</b><span>{o.product}</span></div><p>จำนวน: {o.quantity??"-"} · จัดส่ง: {o.shipping_method||"-"}</p><label>สถานะ<select value={o.status||"pending"} onChange={e=>update(o.id,"status",e.target.value)}>{statuses.map(s=><option key={s} value={s}>{s}</option>)}</select></label><label>เลขพัสดุ<input defaultValue={o.tracking_number||""} placeholder="กรอกเลขพัสดุ" onBlur={e=>{if(e.target.value!==(o.tracking_number||""))update(o.id,"tracking_number",e.target.value)}}/></label><label>หมายเหตุ<input defaultValue={o.note||""} placeholder="หมายเหตุ" onBlur={e=>{if(e.target.value!==(o.note||""))update(o.id,"note",e.target.value)}}/></label></article>)}</section></main>;
}
