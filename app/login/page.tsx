 "use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function Login() {
  const [email,setEmail]=useState(""); const [password,setPassword]=useState("");
  const [error,setError]=useState(""); const [busy,setBusy]=useState(false); const router=useRouter();
  async function submit(e:React.FormEvent){e.preventDefault();setBusy(true);setError("");
    const {error}=await supabase.auth.signInWithPassword({email,password});
    setBusy(false); if(error){setError("เข้าสู่ระบบไม่สำเร็จ กรุณาตรวจอีเมลและรหัสผ่าน");return;} router.push("/admin");
  }
  return <main className="page"><section className="hero compact"><a className="back" href="/">← กลับหน้าหลัก</a><div className="logo">JEAN</div><h1>สำหรับเจ้าของร้าน</h1><form className="adminForm" onSubmit={submit}><input type="email" placeholder="อีเมล" value={email} onChange={e=>setEmail(e.target.value)} required/><input type="password" placeholder="รหัสผ่าน" value={password} onChange={e=>setPassword(e.target.value)} required/><button disabled={busy}>{busy?"กำลังเข้าสู่ระบบ...":"เข้าสู่ระบบ"}</button></form>{error&&<p className="message">{error}</p>}</section></main>;
}
