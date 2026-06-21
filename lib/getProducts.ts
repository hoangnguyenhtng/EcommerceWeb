import prisma from "@/utils/db";

type ProductQuery = {
  page?: string;
  sort?: string;
  price?: string;
  rating?: string;
  inStock?: string;
  outOfStock?: string;
  category?: string;
  preset?: string;
  mode?: string;
};

function buildSort(sortBy: string) {
  switch (sortBy) {
    case "titleAsc":
      return { title: "asc" as const };
    case "titleDesc":
      return { title: "desc" as const };
    case "lowPrice":
      return { price: "asc" as const };
    case "highPrice":
      return { price: "desc" as const };
    default:
      return {};
  }
}

function parseQueryString(query: string): ProductQuery {
  const params = new URLSearchParams(query);
  const result: ProductQuery = {};
  params.forEach((value, key) => {
    if (key === "page") result.page = value;
    if (key === "sort") result.sort = value;
    if (key === "preset") result.preset = value;
    if (key === "mode") result.mode = value;
    if (key === "filters[price][$lte]") result.price = value;
    if (key === "filters[rating][$gte]") result.rating = value;
    if (key === "filters[category][$equals]") result.category = value;
    if (key === "filters[inStock][$gte]") result.inStock = "true";
    if (key === "filters[inStock][$lt]") result.outOfStock = "true";
    if (key === "inStock") result.inStock = value;
    if (key === "outOfStock") result.outOfStock = value;
    if (key === "price" && !result.price) result.price = value;
    if (key === "rating" && !result.rating) result.rating = value;
  });
  return result;
}

export async function getProductsFromDb(query = ""): Promise<Product[]> {
  const q = parseQueryString(query);
  const include = { category: { select: { name: true } } };

  if (q.mode === "admin") {
    return prisma.product.findMany({ include });
  }

  if (q.preset === "new") {
    return prisma.product.findMany({
      where: { inStock: { gte: 1 } },
      take: 8,
      orderBy: { title: "desc" },
      include,
    });
  }

  if (q.preset === "bestseller") {
    return prisma.product.findMany({
      where: { rating: { gte: 4 } },
      take: 8,
      orderBy: { rating: "desc" },
      include,
    });
  }

  if (q.preset === "sale") {
    return prisma.product.findMany({
      where: { price: { lte: 50 } },
      take: 8,
      orderBy: { price: "asc" },
      include,
    });
  }

  const page = Number(q.page) || 1;
  const maxPrice = Number(q.price) || 3000;
  const minRating = Number(q.rating) || 0;
  const inStock = q.inStock === "true";
  const outOfStock = q.outOfStock === "true";

  const where: Record<string, unknown> = {
    price: { lte: maxPrice },
    rating: { gte: minRating },
  };

  if (inStock && !outOfStock) {
    where.inStock = { gte: 1 };
  } else if (outOfStock && !inStock) {
    where.inStock = { lt: 1 };
  }

  if (q.category) {
    where.category = { name: { equals: q.category } };
  }

  return prisma.product.findMany({
    where,
    skip: (page - 1) * 10,
    take: 12,
    orderBy: buildSort(q.sort || "defaultSort"),
    include,
  });
}

export async function searchProductsFromDb(search: string): Promise<Product[]> {
  if (!search.trim()) return [];
  return prisma.product.findMany({
    where: {
      OR: [
        { title: { contains: search } },
        { description: { contains: search } },
        { manufacturer: { contains: search } },
      ],
    },
    include: { category: { select: { name: true } } },
  });
}

export async function getProductBySlug(slug: string) {
  return prisma.product.findUnique({
    where: { slug },
    include: { category: true },
  });
}

export async function getProductImages(productId: string) {
  return prisma.image.findMany({
    where: { productID: productId },
  });
}
