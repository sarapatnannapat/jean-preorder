 "use client";
import { useState } from "react";
import { supabase } from "@/lib/supabase";

type Order = {
  order_code: string;
  product?: string | null;
  quantity?: number | null;
  status?: string | null;
  shipping_method?: string | null;
  tracking_number?: string | null;
  note?: string | null;
  updated_at?: string | null;
};

const statusText: Record<string, string> = {
  pending: "รอตรวจสอบ", confirmed: "ยืนยันออเดอร์แล้ว",
  preparing: "กำลังเตรียมสินค้า", shipped: "จัดส่งแล้ว",
  delivered: "ได้รับสินค้าแล้ว", cancelled: "ยกเลิก"
};

export default function Home() {
  const [code, setCode] = useState("");
  const [order, setOrder] = useState<Order | null>(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function lookup(e: React.FormEvent) {
    e.preventDefault(); setLoading(true); setMessage(""); setOrder(null);
    const { data, error } = await supabase.rpc("public_order_lookup", { lookup_code: code.trim() });
    setLoading(false);
    if (error) { setMessage("ยังเชื่อมต่อระบบตรวจสอบไม่ได้ กรุณาติดต่อร้านค้า"); return; }
    const found = Array.isArray(data) ? data[0] : data;
    if (!found) { setMessage("ไม่พบเลขออเดอร์นี้ กรุณาตรวจสอบอีกครั้ง"); return; }
    setOrder(found as Order);
  }

  return <main className="page">
    <section className="hero">
      <div className="logo">JEAN</div>
      <p className="eyebrow">PRE-ORDER • ORDER TRACKING</p>
      <h1>เช็กสถานะ<br/><span>พรีออเดอร์</span></h1>
      <p className="sub">กรอกเลขออเดอร์เพื่อดูสถานะสินค้าของคุณ</p>
      <form onSubmit={lookup} className="search">
        <input value={code} onChange={e=>setCode(e.target.value)} placeholder="เช่น JEAN-0001" required />
        <button disabled={loading}>{loading ? "กำลังค้นหา..." : "ตรวจสอบ"}</button>
      </form>
      {message && <p className="message">{message}</p>}
      {order && <div className="result">
        <div className="resultTop"><span>ORDER STATUS</span><b>{statusText[order.status || ""] || order.status || "กำลังตรวจสอบ"}</b></div>
        <h2>{order.order_code}</h2>
        <p><strong>สินค้า:</strong> {order.product || "-"}</p>
        <p><strong>จำนวน:</strong> {order.quantity ?? "-"}</p>
        <p><strong>การจัดส่ง:</strong> {order.shipping_method || "-"}</p>
        <p><strong>เลขพัสดุ:</strong> {order.tracking_number || "ยังไม่มีเลขพัสดุ"}</p>
        {order.note && <p><strong>หมายเหตุ:</strong> {order.note}</p>}
      </div>}
      <p className="foot">หากมีข้อสงสัย กรุณาติดต่อร้าน JEAN</p>
    </section>
  </main>;
}
