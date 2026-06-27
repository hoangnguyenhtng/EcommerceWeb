/**
 * Seed dữ liệu tiếng Việt cho Singitronic
 * Chạy: cd server && node utills/seedVietnameseData.js
 */
const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();

const categories = [
  { id: "cat-smart-phones", name: "smart-phones", slug: "smart-phones" },
  { id: "cat-tablets", name: "tablets", slug: "tablets" },
  { id: "cat-laptops", name: "laptops", slug: "laptops" },
  { id: "cat-watches", name: "watches", slug: "watches" },
  { id: "cat-earbuds", name: "earbuds", slug: "earbuds" },
  { id: "cat-headphones", name: "headphones", slug: "headphones" },
  { id: "cat-cameras", name: "cameras", slug: "cameras" },
  { id: "cat-mouses", name: "mouses", slug: "mouses" },
  { id: "cat-computers", name: "computers", slug: "computers" },
  { id: "cat-printers", name: "printers", slug: "printers" },
];

const products = [
  {
    id: "prod-001",
    slug: "samsung-galaxy-s24-ultra",
    title: "Samsung Galaxy S24 Ultra 256GB",
    price: 1199,
    rating: 5,
    description:
      "Điện thoại flagship Samsung với camera 200MP, bút S Pen tích hợp, màn hình Dynamic AMOLED 6.8 inch 120Hz. Chip Snapdragon 8 Gen 3, pin 5000mAh sạc nhanh 45W. Hỗ trợ 5G, kháng nước IP68. Bảo hành chính hãng 12 tháng tại Việt Nam.",
    mainImage: "product1.webp",
    manufacturer: "Samsung",
    categoryId: "cat-smart-phones",
    inStock: 25,
  },
  {
    id: "prod-002",
    slug: "iphone-15-pro-max",
    title: "iPhone 15 Pro Max 256GB",
    price: 1299,
    rating: 5,
    description:
      "iPhone 15 Pro Max với khung titan, chip A17 Pro, camera chính 48MP hỗ trợ zoom quang 5x. Màn hình Super Retina XDR 6.7 inch, cổng USB-C, Action Button. Pin cả ngày, iOS 18. Vỏ titan tự nhiên, bảo hành Apple chính hãng.",
    mainImage: "product2.webp",
    manufacturer: "Apple",
    categoryId: "cat-smart-phones",
    inStock: 18,
  },
  {
    id: "prod-003",
    slug: "ipad-pro-m2-11",
    title: "iPad Pro M2 11 inch WiFi 128GB",
    price: 899,
    rating: 5,
    description:
      "Máy tính bảng cao cấp với chip Apple M2, màn hình Liquid Retina 11 inch ProMotion 120Hz. Hỗ trợ Apple Pencil 2, Magic Keyboard. Lý tưởng cho thiết kế, ghi chú và giải trí. Pin 10 giờ, Face ID, loa 4 kênh.",
    mainImage: "product3.webp",
    manufacturer: "Apple",
    categoryId: "cat-tablets",
    inStock: 12,
  },
  {
    id: "prod-004",
    slug: "samsung-galaxy-tab-s9",
    title: "Samsung Galaxy Tab S9 11 inch",
    price: 749,
    rating: 4,
    description:
      "Tablet Android cao cấp, màn hình AMOLED 11 inch 120Hz, chip Snapdragon 8 Gen 2. Kháng nước IP68, S Pen đi kèm. Pin 8400mAh, 4 loa AKG, DeX mode cho làm việc như laptop.",
    mainImage: "product4.webp",
    manufacturer: "Samsung",
    categoryId: "cat-tablets",
    inStock: 15,
  },
  {
    id: "prod-005",
    slug: "macbook-air-m3",
    title: "MacBook Air M3 13 inch 256GB",
    price: 1099,
    rating: 5,
    description:
      "Laptop siêu mỏng nhẹ với chip Apple M3, RAM 8GB, SSD 256GB. Màn hình Liquid Retina 13.6 inch, pin 18 giờ, không quạt hoạt động êm ái. Hoàn hảo cho sinh viên và dân văn phòng.",
    mainImage: "product5.webp",
    manufacturer: "Apple",
    categoryId: "cat-laptops",
    inStock: 10,
  },
  {
    id: "prod-006",
    slug: "dell-xps-15",
    title: "Dell XPS 15 Intel Core i7 16GB",
    price: 1499,
    rating: 4,
    description:
      "Laptop cao cấp Dell XPS 15, CPU Intel Core i7 thế hệ 13, RAM 16GB DDR5, SSD 512GB NVMe. Màn hình OLED 3.5K 15.6 inch, card RTX 4050. Vỏ nhôm cao cấp, bàn phím backlit, Windows 11.",
    mainImage: "product6.webp",
    manufacturer: "Dell",
    categoryId: "cat-laptops",
    inStock: 8,
  },
  {
    id: "prod-007",
    slug: "apple-watch-series-9",
    title: "Apple Watch Series 9 GPS 45mm",
    price: 429,
    rating: 5,
    description:
      "Đồng hồ thông minh Apple Watch Series 9 với chip S9, màn hình Always-On Retina. Theo dõi sức khỏe, ECG, đo oxy máu, phát hiện té ngã. Chống nước 50m, pin 18 giờ, hỗ trợ eSIM.",
    mainImage: "product7.webp",
    manufacturer: "Apple",
    categoryId: "cat-watches",
    inStock: 30,
  },
  {
    id: "prod-008",
    slug: "samsung-galaxy-watch-6",
    title: "Samsung Galaxy Watch 6 44mm",
    price: 299,
    rating: 4,
    description:
      "Smartwatch Wear OS với theo dõi giấc ngủ, stress, SpO2. Màn hình Super AMOLED 1.5 inch, kháng nước 5ATM. Pin 2 ngày, tích hợp Google Assistant, đồng bộ Samsung Health.",
    mainImage: "product8.webp",
    manufacturer: "Samsung",
    categoryId: "cat-watches",
    inStock: 22,
  },
  {
    id: "prod-009",
    slug: "airpods-pro-2",
    title: "Apple AirPods Pro 2 (USB-C)",
    price: 249,
    rating: 5,
    description:
      "Tai nghe true wireless cao cấp với chống ồn chủ động Adaptive Audio, chip H2, âm thanh không gian cá nhân hóa. Chống nước IP54, sạc MagSafe và USB-C, thời lượng 6 giờ.",
    mainImage: "product9.webp",
    manufacturer: "Apple",
    categoryId: "cat-earbuds",
    inStock: 40,
  },
  {
    id: "prod-010",
    slug: "samsung-galaxy-buds3-pro",
    title: "Samsung Galaxy Buds3 Pro",
    price: 199,
    rating: 4,
    description:
      "Tai nghe không dây với thiết kế cánh bướm, ANC thông minh, âm thanh 360. Driver 10mm + 5.3mm, chống nước IP57. Pin 7 giờ (ANC bật), sạc không dây, tích hợp Bixby.",
    mainImage: "product10.webp",
    manufacturer: "Samsung",
    categoryId: "cat-earbuds",
    inStock: 35,
  },
  {
    id: "prod-011",
    slug: "sony-wh-1000xm5",
    title: "Sony WH-1000XM5",
    price: 349,
    rating: 5,
    description:
      "Tai nghe chụp tai chống ồn hàng đầu với 8 micro, chip V1 + QN1. Pin 30 giờ, sạc nhanh 3 phút dùng 3 giờ. Gập gọn, đệm tai êm ái, LDAC Hi-Res Audio, đa điểm kết nối.",
    mainImage: "product11.webp",
    manufacturer: "Sony",
    categoryId: "cat-headphones",
    inStock: 20,
  },
  {
    id: "prod-012",
    slug: "canon-eos-r50",
    title: "Máy ảnh Canon EOS R50 Kit 18-45mm",
    price: 799,
    rating: 4,
    description:
      "Máy ảnh mirrorless APS-C 24.2MP, quay video 4K 60fps, lấy nét Dual Pixel CMOS AF II. Màn hình xoay 180°, chụp liên tục 15fps. Nhẹ 375g, lý tưởng cho vlog và du lịch.",
    mainImage: "product12.webp",
    manufacturer: "Canon",
    categoryId: "cat-cameras",
    inStock: 7,
  },
  {
    id: "prod-013",
    slug: "logitech-mx-master-3s",
    title: "Chuột Logitech MX Master 3S",
    price: 99,
    rating: 5,
    description:
      "Chuột không dây cao cấp cho dân văn phòng, cảm biến 8000 DPI, cuộn MagSpeed siêu êm. Kết nối Bluetooth/USB, pin 70 ngày, nút tùy chỉnh, tương thích Windows/Mac.",
    mainImage: "product1.webp",
    manufacturer: "Logitech",
    categoryId: "cat-mouses",
    inStock: 50,
  },
  {
    id: "prod-014",
    slug: "dell-optiplex-tower",
    title: "PC Dell OptiPlex Tower i5 16GB 512GB SSD",
    price: 699,
    rating: 4,
    description:
      "Máy tính để bàn văn phòng Intel Core i5-13500, RAM 16GB DDR4, SSD 512GB NVMe. Windows 11 Pro, cổng USB-C, DisplayPort, HDMI. Bảo hành 3 năm tại nhà.",
    mainImage: "product2.webp",
    manufacturer: "Dell",
    categoryId: "cat-computers",
    inStock: 6,
  },
  {
    id: "prod-015",
    slug: "hp-laserjet-pro-m404",
    title: "Máy in HP LaserJet Pro M404dn",
    price: 289,
    rating: 4,
    description:
      "Máy in laser đen trắng tốc độ 38 trang/phút, in 2 mặt tự động, kết nối Ethernet/USB. Khay giấy 250 tươi, hộp mực 3100 trang. Tiết kiệm điện, phù hợp văn phòng nhỏ.",
    mainImage: "product3.webp",
    manufacturer: "HP",
    categoryId: "cat-printers",
    inStock: 14,
  },
  {
    id: "prod-016",
    slug: "xiaomi-redmi-note-13-pro",
    title: "Xiaomi Redmi Note 13 Pro 5G",
    price: 299,
    rating: 4,
    description:
      "Smartphone tầm trung với camera 200MP OIS, màn AMOLED 6.67 inch 120Hz, sạc nhanh 67W. Chip Snapdragon 7s Gen 2, pin 5100mAh, kháng nước IP54. Giá tốt, hiệu năng ổn định.",
    mainImage: "product4.webp",
    manufacturer: "Xiaomi",
    categoryId: "cat-smart-phones",
    inStock: 45,
  },
  {
    id: "prod-017",
    slug: "asus-rog-zephyrus-g14",
    title: "Laptop Gaming ASUS ROG Zephyrus G14",
    price: 1599,
    rating: 5,
    description:
      "Laptop gaming mỏng nhẹ AMD Ryzen 9 7940HS, RTX 4060 8GB, RAM 16GB, SSD 1TB. Màn hình 14 inch QHD 165Hz, AniMe Matrix LED, pin 76Wh. Tản nhiệt ROG Intelligent Cooling.",
    mainImage: "product5.webp",
    manufacturer: "ASUS",
    categoryId: "cat-laptops",
    inStock: 5,
  },
  {
    id: "prod-018",
    slug: "jbl-flip-6",
    title: "Loa Bluetooth JBL Flip 6",
    price: 129,
    rating: 4,
    description:
      "Loa di động chống nước IP67, công suất 30W, âm thanh JBL Pro Sound. Pin 12 giờ, PartyBoost ghép nhiều loa, USB-C sạc nhanh. Thiết kế đứng/ngang linh hoạt.",
    mainImage: "product6.webp",
    manufacturer: "JBL",
    categoryId: "cat-headphones",
    inStock: 28,
  },
];

async function clearData() {
  await prisma.wishlist.deleteMany();
  await prisma.customer_order_product.deleteMany();
  await prisma.customer_order.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  console.log("✓ Đã xóa dữ liệu cũ");
}

async function seedCategories() {
  for (const cat of categories) {
    await prisma.category.create({ data: cat });
  }
  console.log(`✓ Đã thêm ${categories.length} danh mục`);
}

async function seedProducts() {
  for (const product of products) {
    await prisma.product.create({ data: product });
  }
  console.log(`✓ Đã thêm ${products.length} sản phẩm tiếng Việt`);
}

async function seedAdmin() {
  const email = "admin@singitronic.com";
  const password = await bcrypt.hash("Admin@123", 10);

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    await prisma.user.update({
      where: { email },
      data: { role: "admin", password },
    });
    console.log("✓ Đã cập nhật tài khoản admin");
  } else {
    await prisma.user.create({
      data: {
        id: "admin-user-001",
        email,
        password,
        role: "admin",
      },
    });
    console.log("✓ Đã tạo tài khoản admin");
  }
  console.log("  Email: admin@singitronic.com");
  console.log("  Mật khẩu: Admin@123");
}

async function main() {
  console.log("Đang seed dữ liệu tiếng Việt...\n");
  await clearData();
  await seedCategories();
  await seedProducts();
  await seedAdmin();
  console.log("\nHoàn tất! Khởi động lại server và truy cập /shop");
}

main()
  .catch((e) => {
    console.error("Lỗi seed:", e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
