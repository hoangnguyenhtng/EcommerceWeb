# Cẩm Nang Chi Tiết: Cài Đặt & Sử Dụng Hệ Thống Singitronic
*(Dành cho người mới bắt đầu - Hướng dẫn từng bước với hình ảnh mô tả qua văn bản)*

Tài liệu này được biên soạn để giúp một người hoàn toàn chưa biết gì về lập trình có thể cài đặt thành công, thiết lập cơ sở dữ liệu MySQL và vận hành thử nghiệm toàn bộ chức năng trên website bán hàng **Singitronic**.

---

## 📋 THÔNG SỐ PHIÊN BẢN KHUYẾN NGHỊ
Để tránh các lỗi xung đột hệ thống, vui lòng cài đặt chính xác các phiên bản phần mềm dưới đây:

| Phần mềm | Phiên bản yêu cầu | Vai trò trong hệ thống |
| :--- | :--- | :--- |
| **Node.js** | **`v20.18.x`** hoặc **`v22.x`** (LTS) | Môi trường chạy mã nguồn Javascript |
| **npm** | **`v10.x.x`** | Trình quản lý và cài đặt gói thư viện |
| **MySQL Server** | **`v8.0.x`** (Không nên dùng v9.x vì chưa ổn định) | Nơi lưu trữ dữ liệu (sản phẩm, người dùng, đơn hàng) |
| **MySQL Workbench** | Bản mới nhất | Giao diện đồ họa để thao tác với MySQL |

---

## 🛠️ PHẦN 1: HƯỚNG DẪN CÀI ĐẶT CÁC CÔNG CỤ NỀN TẢNG

### 1. Cài đặt Node.js
1. Truy cập: [https://nodejs.org/en/download/prebuilt-installer](https://nodejs.org/en/download/prebuilt-installer)
2. Chọn phiên bản **LTS** (khuyên dùng **20.18.0**).
3. Sau khi tải về file `.msi` (trên Windows) hoặc `.pkg` (trên Mac), nhấp đúp để cài đặt.
4. Bấm **Next** liên tục. Ở bước **Tools for Native Modules**, hãy **tích chọn** ô *"Automatically install the necessary tools..."* để Node.js tự động cấu hình các công cụ bổ trợ.
5. Bấm **Finish** để hoàn tất.

### 2. Cài đặt và Cấu hình chi tiết MySQL (Quan trọng nhất)
1. Truy cập: [https://dev.mysql.com/downloads/installer/](https://dev.mysql.com/downloads/installer/)
2. Tải bản **MySQL Installer Web Community** (dung lượng khoảng 2-5 MB nhưng sẽ tải trực tiếp bản mới nhất lúc cài).
3. Chạy file cài đặt:
   - Tại màn hình **Choosing a Setup Type**: Chọn **Custom** để tự cấu hình.
   - Tại màn hình **Select Products**: Bấm chọn và chuyển các mục sau sang ô bên phải (nhờ nút mũi tên xanh `>`):
     - `MySQL Servers` -> `MySQL Server 8.0` -> Chọn bản mới nhất.
     - `Applications` -> `MySQL Workbench 8.0` -> Chọn bản mới nhất.
   - Bấm **Next** và **Execute** để hệ thống tải về và cài đặt.
4. **Cấu hình thông số MySQL (Type and Networking):**
   - **Config Type**: Chọn **Development Computer** (Máy tính cá nhân).
   - **Connectivity**: Tích chọn **TCP/IP**, mục **Port** để mặc định là **`3306`**.
5. **Cấu hình bảo mật (Authentication Method):**
   - Chọn dòng đầu tiên: **Use Strong Password Encryption for Authentication (Recommended)**.
6. **Đặt mật khẩu quản trị (Accounts and Roles):**
   - Ô **MySQL Root Password**: Nhập mật khẩu quản trị cho tài khoản gốc tên là `root`. 
   - *Mẹo:* Bạn nên đặt mật khẩu đơn giản, dễ nhớ để cấu hình code dễ dàng. Ví dụ: `123456` hoặc `admin123`.
   - Ghi mật khẩu này ra giấy hoặc điện thoại, bạn sẽ không thể tiếp tục nếu quên nó.
7. **Cấu hình khởi động (Windows Service):**
   - Tích chọn **Configure MySQL Server as a Windows Service**.
   - Tên dịch vụ mặc định: `MySQL80`.
   - Tích chọn **Start the MySQL Server at System Startup** (Tự chạy khi bật máy tính).
8. Bấm **Next** -> **Execute** -> Đợi hệ thống tích xanh hết tất cả các dòng -> Bấm **Finish**.

---

## 📂 PHẦN 2: THIẾT LẬP DỰ ÁN & CƠ SỞ DỮ LIỆU

### Bước 1: Tạo cơ sở dữ liệu `singitronic` bằng giao diện Workbench
1. Mở phần mềm **MySQL Workbench** đã cài ở trên.
2. Tại màn hình chính, bạn sẽ thấy một ô vuông tên là **Local Instance MySQL80**. Hãy click vào đó.
3. Điền mật khẩu MySQL bạn đã đặt ở phần trước (Ví dụ: `123456`) rồi chọn **OK**.
4. Trên thanh menu công cụ phía trên, bấm vào biểu tượng hình một **tờ giấy có dấu cộng và chữ SQL** để mở một tab viết lệnh mới.
5. Copy đoạn lệnh này dán vào màn hình soạn thảo:
   ```sql
   CREATE DATABASE singitronic CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
   ```
6. Bấm vào nút có hình **tia sét màu vàng** (nằm bên trái biểu tượng kính lúp) để thực thi.
7. Ở bảng bên trái (Navigator), bấm chuột phải vào khoảng trống chọn **Refresh All**. Bạn sẽ thấy database tên là `singitronic` xuất hiện ở mục **Schemas**.

---

### Bước 2: Cài đặt thư viện code (Dependencies)
1. Tìm thư mục chứa dự án trên máy tính của bạn:
   `D:\Ecommerce Web\Electronics-eCommerce-Shop-With-Admin-Dashboard-NextJS-NodeJS`
2. Nhấp chuột vào thanh hiển thị đường dẫn thư mục ở trên cùng của cửa sổ Windows, xóa sạch đường dẫn đó đi, gõ chữ `cmd` rồi nhấn **Enter**. Màn hình cửa sổ dòng lệnh màu đen sẽ hiện ra.
3. Nhập lệnh sau và nhấn **Enter** để cài đặt các thư viện cho giao diện:
   ```bash
   npm install
   ```
   *(Chờ máy chạy cài đặt. Khi màn hình hiện lại dòng đợi lệnh tiếp theo là thành công)*
4. Tiếp tục nhập lệnh sau để chuyển vào thư mục server và cài đặt hệ thống xử lý:
   ```bash
   cd server
   npm install
   ```
5. Quay trở lại thư mục gốc ban đầu bằng lệnh:
   ```bash
   cd ..
   ```

---

### Bước 3: Cấu hình file liên kết dữ liệu `.env`
1. Tại thư mục gốc của dự án, tìm file có tên `.env.example`.
2. Bấm chuột phải chọn **Rename** -> đổi tên thành `.env` (Xóa chữ `.example` đi).
3. Click đúp chuột vào file `.env` để mở bằng Notepad.
4. Cấu hình lại các dòng sau:
   - Dòng chứa link cơ sở dữ liệu:
     `DATABASE_URL="mysql://root:MAT_KHAU_CUA_BAN@localhost:3306/singitronic"`
     *(Hãy thay thế chữ `MAT_KHAU_CUA_BAN` bằng mật khẩu bạn đã đặt ở Phần 1. Ví dụ nếu mật khẩu của bạn là `123456`, dòng này sẽ thành: `DATABASE_URL="mysql://root:123456@localhost:3306/singitronic"`)*
   - Dòng chứa mã khóa bảo mật:
     `AUTH_SECRET="chuoi_bao_mat_ngau_nhien_tu_ban"`
     *(Bạn có thể gõ bừa một chuỗi chữ cái và số dài khoảng 32 ký tự vào đây để làm khóa mã hóa)*
5. Lưu file lại (`Ctrl + S`).
6. Copy file `.env` vừa lưu này, mở thư mục có tên `server/` ra và dán (Paste) vào đó. (Hệ thống cần 1 file `.env` ở thư mục gốc và 1 file `.env` ở thư mục server).

---

### Bước 4: Chuyển đổi cấu trúc bảng & Nạp dữ liệu sản phẩm mẫu
Trở lại màn hình cửa sổ lệnh màu đen ở Bước 2, gõ lần lượt các lệnh sau:

1. Chuyển đổi cấu trúc bảng vào MySQL:
   ```bash
   npx prisma db push
   npx prisma generate
   ```
   *(Lệnh này giúp tự động tạo ra các bảng như: Product, Category, User, Order... vào database MySQL của bạn mà không cần bạn phải tự viết code SQL tạo bảng)*
2. Đi vào thư mục chứa dữ liệu mẫu và chạy script nạp tự động:
   ```bash
   cd server/utills
   node insertDemoData.js
   cd ../..
   ```
   *(Màn hình sẽ hiển thị: "Demo categories/products inserted successfully!" tức là các sản phẩm điện thoại, laptop mẫu đã được nạp thành công vào hệ thống của bạn)*

---

### Bước 5: Khởi chạy website để sử dụng
Để website chạy được, bạn cần mở **2 màn hình màu đen** chạy cùng một lúc:

*   **Màn hình 1 (Server API):**
    - Mở thư mục `server/` trên máy tính -> gõ `cmd` vào thanh đường dẫn và ấn Enter.
    - Nhập lệnh:
      ```bash
      node app.js
      ```
      *(Khi hiện chữ "Server is running on port 3001" thì để nguyên màn hình này, KHÔNG được tắt đi)*

*   **Màn hình 2 (Giao diện người dùng):**
    - Mở thư mục gốc của dự án -> gõ `cmd` vào thanh đường dẫn và ấn Enter.
    - Nhập lệnh:
      ```bash
      npm run dev
      ```
      *(Khi hiện thông tin "Ready" thì để nguyên màn hình này, KHÔNG được tắt đi)*

Bây giờ, mở trình duyệt Web (Chrome/Edge) và nhập địa chỉ: **[http://localhost:3000](http://localhost:3000)**.

---

## 🎯 PHẦN 3: HƯỚNG DẪN THỰC HÀNH CÁC CHỨC NĂNG CÓ SẴN

Hãy đóng vai trò là khách mua hàng và chủ cửa hàng để trải nghiệm các chức năng tuyệt vời sau:

### 1. Dành cho Khách mua hàng (Giao diện chính)

#### 🌐 Trải nghiệm Đa ngôn ngữ (i18n)
- Ở góc trên cùng bên phải màn hình trang chủ, bạn sẽ thấy nút chọn ngôn ngữ (VI / EN).
- Hãy bấm chọn **EN** để đổi sang Tiếng Anh, hoặc chọn **VI** để quay lại Tiếng Việt.
- **Tính năng đặc biệt:** Bản dịch hoạt động đồng bộ trên toàn trang, từ các mô tả chi tiết của sản phẩm cho đến hóa đơn thanh toán cuối cùng.

#### 📦 Chi tiết sản phẩm & Gợi ý sản phẩm liên quan
- Bấm vào một sản phẩm bất kỳ trên trang chủ để xem chi tiết.
- Bạn sẽ thấy phần **Mô tả chi tiết** được chia làm các Tab mượt mà:
  - Tab *Mô tả*: Viết chi tiết về tính năng sản phẩm.
  - Tab *Thông tin thêm*: Bảng thông số kỹ thuật gọn gàng có các biểu tượng trực quan.
- Kéo xuống dưới cùng: Bạn sẽ thấy phần **"Sản phẩm liên quan"** đề xuất các sản phẩm thuộc cùng danh mục với thiết bị bạn đang xem.

#### ❌ Logic kiểm tra sản phẩm hết hàng (Out of Stock)
- Tìm các sản phẩm có nhãn màu đỏ chữ **"HẾT HÀNG"**.
- Trải nghiệm: Sản phẩm sẽ bị mờ đi. Khi click vào chi tiết, nút **"Thêm vào giỏ hàng"** và **"Mua ngay"** sẽ chuyển sang màu xám và hoàn toàn không thể click. Lượng tồn kho thực tế được kiểm soát chặt chẽ cả trên giao diện lẫn cơ sở dữ liệu.

#### 🛒 Thanh toán thông minh & Bảo vệ giỏ hàng
- Thêm một vài sản phẩm vào giỏ hàng.
- Bấm vào giỏ hàng chọn **Tiến hành thanh toán**.
- Điền các thông tin nhận hàng và chọn phương thức:
  - Nếu chọn **Thanh toán khi nhận hàng (COD)**: Bấm đặt hàng sẽ hoàn tất và giỏ hàng được dọn sạch.
  - Nếu chọn **Stripe / VNPay**: Hệ thống chuyển bạn sang trang cổng thanh toán của bên thứ ba.
  - *Kiểm thử:* Hãy thử bấm nút **Hủy thanh toán / Quay lại** khi đang ở cổng thanh toán Stripe/VNPay. Bạn sẽ thấy giỏ hàng của mình **vẫn được giữ nguyên** để bạn có thể thanh toán lại mà không cần đi nhặt lại từng sản phẩm từ đầu. Giỏ hàng chỉ bị xóa khi ngân hàng báo bạn đã trả tiền thành công.

---

### 2. Dành cho Admin (Quản trị viên)

#### 🔑 Cách tự nâng cấp tài khoản của bạn lên Admin
1. Trên giao diện website, bấm **Đăng ký (Register)** và tạo một tài khoản.
2. Tại thư mục dự án, mở cửa sổ đen gõ lệnh:
   ```bash
   npx prisma studio
   ```
3. Trình duyệt tự mở trang `http://localhost:5555`. Bấm chọn bảng **User**.
4. Tìm đến email bạn vừa đăng ký, nhấp đúp vào cột `role` (đang ghi là `user`) và đổi chữ đó thành `admin`.
5. Bấm nút **Save 1 change** ở thanh công cụ phía trên để áp dụng.
6. Quay lại trang web, đăng xuất tài khoản và đăng nhập lại. Truy cập: **[http://localhost:3000/admin](http://localhost:3000/admin)**.

#### 📊 Quản lý hệ thống trên Dashboard
- **Báo cáo kinh doanh:**
  - Trang chủ admin hiển thị tổng doanh thu từ các đơn hàng đã đặt (không tính các đơn đã bị hủy).
  - Biểu đồ khu vực trực quan hiển thị doanh số bán ra theo từng ngày trong 30 ngày qua.
- **Quản lý kho hàng & Cảnh báo:**
  - Xem tổng số lượng sản phẩm thực tế đang tồn trong kho.
  - Bảng **Cảnh báo kho** ở góc phải sẽ tự động hiển thị danh sách các thiết bị có số lượng tồn kho còn dưới 5 sản phẩm để nhắc nhở chủ cửa hàng nhập thêm.
- **Tìm kiếm và xử lý đơn hàng nhanh:**
  - Vào mục **Đơn hàng** trên thanh menu bên trái.
  - Sử dụng thanh tìm kiếm để tìm nhanh đơn hàng theo tên khách hoặc mã đơn hàng.
  - Bấm **Chi tiết** để xem hóa đơn và thay đổi trạng thái giao hàng.
- **Quản lý sản phẩm:**
  - Vào mục **Sản phẩm** để quản lý danh sách sản phẩm.
  - Trạng thái kho hàng được dán nhãn màu sinh động (Xanh: Còn hàng nhiều, Vàng: Sắp hết, Đỏ: Đã hết sạch).
  - Bấm **Thêm sản phẩm** để tự đăng bán thiết bị mới lên cửa hàng của bạn.
