import { getProductsFromDb } from "@/lib/getProducts";
import { unstable_cache } from "next/cache";

export async function fetchProducts(
  query = "",
  revalidate = 60
): Promise<Product[]> {
  const getCachedProducts = unstable_cache(
    async (q: string) => {
      return getProductsFromDb(q);
    },
    [`products-query-${query}`],
    {
      revalidate: revalidate,
      tags: ["products"],
    }
  );

  return getCachedProducts(query);
}

export function buildProductsQuery(opts: {
  searchParams?: Record<string, string | string[] | undefined>;
  categorySlug?: string;
}) {
  const sp = opts.searchParams ?? {};
  const inStock = sp.inStock === "true";
  const outOfStock = sp.outOfStock === "true";
  const price = sp.price || "3000";
  const rating = sp.rating || "0";
  const sort = sp.sort || "defaultSort";
  const page = sp.page || "1";

  const params = new URLSearchParams();
  params.set("filters[price][$lte]", String(price));
  params.set("filters[rating][$gte]", String(rating));
  params.set("sort", String(sort));
  params.set("page", String(page));

  if (inStock && !outOfStock) {
    params.set("filters[inStock][$gte]", "1");
  } else if (outOfStock && !inStock) {
    params.set("filters[inStock][$lt]", "1");
  } else if (inStock && outOfStock) {
    params.set("filters[inStock][$lte]", "9999");
  }

  if (opts.categorySlug) {
    params.set("filters[category][$equals]", opts.categorySlug);
  }

  return params.toString();
}
