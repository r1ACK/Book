# ระบบยืม-คืนหนังสือ (HTML + Tailwind + JS + Supabase)

1. สร้างโปรเจกต์ที่ supabase.com แล้วเปิด SQL Editor วางโค้ดจาก `schema.sql` กด Run
2. ไปที่ Project Settings > API คัดลอก Project URL และ anon public key ไปใส่ใน `app.js` (บรรทัดบนสุด)
3. สร้าง repo บน GitHub แล้วอัปโหลดไฟล์ทั้งหมด (index.html, app.js, schema.sql, README.md)
4. Settings > Pages > เลือก branch main โฟลเดอร์ root จะได้ลิงก์ https://ชื่อผู้ใช้.github.io/ชื่อrepo/

บัญชีผู้ดูแลเริ่มต้น: admin / admin1234 (ควรเปลี่ยนรหัสผ่านใน Table Editor ตาราง admins โดยใช้ค่า SHA-256 ของรหัสใหม่)

หมายเหตุ: รหัสผ่านถูกแฮช SHA-256 ก่อนเก็บ แต่ระบบนี้ไม่มี backend จึงเหมาะกับงานส่งอาจารย์/โปรเจกต์เรียน ไม่ใช่ระบบจริง
