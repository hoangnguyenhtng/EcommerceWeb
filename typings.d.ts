interface Product {
  id: string;
  slug: string;
  title: string;
  price: number;
  rating: number;
  description: string;
  mainImage: string;
  manufacturer: string;
  categoryId: string;
  category: {name: string} | null;
  inStock: number;
  costPrice?: number | null;
  sku?: string | null;
  barcode?: string | null;
  weight?: number | null;
}

interface SingleProductPageProps {
  params: Promise<{
    productSlug: string;
  }>;
}

type ProductInWishlist = {
  id: string;
  title: string;
  price: number;
  image: string;
  slug: string;
  stockAvailabillity: number;
};

interface OtherImages {
  imageID: number;
  productID: number;
  image: string;
}

interface Category {
  id: string;
  name: string;
}

interface User {
  id: string;
  email: string;
  password: string | null;
  role: string;
}

interface Order {
  id: string;
  adress: string;
  apartment: string;
  company: string;
  dateTime: string;
  email: string;
  lastname: string;
  name: string;
  phone: string;
  postalCode: string;
  status: "processing" | "canceled" | "delivered";
  city: string;
  country: string;
  orderNotice: string?;
  total: number;
}

interface SingleProductBtnProps {
  product: Product;
  quantityCount: number;
}


interface Category {
  id: string;
  name: string;
}

interface WishListItem {
  id: string;
  userId: string;
  productId: string;
  product: Product;
}

interface Supplier {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  address?: string;
  contactName?: string;
  notes?: string;
}

interface StockImport {
  id: string;
  code: string;
  supplierId?: string;
  supplier?: Supplier;
  totalCost: number;
  notes?: string;
  status: "pending" | "completed" | "cancelled";
  importedBy?: string;
  importedAt?: string;
  items: StockImportItem[];
  createdAt: string;
}

interface StockImportItem {
  id: string;
  productId: string;
  product?: Product;
  quantity: number;
  costPrice: number;
}

interface StockLog {
  id: string;
  productId: string;
  product?: Product;
  type: "import" | "sale" | "adjustment" | "return";
  quantity: number;
  reference?: string;
  notes?: string;
  createdAt: string;
}

interface DashboardStats {
  totalOrders: number;
  totalRevenue: number;
  totalProducts: number;
  totalUsers: number;
  lowStockCount: number;
}