# 🎲 Meeple Haven — เว็บไซต์จำหน่ายและเช่าบอร์ดเกม (Full Stack)

เว็บแอปพลิเคชันร้านบอร์ดเกม **Meeple Haven** พัฒนาด้วย **Node.js, Express, MongoDB (Mongoose)** และ **HTML / CSS / JavaScript / Bootstrap 5** รองรับการทำงานแบบ Full Stack ครบทั้งหน้าลูกค้าและระบบจัดการสต๊อกหลังบ้าน (Admin)

---

## ✨ ฟีเจอร์หลักของระบบ

### ฝั่งลูกค้า (Frontend)
* **หน้าแรกและร้านค้า (`index.html`):** แสดงรายการบอร์ดเกม 20 เรื่องจาก MongoDB จริง พร้อมระบบค้นหาและกรองตามหมวดหมู่ (`ครอบครัว`, `วางแผน`, `ปาร์ตี้`, `ร่วมมือ`)
* **โหมดซื้อ / เช่า 3 วัน:** สลับดูราคาซื้อหรือค่าเช่าในแต่ละการ์ดได้ทันที
* **ระบบแจ้งเตือนสต๊อกอัตโนมัติ:**
  * เหลือ **5 ชิ้นขึ้นไป:** แสดงผลปกติ
  * เหลือ **1–4 ชิ้น:** แสดงป้ายสีส้ม **`เหลือ X ชิ้น`**
  * เหลือ **0 ชิ้น:** แสดงป้ายสีแดง **`สินค้าหมด`** และล็อกปุ่มใส่ตะกร้า
* **ระบบตะกร้าสินค้าและชำระเงิน:** คำนวณยอดรวม ค่าจัดส่ง และตัดสต๊อก/เพิ่มยอดขายใน MongoDB เมื่อยืนยันการชำระเงิน
* **หน้าสมัครสมาชิกและทีมงาน:** ฟอร์มตรวจสอบความถูกต้อง (Validation) และแสดงรายชื่อสมาชิกในกลุ่ม

### ฝั่งผู้ดูแลระบบ (Admin)
* **ระบบล็อกอิน (`admin.html`):** เข้าสู่ระบบหลังบ้านด้วยบัญชีผู้ดูแลระบบ พร้อมแสดงชื่อผู้ใช้งานและจุดออนไลน์สีเขียว
  * **Username:** `kunbaraa`
  * **Password:** `kunbaraa123`
* **หน้าจัดการบอร์ดเกมและสต๊อก (`manage.html`):**
  * แสดงสรุป **จำนวนเกมทั้งหมด**, **ขายไปแล้วทั้งหมด (ชิ้น)** และ **ยอดขายรวมทั้งหมด (บาท)**
  * ปรับเพิ่ม/ลดสต๊อก (`+` / `-`) และกดปุ่ม **`ขาย`** เพื่อตัดสต๊อกทีละ 1 ชิ้นแบบเรียลไทม์
* **หน้าเพิ่ม/แก้ไขเกม (`form.html`):** เพิ่มเกมใหม่หรือแก้ไขรายละเอียด ราคา สต๊อก ยอดขาย พร้อมตัวอย่างการ์ดก่อนบันทึก

---

## 🛠️ เทคโนโลยีที่ใช้

* **Frontend:** HTML5, CSS3, JavaScript (ES6+), Bootstrap 5
* **Backend:** Node.js, Express.js
* **Database:** MongoDB Atlas (เชื่อมต่อผ่าน Mongoose)

---------

## 📁 โครงสร้างโปรเจกต์

```text
Meeple-Haven/
├── app.js              # ไฟล์เซิร์ฟเวอร์ Express และ REST API
├── seed.js             # สคริปต์นำเข้าข้อมูลบอร์ดเกมตัวอย่าง 20 รายการ
├── package.json        # รายการ Dependencies ของโปรเจกต์
├── README.md           # เอกสารคู่มือการติดตั้งและใช้งาน
└── public/             # ไฟล์ฝั่ง Frontend
    ├── index.html      # หน้าหลักและร้านบอร์ดเกม
    ├── admin.html      # หน้าเข้าสู่ระบบ Admin
    ├── manage.html     # หน้าจัดการข้อมูล สต๊อก และยอดขาย
    ├── form.html       # ฟอร์มเพิ่ม/แก้ไขข้อมูลบอร์ดเกม
    ├── script.js       # โค้ด JavaScript/DOM หน้าหลักและเชื่อมต่อ API
    └── styles.css      # ไฟล์ตกแต่ง CSS
```

---

## 🚀 วิธีการติดตั้งและรันระบบ

### 1. โคลนโปรเจกต์ลงเครื่อง
```bash
git clone <URL-ของ-GitHub-Repository>
cd Meeple-Haven
```

### 2. ติดตั้ง Dependencies
```bash
npm install
```

### 3. ตั้งค่าฐานข้อมูล MongoDB
* เปิดไฟล์ `app.js` และ `seed.js`
* ตรวจสอบค่า `MONGO_URI` ให้เป็น Connection String ของ MongoDB Atlas หรือ MongoDB ในเครื่อง (หากใช้ Atlas ต้องเปิด IP Whitelist `0.0.0.0/0` ที่เมนู Network Access)

### 4. นำเข้าข้อมูลตัวอย่าง (ทำครั้งแรกครั้งเดียว)
```bash
node seed.js
```

### 5. เปิดเซิร์ฟเวอร์
```bash
node app.js
```

### 6. เปิดใช้งานผ่านเบราว์เซอร์
* **หน้าแรก (ลูกค้า):** [http://localhost:3000](http://localhost:3000)
* **หน้าเข้าสู่ระบบ Admin:** [http://localhost:3000/admin.html](http://localhost:3000/admin.html)
* **หน้าจัดการสินค้า (หลังล็อกอิน):** [http://localhost:3000/manage.html](http://localhost:3000/manage.html)

---

## 🔌 REST API Endpoints

| Method | Endpoint | คำอธิบาย |
| :--- | :--- | :--- |
| `GET` | `/api/games` | ดึงรายการบอร์ดเกมทั้งหมด (รองรับ `?cat=` และ `?q=`) |
| `GET` | `/api/games/:id` | ดึงข้อมูลบอร์ดเกม 1 รายการตาม ID |
| `POST` | `/api/games` | เพิ่มบอร์ดเกมใหม่ (รับข้อมูลผ่าน `req.body`) |
| `PUT` | `/api/games/:id` | แก้ไขข้อมูลเกม สต๊อก (`stock`) และยอดขาย (`sold`) |
| `DELETE` | `/api/games/:id` | ลบบอร์ดเกมออกจากฐานข้อมูลตาม ID |

---

## 👥 สมาชิกทีม (กลุ่มเกรดAอยู่ไหน)

1. **Navapon Seesuntud** — Team Lead / Frontend ([GitHub / Resume](https://kunxhub.github.io/Resume/))
2. **Amy Paosukprasert** — Frontend Developer ([GitHub](https://github.com/Amy-Pao))
3. **Makha Mukdaprakorn** — UI / Content ([GitHub](https://github.com/bass1234sad))
