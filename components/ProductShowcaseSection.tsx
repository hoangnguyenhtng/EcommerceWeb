import ProductItem from "./ProductItem";
import { fetchProducts } from "@/lib/fetchProducts";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/routing";

type ShowcaseType = "new" | "bestseller" | "sale";

async function ProductShowcaseSection({ type }: { type: ShowcaseType }) {
  const t = await getTranslations("products");
  const products = await fetchProducts(`preset=${type}`);

  const titles: Record<ShowcaseType, string> = {
    new: t("newProducts"),
    bestseller: t("bestSellers"),
    sale: t("saleProducts"),
  };

  if (products.length === 0) return null;

  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-900">
      <div className="section-container">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white">
            {titles[type]}
          </h2>
          <Link
            href="/shop"
            className="text-blue-600 hover:text-blue-700 font-semibold text-sm"
          >
            {t("viewAll")} →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.slice(0, 4).map((product) => (
            <ProductItem key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProductShowcaseSection;
