# แนวทางการร่วมพัฒนา

## ขั้นตอนการทำงาน (GitHub Flow)
1. เลือก issue จาก Sprint ปัจจุบันบน Project board แล้ว assign ให้ตัวเอง
2. สร้าง branch จากหน้า issue เช่น `feat/12-portfolio-filter`, `fix/23-double-submit`
3. เขียน commit ตาม [Conventional Commits](https://www.conventionalcommits.org/) เช่น `feat(portfolio): add service filter`
4. เปิด Pull Request ด้วย template และผูก issue ด้วย `Closes #12`
5. ต้องมี review จาก Code Owners อย่างน้อย 1 คน และ CI ผ่านทั้งหมดก่อน merge
6. merge ด้วย **Squash and merge**

## เกณฑ์งานเสร็จ (Definition of Done)
- ผ่าน Acceptance criteria ใน issue
- เพิ่มหรือแก้ไขเทสต์ และ CI ผ่าน
- อัปเดตเอกสารเมื่อพฤติกรรมของระบบเปลี่ยน
- ขึ้น staging แล้ว Product Owner ตรวจรับ
