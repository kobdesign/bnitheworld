# BNI The World — Landing page v1

หน้า Landing Page ภาษาไทยสำหรับ BNI The World อ้างอิงข้อมูลจาก [เว็บไซต์ Chapter](https://bangkok.bnithailand.com/bangkok-bni-the-world/en-TH/index) โทนแดง–ขาว รองรับ desktop, tablet และ mobile

## เริ่มใช้งาน

ใช้ Node.js 22.x ให้ตรงกับ Vercel ตัวเว็บไซต์ไม่มี runtime dependency

```sh
npm ci
npm run dev
```

เปิด `http://localhost:3000` หรือกำหนดพอร์ตด้วย `PORT=4000 npm run dev`

## Build และ deploy

```sh
npm run build
```

นำเนื้อหาโฟลเดอร์ `dist/` ไปวางบน static hosting ได้เลย เช่น GitHub Pages, Netlify หรือ Cloudflare Pages ใช้ relative asset paths จึงรองรับการวางใต้ subdirectory ด้วย

- Build command: `npm run build`
- Publish directory: `dist`
- ไม่ต้องตั้งค่า environment variable หรือเชื่อมต่อฐานข้อมูล

### Vercel: Preprod และ Prod

ใช้โปรเจกต์ `bnitheworld` ในทีม `Abhisak` (`abhisak-c`) เชื่อมกับ repo นี้

| สภาพแวดล้อม | Branch | Vercel target | URL ประจำ |
| --- | --- | --- | --- |
| Preprod | `preprod` | Preview | https://bnitheworld-preprod.vercel.app |
| Prod | `main` | Production | https://bnitheworld.vercel.app |

- Push ไป `preprod` เพื่อทดสอบก่อนขึ้นจริง URL ของ Preprod ผูกกับ branch นี้
- เมื่อทดสอบผ่าน ให้เปิด PR จาก `preprod` ไป `main` และ merge เพื่อ deploy Prod
- Branch อื่นได้รับ Preview URL ของตัวเองตาม Vercel Git integration
- ใช้ `vercel.json` สำหรับ build settings และ Node.js 22.x ในทั้งสองสภาพแวดล้อม
- Deployment Protection ใช้ค่าเริ่มต้นของทีม; Preview อาจต้องเข้าสู่ระบบ Vercel
- `.vercel/` และ `.env*` เป็นข้อมูลเฉพาะเครื่องและไม่ถูก commit

[เปิด Vercel Dashboard](https://vercel.com/abhisak-c/bnitheworld)

## ทดสอบ

```sh
npx playwright install chromium
npm test
```

ทดสอบจาก build จริง: การโหลดภาพ, ลิงก์ลงทะเบียน Chapter ที่ถูกต้อง, anchor ภายในหน้า, FAQ ด้วยแป้นพิมพ์, เมนูมือถือ และ horizontal overflow ที่ความกว้าง 320, 390, 768, 1024 และ 1440 px

## โครงสร้าง

- `index.html`: เนื้อหาหน้าเว็บ, SEO metadata, FAQ และลิงก์ BNI
- `styles.css`: responsive layout และ reduced-motion support
- `app.js`: เมนูมือถือและปีใน footer
- `assets/`: ภาพต้นฉบับจาก BNI และ favicon
- `scripts/`: local server และ static build
- `tests/`: browser checks ด้วย Playwright

## เนื้อหาและข้อมูลอ้างอิง

ตรวจข้อมูลเมื่อ **15 ธันวาคม 2026** จากหน้า Chapter และข้อมูลสาธารณะที่หน้าเดิมโหลดจาก `/bnicms/v3/frontend/chapterdetailfooter/display` สำหรับ Chapter ID `45015`, Region ID `3980`, Website ID `27676`

- สมาชิก 44 คน (ข้อมูล snapshot ไม่ได้ sync อัตโนมัติ)
- ประชุมวันอังคาร เวลา 07:00 น. แบบ In-Person
- Novotel Bangkok Future Park Rangsit, 114 ถนนพหลโยธิน ตำบลประชาธิปัตย์ อำเภอธัญบุรี จังหวัดปทุมธานี 12130
- ลงทะเบียนผ่าน [แบบฟอร์ม BNI](https://bangkok.bnithailand.com/en-TH/visitorregistration?chapterId=45015)
- รายชื่อสมาชิกและแกลเลอรีเชื่อมไปยังเว็บไซต์ต้นฉบับ ไม่มีข้อมูลสมาชิกจำลอง
- ไม่มี backend หรือการเก็บข้อมูลผู้เยี่ยมชมบนหน้าเว็บนี้
- ไม่ใส่ยอดธุรกิจหรือผลลัพธ์ที่ยังยืนยันไม่ได้
- ควรยืนยันวันประชุมและค่าใช้จ่ายกับทีมงานก่อนเดินทาง

ภาพ `assets/bni-networking.jpg` มาจาก [ภาพ banner ของเว็บไซต์ BNI](https://cdn.bniconnectglobal.com/images/widgetImageHeading.jpg) เป็นภาพประกอบของ BNI ไม่ได้ระบุว่าเป็นภาพสมาชิก The World ส่วน `assets/bni-logo.png` มาจาก [BNI social media asset](https://cdn.bniconnectglobal.com/new_template/assets/appicon/socialmedia.png) เครื่องหมาย BNI และ Givers Gain เป็นของเจ้าของเครื่องหมายที่เกี่ยวข้อง

ฟอนต์ IBM Plex Sans Thai และ Manrope โหลดผ่าน Google Fonts โดยมี system font fallback

## แก้ไขข้อมูลในเวอร์ชันถัดไป

แก้วัน เวลา สถานที่ จำนวนสมาชิก และวันที่อ้างอิงใน `index.html` พร้อมปรับบันทึกใน README นี้ หากเปลี่ยน Chapter ให้แก้ลิงก์ลงทะเบียนทั้งหมดและ assertion ใน `tests/landing.spec.js` ให้ตรงกัน
