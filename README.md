# Singitronic — Cửa hàng điện tử

Website thương mại điện tử full-stack với admin dashboard, xây dựng bằng **Next.js 15**, **Node.js/Express**, **MySQL** và **Prisma**.

## Tính năng chính

- Cửa hàng: danh mục, tìm kiếm, giỏ hàng, wishlist, checkout
- Thanh toán: COD, Stripe, VNPay
- Đa ngôn ngữ: Tiếng Việt (mặc định) và English
- Dark mode, giao diện responsive
- Admin dashboard: quản lý sản phẩm, đơn hàng, danh mục, người dùng
- Xác thực: Auth.js v5 (email/password, Google/GitHub tùy chọn)

---

## Yêu cầu hệ thống (chi tiết)

Dự án dùng **Next.js 15**, **Prisma 6**, **React 19** — cần Node.js phiên bản mới.

| Công cụ | Phiên bản khuyến nghị | Tối thiểu | Ghi chú |
|---------|------------------------|-----------|---------|
| **Node.js** | **20.18 LTS** hoặc **22.x** | **18.18.0** | Bắt buộc cho Next.js 15 & Prisma 6 |
| **npm** | **10.x** (đi kèm Node 20/22) | **9.0.0** | Không dùng npm 6–8 |
| **MySQL** | **8.0.x** | **8.0** | MariaDB 10.6+ cũng được |
| **Git** | Mới nhất | 2.x | Clone repo |
| **OS** | Windows 10/11, macOS, Linux | — | Đã test trên Windows |

### Node.js — nên dùng phiên bản nào?

| Phiên bản | Trạng thái | Khuyến nghị |
|-----------|------------|-------------|
| **Node.js 20.18 LTS** | Hỗ trợ dài hạn đến 2026 | **Nên dùng** — ổn định nhất |
| **Node.js 22.x** | Current / LTS mới | Dùng được, phù hợp nếu đã cài sẵn |
| **Node.js 18.18+** | Maintenance LTS | Tối thiểu, vẫn chạy được |
| Node.js 16 trở xuống | Hết hỗ trợ | **Không chạy được** |

> File `.nvmrc` trong repo ghi `20` — nếu dùng nvm, chạy `nvm use` để tự chọn đúng phiên bản.

### Kiểm tra phiên bản đã cài

```bash
node -v    # Kỳ vọng: v20.x.x hoặc v22.x.x (tối thiểu v18.18.0)
npm -v     # Kỳ vọng: 10.x (tối thiểu 9.x)
```

Nếu `node -v` hiện `v16.x` hoặc thấp hơn → cần nâng cấp Node.js trước khi chạy dự án.

---

## Cấu trúc dự án

```
Electronics-eCommerce-Shop-With-Admin-Dashboard-NextJS-NodeJS/
├── app/                    # Next.js frontend (port 3000)
│   ├── [locale]/           # Trang cửa hàng (vi / en)
│   ├── (dashboard)/admin/  # Admin dashboard
│   └── api/                # API routes (auth, checkout, stripe...)
├── server/                 # Express API backend (port 3001)
│   ├── app.js              # Entry point server
│   ├── routes/             # REST API routes
│   └── utills/
│       └── insertDemoData.js
├── prisma/
│   └── schema.prisma       # Database schema
├── components/             # React components
├── messages/               # vi.json, en.json
├── .env.example            # Mẫu biến môi trường
├── .nvmrc                  # Node 20 (cho nvm)
└── package.json
```

---

## Hướng dẫn cài đặt từ đầu

### Bước 1 — Cài Node.js

**Windows (khuyến nghị):**

1. Vào https://nodejs.org
2. Tải bản **20.x LTS** ( nút "20.x LTS" — không tải bản 18 cũ nếu có thể )
3. Chạy installer, tick **"Automatically install necessary tools"** nếu được hỏi
4. Mở **PowerShell mới** và kiểm tra:

```powershell
node -v
npm -v
```

**Dùng nvm (quản lý nhiều phiên bản Node):**

```bash
# Windows: cài nvm-windows từ https://github.com/coreybutler/nvm-windows
nvm install 20
nvm use 20

# macOS/Linux
nvm install 20
nvm use
```

**macOS (Homebrew):**

```bash
brew install node@20
node -v
```

---

### Bước 2 — Cài MySQL 8

**Windows:**

1. Tải MySQL Installer: https://dev.mysql.com/downloads/installer/
2. Chọn **MySQL Server 8.0**, đặt root password (ghi nhớ mật khẩu)
3. Port mặc định: **3306**
4. (Tùy chọn) Cài **MySQL Workbench** hoặc **HeidiSQL** để quản lý database

**Tạo database:**

Mở MySQL Workbench / HeidiSQL / terminal MySQL và chạy:

```sql
CREATE DATABASE singitronic CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

**Kiểm tra MySQL đang chạy (Windows):**

```powershell
# Services → tìm "MySQL80" → Status = Running
# Hoặc thử kết nối:
mysql -u root -p
```

---

### Bước 3 — Clone / mở dự án

```bash
cd "D:\Ecommerce Web\Electronics-eCommerce-Shop-With-Admin-Dashboard-NextJS-NodeJS"
```

---

### Bước 4 — Cài dependencies

Cần cài packages ở **2 thư mục**: gốc dự án (frontend) và `server/` (API).

```bash
# --- Frontend (thư mục gốc) ---
npm install

# --- API Server ---
cd server
npm install
# postinstall tự chạy: prisma generate
cd ..
```

Thời gian cài: khoảng 1–3 phút tùy mạng.

> Sau `npm install` ở thư mục gốc, Prisma Client sẽ tự generate (script `postinstall`).

---

### Bước 5 — Cấu hình biến môi trường

#### File `.env` (thư mục gốc)

```powershell
# Windows PowerShell — copy file mẫu
Copy-Item .env.example .env
```

Mở `.env` và chỉnh:

```env
# Thay root và mat_khau_cua_ban bằng thông tin MySQL của bạn
DATABASE_URL="mysql://root:mat_khau_cua_ban@localhost:3306/singitronic"

# Secret đăng nhập — bắt buộc, tối thiểu 32 ký tự
AUTH_SECRET="thay-bang-chuoi-ngau-nhien-32-ky-tu"
AUTH_URL="http://localhost:3000"

NEXT_PUBLIC_APP_URL="http://localhost:3000"
NEXT_PUBLIC_API_URL="http://localhost:3001"
```

**Tạo `AUTH_SECRET` (Windows PowerShell):**

```powershell
[Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Maximum 256 }))
```

**macOS / Linux:**

```bash
openssl rand -base64 32
```

**Giải thích `DATABASE_URL`:**

```
mysql://[user]:[password]@[host]:[port]/[database]
         │      │           │      │       └── tên DB: singitronic
         │      │           │      └── port: 3306
         │      │           └── thường là localhost
         │      └── mật khẩu MySQL
         └── user MySQL (thường là root)
```

Nếu mật khẩu có ký tự đặc biệt (`@`, `#`, `%`...), cần [URL encode](https://www.urlencoder.org/) phần password.

#### File `server/.env`

Tạo file `server/.env`:

```env
DATABASE_URL="mysql://root:mat_khau_cua_ban@localhost:3306/singitronic"
PORT=3001
```

> `DATABASE_URL` phải **giống hệt** file `.env` ở thư mục gốc.

---

### Bước 6 — Khởi tạo database (Prisma)

Chạy tại **thư mục gốc**:

```bash
npx prisma db push
npx prisma generate
```

| Lệnh | Tác dụng |
|------|----------|
| `prisma db push` | Tạo/cập nhật bảng trong MySQL theo `schema.prisma` |
| `prisma generate` | Tạo Prisma Client để code gọi database |

**Kiểm tra bảng đã tạo (MySQL):**

```sql
USE singitronic;
SHOW TABLES;
-- Kỳ vọng: Category, Customer_order, Image, Product, User, Wishlist...
```

---

### Bước 7 — Nạp dữ liệu demo (tùy chọn, khuyến nghị)

Thêm sản phẩm và danh mục mẫu để test giao diện:

```bash
cd server/utills
node insertDemoData.js
cd ../..
```

Kết quả mong đợi:

```
Demo categories inserted successfully!
Demo products inserted successfully!
```

> Chỉ chạy **một lần**. Chạy lại có thể báo lỗi trùng ID.

---

### Bước 8 — Chạy ứng dụng

Cần **2 terminal** (hoặc 2 tab PowerShell) chạy **song song**:

#### Terminal 1 — API Server (bắt buộc chạy trước)

```bash
cd server
node app.js
```

Kết quả mong đợi — server lắng nghe port **3001**. Giữ terminal này mở, **không tắt**.

> **Lỗi `@prisma/client did not initialize yet`?** Chạy trong thư mục `server`:
> ```bash
> npx prisma generate
> node app.js
> ```

#### Terminal 2 — Frontend Next.js

```bash
# Quay về thư mục gốc dự án
npm run dev
```

Kết quả mong đợi:

```
▲ Next.js 15.x.x
- Local:   http://localhost:3000
✓ Ready
```

---

### Bước 9 — Mở trình duyệt

| URL | Mô tả |
|-----|--------|
| http://localhost:3000 | Trang chủ (Tiếng Việt) |
| http://localhost:3000/en | English |
| http://localhost:3000/shop | Cửa hàng |
| http://localhost:3000/cart | Giỏ hàng |
| http://localhost:3000/checkout | Thanh toán |
| http://localhost:3000/login | Đăng nhập |
| http://localhost:3000/register | Đăng ký |
| http://localhost:3000/admin | Admin dashboard |

---

## Tạo tài khoản Admin

1. Mở http://localhost:3000/register → đăng ký email + mật khẩu
2. Trong MySQL Workbench / HeidiSQL, chạy:

```sql
USE singitronic;
UPDATE User SET role = 'admin' WHERE email = 'email_cua_ban@example.com';
```

3. Đăng xuất → đăng nhập lại → vào http://localhost:3000/admin

---

## Scripts thường dùng

```bash
# Development
npm run dev              # Frontend http://localhost:3000

# Production (local test)
npm run build            # Build frontend
npm start                # Chạy bản production

# Database
npx prisma studio        # Giao diện web xem/sửa DB (port 5555)
npx prisma db push       # Đồng bộ schema → MySQL
npx prisma generate      # Tạo lại Prisma Client

# API server
cd server && node app.js # API http://localhost:3001

# Lint
npm run lint
```

---

## Cấu hình thanh toán (tùy chọn)

Mặc định dùng **COD** (thanh toán khi nhận hàng) — không cần cấu hình thêm.

### Stripe

```env
STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

### VNPay Sandbox

```env
VNPAY_TMN_CODE=...
VNPAY_HASH_SECRET=...
VNPAY_URL=https://sandbox.vnpayment.vn/paymentv2/vpcpay.html
```

---

## Xử lý lỗi thường gặp

### `The engine "node" is incompatible` / lỗi Next.js khi `npm install`

**Nguyên nhân:** Node.js quá cũ (< 18.18).

**Cách sửa:** Nâng cấp lên Node.js **20 LTS** từ https://nodejs.org, mở terminal mới, chạy lại `npm install`.

---

### `Can't connect to MySQL` / `P1001`

**Kiểm tra:**
- MySQL service đang chạy (Windows: Services → MySQL80)
- `DATABASE_URL` đúng user/password/database
- Database `singitronic` đã được tạo
- Port 3306 không bị firewall chặn

---

### Trang chủ load nhưng không có sản phẩm

**Nguyên nhân:** API server chưa chạy.

**Cách sửa:**
1. Mở terminal: `cd server && node app.js`
2. Kiểm tra `.env`: `NEXT_PUBLIC_API_URL=http://localhost:3001`
3. Thử mở http://localhost:3001/api/products — phải trả về JSON

---

### `EADDRINUSE: port 3000` hoặc `3001 already in use`

**Windows — tìm và tắt process:**

```powershell
netstat -ano | findstr :3000
taskkill /PID <so_PID> /F
```

Hoặc đổi port frontend:

```bash
npm run dev -- -p 3002
```

(Cập nhật `AUTH_URL` và `NEXT_PUBLIC_APP_URL` thành `http://localhost:3002`)

---

### Lỗi Prisma sau khi đổi schema

```bash
npx prisma db push
npx prisma generate
```

---

### `insertDemoData.js` báo lỗi duplicate

Dữ liệu demo đã tồn tại. Bỏ qua hoặc xóa data cũ:

```sql
DELETE FROM Product;
DELETE FROM Category;
```

Rồi chạy lại script.

---

## Deploy production

Xem [DEPLOY.md](./DEPLOY.md) — hướng dẫn deploy lên **Vercel** (frontend) + **Railway** (API) + **PlanetScale/MySQL**.

---

## Công nghệ & phiên bản

| Thành phần | Phiên bản |
|------------|-----------|
| Node.js | >= 18.18 (khuyến nghị **20 LTS**) |
| Next.js | 15.x |
| React | 19.x |
| TypeScript | 5.8.x |
| Prisma | 6.x |
| MySQL | 8.0.x |
| Auth.js | v5 (next-auth beta) |
| Tailwind CSS | 3.4.x |
| Express | 4.x |

---

## Video tham khảo (phiên bản cũ)

[Hướng dẫn cài đặt gốc trên YouTube](https://www.youtube.com/watch?v=Ry0aOMws0gE)

> Video quay trên phiên bản cũ (Next.js 14). **Làm theo README này** cho phiên bản hiện tại — đặc biệt Node.js **20 LTS** và cấu hình `.env` mới.
