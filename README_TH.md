# เว็บไซต์ JEAN Pre-order

## สำคัญก่อนใช้งาน
ไฟล์นี้เป็นโปรเจกต์เว็บไซต์ ต้องนำขึ้น GitHub และเชื่อม Vercel ก่อนจึงจะได้ลิงก์สาธารณะ ไม่สามารถเปิดไฟล์ ZIP เป็นเว็บไซต์ได้โดยตรง

**ฐานข้อมูล Supabase ที่ตั้งค่าไว้ก่อนหน้านี้ยังมี schema บางส่วนไม่ตรงกับหน้าเว็บนี้** โดยหน้าเว็บต้องใช้:
- ตาราง `admin_users` ที่มี `user_id`
- ตาราง `orders` ที่มี `id`, `order_code`, `product`, `quantity`, `shipping_method`, `status`, `tracking_number`, `note`, `created_at`
- RPC `public_order_lookup(lookup_code text)`

อย่าเพิ่ง deploy หรือรัน SQL เพิ่มจนกว่าจะตรวจสอบโครงสร้างตาราง `orders` เดิมให้ตรงกัน เพื่อป้องกันข้อมูลเดิมเสียหาย

## ตั้งค่าเมื่อ schema พร้อมแล้ว
1. คัดลอก `.env.example` เป็น `.env.local`
2. ใส่ Supabase Project URL และ Publishable/anon key (ห้ามใช้ service_role/secret key ในเว็บ)
3. `npm install` แล้ว `npm run dev`
4. Deploy ผ่าน GitHub + Vercel

## หน้าเว็บ
- `/` ลูกค้าค้นหาออเดอร์ด้วยเลขออเดอร์
- `/login` เจ้าของร้านเข้าสู่ระบบ
- `/admin` จัดการสถานะ เลขพัสดุ และหมายเหตุ

## หมายเหตุด้านความปลอดภัย
การเข้าถึงตาราง `orders` ต้องมี RLS policy ที่อนุญาตเฉพาะแอดมิน ส่วนลูกค้าควรเรียกผ่าน RPC ที่คืนเฉพาะข้อมูลออเดอร์ที่อนุญาตให้เปิดเผยเท่านั้น
