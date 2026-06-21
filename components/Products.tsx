import ProductItem from "./ProductItem";
import { fetchProducts } from "@/lib/fetchProducts";
import { getTranslations } from "next-intl/server";

const Products = async ({
  slug,
}: {
  slug: {
    params?: { slug?: string[] };
    searchParams?: Record<string, string | string[] | undefined>;
  };
}) => {
  const t = await getTranslations("products");
  const categorySlug = slug?.params?.slug?.[0] ?? "";
  const sp = slug?.searchParams ?? {};

  const params = new URLSearchParams();
  params.set("filters[price][$lte]", String(sp.price || "3000"));
  params.set("filters[rating][$gte]", String(sp.rating || "0"));
  params.set("sort", String(sp.sort || "defaultSort"));
  params.set("page", String(sp.page || "1"));

  const inStock = sp.inStock === "true";
  const outOfStock = sp.outOfStock === "true";

  if (inStock && !outOfStock) {
    params.set("filters[inStock][$gte]", "1");
  } else if (outOfStock && !inStock) {
    params.set("filters[inStock][$lt]", "1");
  }

  if (categorySlug) {
    params.set("filters[category][$equals]", categorySlug);
  }

  const products = await fetchProducts(params.toString());

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.length > 0 ? (
        products.map((product: Product) => (
          <ProductItem key={product.id} product={product} />
        ))
      ) : (
        <p className="text-xl mt-5 text-center w-full col-span-full text-gray-500">
          {t("noResults")}
        </p>
      )}
    </div>
  );
};

export default Products;
