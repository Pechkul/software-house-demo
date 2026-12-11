# Teakwood Software — เว็บไซต์องค์กร

> โปรเจกต์จำลองสำหรับซีรีส์ **GitHub End-to-End** Teakwood Software เป็นบริษัท Software House ขนาดเล็กสมมติ ที่สร้างเว็บไซต์องค์กรของตัวเอง ชื่อและข้อมูลทั้งหมดเป็นเรื่องสมมติ

## เทคโนโลยีที่ใช้
- เว็บไซต์แบบ Static (HTML + CSS)
- Docker (nginx) สำหรับเปิดดูบนเครื่อง
- CI ด้วย GitHub Actions

## เริ่มต้นใช้งาน
```bash
docker build -t corporate-website .
docker run --rm -p 8080:80 corporate-website
```
เปิด http://localhost:8080

> repo นี้ใช้เพื่อการสอนเท่านั้น ไม่มีการ deploy ขึ้นเซิร์ฟเวอร์จริง

## เอกสารของโปรเจกต์
- [ทีมและบทบาท](docs/team.md)
- [ภาพรวมสถาปัตยกรรม](docs/architecture.md)
- [Roadmap](docs/roadmap.md)
- [แนวทางการร่วมพัฒนา](CONTRIBUTING.md)
