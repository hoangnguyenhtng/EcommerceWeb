# Singitronic — Cửa hàng điện tử cao cấp

Website thương mại điện tử full-stack với admin dashboard, tích hợp đa ngôn ngữ, thanh toán online và hệ thống quản lý kho hoàn chỉnh. Được phát triển bằng **Next.js 15 (App Router)**, **Node.js/Express**, **MySQL** và **Prisma**.

---

## 🛠️ Hướng dẫn cài đặt dự án từ đầu

### Bước 1: Yêu cầu môi trường
- **Node.js**: Phiên bản **20.18 LTS** hoặc **22.x** (tối thiểu `18.18.0`).
- **MySQL**: Phiên bản **8.0.x** (hoặc MariaDB tương đương).

Kiểm tra Node & npm trên máy:
```bash
node -v
npm -v
```

---

### Bước 2: Tạo database MySQL
Mở MySQL Client (Workbench, HeidiSQL, DBeaver hoặc Command Line) và chạy lệnh:
```sql
CREATE DATABASE singitronic CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

---

### Bước 3: Cài đặt packages (Dependencies)
Bạn cần chạy cài đặt tại **thư mục gốc (frontend)** và **thư mục `server/` (backend)**:
```bash
# Cài đặt cho Frontend
npm install

# Cài đặt cho Backend
cd server
npm install
cd ..
```

---

### Bước 4: Cấu hình biến môi trường (`.env`)

#### 1. Tạo file `.env` ở thư mục gốc:
```env
# URL kết nối MySQL (Đổi USER:MAT_KHAU thành thông tin của bạn)
DATABASE_URL="mysql://root:root_password@localhost:3306/singitronic"

# Chuỗi bí mật cho hệ thống đăng nhập (tạo ngẫu nhiên bằng lệnh bên dưới)
AUTH_SECRET="thay-bang-chuoi-ngau-nhien-32-ky-tu"
AUTH_URL="http://localhost:3000"

# Đường dẫn URL của Frontend và API Server
NEXT_PUBLIC_APP_URL="http://localhost:3000"
NEXT_PUBLIC_API_URL="http://localhost:3001"

# Cấu hình cổng thanh toán Stripe (Tùy chọn)
# STRIPE_SECRET_KEY=sk_test_...
# NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
# STRIPE_WEBHOOK_SECRET=whsec_...

# Cấu hình cổng thanh toán VNPay Sandbox (Tùy chọn)
# VNPAY_TMN_CODE=...
# VNPAY_HASH_SECRET=...
# VNPAY_URL=https://sandbox.vnpayment.vn/paymentv2/vpcpay.html
```

> **Cách tạo chuỗi `AUTH_SECRET` ngẫu nhiên:**
> - Trên Windows (PowerShell): `[Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Maximum 256 }))`
> - Trên macOS/Linux: `openssl rand -base64 32`

#### 2. Tạo file `server/.env` ở thư mục `server/`:
```env
DATABASE_URL="mysql://root:root_password@localhost:3306/singitronic"
PORT=3001
```

---

### Bước 5: Khởi tạo dữ liệu cấu trúc (Prisma)
Chạy các lệnh đồng bộ bảng vào MySQL tại thư mục gốc:
```bash
npx prisma db push
npx prisma generate
```

---

### Bước 6: Nạp dữ liệu mẫu (Demo Data)
```bash
cd server/utills
node insertDemoData.js
cd ../..
```

---

### Bước 7: Chạy dự án (Chạy đồng thời 2 terminal)

- **Terminal 1 (Backend API Server):**
  ```bash
  cd server
  node app.js
  ```
  *(Server sẽ chạy tại `http://localhost:3001`)*

- **Terminal 2 (Frontend Next.js):**
  ```bash
  npm run dev
  ```
  *(Truy cập website tại `http://localhost:3000`)*

---

## 🚀 Hướng dẫn thực hành & Kiểm thử các chức năng

Dưới đây là các kịch bản thực tế để bạn trải nghiệm và kiểm tra toàn bộ các chức năng cốt lõi trên trang web:

### 1. Kịch bản mua hàng & Kiểm thử tính năng giỏ hàng
- **Bước 1: Trải nghiệm Đa ngôn ngữ (i18n):**
  - Mở trang chủ `http://localhost:3000`.
  - Trên thanh điều hướng Header, click chọn cờ/ngôn ngữ **EN** (English) hoặc **VI** (Tiếng Việt) để xem bản dịch thay đổi toàn diện (từ thanh điều hướng, nút mua hàng, chi tiết sản phẩm cho đến giỏ hàng).
- **Bước 2: Xem chi tiết sản phẩm & Gợi ý sản phẩm tương tự:**
  - Click vào một sản phẩm bất kỳ để chuyển tới trang chi tiết.
  - Xem phần **Mô tả (Description)** mới được nâng cấp với giao diện Tab hiện đại, trực quan, cấu trúc thông số rõ ràng kèm các biểu tượng.
  - Kéo xuống phía dưới để kiểm tra tính năng **Sản phẩm liên quan (Related Products)** tự động hiển thị các sản phẩm cùng danh mục.
- **Bước 3: Kiểm thử logic hết hàng (Out of stock):**
  - Tìm sản phẩm có số lượng tồn bằng `0` (Out of stock).
  - Xác nhận rằng hình ảnh sản phẩm có màu xám đục kèm nhãn **"HẾT HÀNG"**. Nút **"Thêm vào giỏ"** và **"Mua ngay"** bị vô hiệu hóa, không thể click.
- **Bước 4: Thêm vào giỏ & Thanh toán (Checkout):**
  - Thêm một số sản phẩm còn hàng vào giỏ.
  - Vào trang Giỏ hàng `/cart`, kiểm tra xem tổng giá trị và ước tính phí giao hàng có hiển thị chính xác (Miễn phí ship cho đơn hàng từ $50).
  - Click **Tiến hành thanh toán**.
  - Nhập thông tin giao hàng đầy đủ. Chọn phương thức thanh toán:
    - **Thanh toán COD:** Sau khi bấm đặt hàng, giỏ hàng sẽ lập tức được làm trống và chuyển đến trang thông báo thành công.
    - **Thanh toán Stripe / VNPay:** Website sẽ chuyển hướng bạn đến cổng thanh toán. Hãy thử nhấn nút quay lại hoặc hủy thanh toán, bạn sẽ thấy giỏ hàng **vẫn được giữ nguyên**. Giỏ hàng chỉ bị xóa sạch sau khi bạn thanh toán thành công và được dẫn về trang `/checkout/success`.

---

### 2. Kịch bản Quản trị hệ thống (Admin Dashboard)

#### Bước 1: Nâng cấp tài khoản lên quyền Admin
1. Đăng ký một tài khoản mới tại `http://localhost:3000/register`.
2. Mở terminal mới tại thư mục gốc và chạy lệnh:
   ```bash
   npx prisma studio
   ```
3. Một trang web quản lý dữ liệu sẽ hiện ra tại `http://localhost:5555`.
4. Click vào bảng **User** -> Tìm dòng tài khoản bạn vừa đăng ký -> Nhấp đúp vào cột `role` và đổi giá trị thành `admin`.
5. Nhấp nút **Save changes** màu xanh ở góc trên.
6. Đăng xuất tài khoản trên web và đăng nhập lại, sau đó truy cập: `http://localhost:3000/admin`.

#### Bước 2: Thực hành các chức năng quản trị
- **Xem bảng điều khiển (Overview):**
  - Xem số liệu thống kê trực tiếp: Tổng doanh thu, Tổng đơn hàng, Tổng sản phẩm và Tổng người dùng đăng ký.
  - Xem biểu đồ doanh thu dạng đường biểu diễn chi tiết trong vòng 30 ngày qua.
  - Kiểm tra bảng cảnh báo sản phẩm sắp hết hàng (tồn kho dưới hoặc bằng 5 sản phẩm).
- **Quản lý đơn hàng:**
  - Nhấp vào mục **Đơn hàng** trên sidebar admin.
  - Sử dụng thanh tìm kiếm để tìm nhanh đơn hàng theo tên khách hàng hoặc mã đơn hàng.
  - Click vào xem chi tiết đơn hàng, thử thay đổi trạng thái đơn hàng (ví dụ: chuyển từ *Đang xử lý* sang *Đã giao hàng* hoặc *Đã hủy*) và xem doanh thu trên dashboard cập nhật tương ứng.
- **Quản lý sản phẩm & tồn kho:**
  - Nhấp vào mục **Sản phẩm**.
  - Xem số lượng tồn kho thực tế hiển thị cạnh mỗi sản phẩm. Hệ thống sẽ tự động dán nhãn màu tùy vào số lượng tồn (Xanh: Còn hàng nhiều, Vàng: Sắp hết hàng, Đỏ: Hết hàng).
  - Nhấp **Thêm sản phẩm mới** để cập nhật sản phẩm của bạn vào hệ thống.
