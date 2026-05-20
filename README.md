# TaskFlow — Task Manager API

REST API สำหรับระบบจัดการงาน (Task) พัฒนาด้วย Node.js, Express และ PostgreSQL มาพร้อมกับระบบยืนยันตัวตนผ่าน JWT และหน้า Frontend แบบธีมมืด (Dark Mode)

---

## ฟีเจอร์หลัก (Features)

* ✅ ระบบสมัครสมาชิกและเข้าสู่ระบบ พร้อมยืนยันตัวตนด้วย JWT
* ✅ ระบบจัดการงานแบบ CRUD เต็มรูปแบบ (สร้าง, อ่าน, อัปเดต, ลบ)
* ✅ จัดเก็บข้อมูลอย่างถาวรด้วยฐานข้อมูล PostgreSQL
* ✅ ระบบป้องกัน API (Protected Routes) ด้วย Middleware
* ✅ หน้า Frontend ธีมมืด พร้อมแดชบอร์ดสำหรับจัดการงาน

---

## เทคโนโลยีที่ใช้ (Tech Stack)

| ส่วนการทำงาน (Layer) | เทคโนโลยีที่ใช้ |
| --- | --- |
| รันไทม์ (Runtime) | Node.js |
| เฟรมเวิร์ก (Framework) | Express.js |
| ฐานข้อมูล (Database) | PostgreSQL |
| ระบบยืนยันตัวตน (Auth) | JWT + bcryptjs |
| หน้าบ้าน (Frontend) | HTML, CSS, Vanilla JS |

---

## เริ่มต้นการใช้งาน (Getting Started)

### สิ่งที่ต้องติดตั้งก่อน (Prerequisites)

* [Node.js](https://nodejs.org/) v18 ขึ้นไป
* [PostgreSQL](https://www.postgresql.org/) v14 ขึ้นไป

### วิธีการติดตั้ง (Installation)

**1. โคลน Repository**

```bash
git clone https://github.com/your-username/task-manager-api.git
cd task-manager-api

```

**2. ติดตั้ง Dependencies**

```bash
npm install

```

**3. สร้างไฟล์ `.env**`

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=task_manager
DB_USER=postgres
DB_PASSWORD=รหัสผ่านของคุณ
PORT=3000
JWT_SECRET=รหัสผ่านสำหรับ_secret_key_ของคุณ

```

**4. ตั้งค่าฐานข้อมูล**

รันคำสั่ง SQL ต่อไปนี้ใน PostgreSQL ของคุณ:

```sql
CREATE DATABASE task_manager;

CREATE TABLE users (
  id         SERIAL PRIMARY KEY,
  email      VARCHAR(255) UNIQUE NOT NULL,
  password   VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE tasks (
  id          SERIAL PRIMARY KEY,
  title       VARCHAR(255) NOT NULL,
  description TEXT,
  completed   BOOLEAN DEFAULT FALSE,
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

```

**5. สตาร์ทเซิร์ฟเวอร์**

```bash
npm run dev

```

จากนั้นเปิด [http://localhost:3000](https://www.google.com/search?q=http://localhost:3000) บนเว็บเบราว์เซอร์ของคุณ

---

## ข้อมูล API (API Endpoints)

### ระบบยืนยันตัวตน (Auth)

| Method | Endpoint | คำอธิบาย |
| --- | --- | --- |
| `POST` | `/auth/register` | สมัครสมาชิกผู้ใช้ใหม่ |
| `POST` | `/auth/login` | เข้าสู่ระบบเพื่อรับ JWT Token |

### ระบบจัดการงาน (Tasks) - ต้องแนบ Bearer token

| Method | Endpoint | คำอธิบาย |
| --- | --- | --- |
| `GET` | `/tasks` | ดึงข้อมูลงานทั้งหมด |
| `GET` | `/tasks/:id` | ดึงข้อมูลงานตาม ID ที่ระบุ |
| `POST` | `/tasks` | สร้างงานใหม่ |
| `PUT` | `/tasks/:id` | อัปเดตข้อมูลงาน |
| `DELETE` | `/tasks/:id` | ลบงาน |

### ตัวอย่างการเรียกใช้งาน (Example Request)

**สมัครสมาชิก (Register)**

```bash
POST /auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "123456"
}

```

**สร้างงานใหม่ (Create Task)** (ต้องแนบ Token)

```bash
POST /tasks
Authorization: Bearer <token_ของคุณ>
Content-Type: application/json

{
  "title": "ซื้อของเข้าบ้าน",
  "description": "นมและไข่ไก่"
}

```

---

## โครงสร้างโปรเจกต์ (Project Structure)

```
task-manager-api/
├── public/
│   └── index.html          # ไฟล์หน้าบ้าน (Frontend)
├── src/
│   ├── config/
│   │   └── db.js           # ตั้งค่าการเชื่อมต่อฐานข้อมูล
│   ├── controllers/
│   │   ├── authController.js
│   │   └── taskController.js
│   ├── middleware/
│   │   └── auth.js         # Middleware สำหรับตรวจสอบ JWT
│   ├── routes/
│   │   ├── auth.js
│   │   └── tasks.js
│   └── index.js            # จุดเริ่มต้นของโปรแกรม (Entry point)
├── .env
├── .gitignore
└── package.json

```

---

## สัญญาอนุญาต (License)

MIT
