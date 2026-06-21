import ProductItem from "./ProductItem";
import { fetchProducts } from "@/lib/fetchProducts";
import { getTranslations } from "next-intl/server";

const ProductsSection = async () => {
  const t = await getTranslations("products");
  const products = await fetchProducts();

  return (
    <section className="py-20 bg-white dark:bg-gray-950">
      <div className="section-container">
        <div className="text-center mb-12">
          <p className="text-blue-600 dark:text-blue-400 font-semibold uppercase tracking-widest text-sm mb-2">
            {t("label")}
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white">
            {t("title")}
          </h2>
        </div>

        {products.length === 0 ? (
          <p className="text-center text-gray-500 py-10">{t("noResults")}</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductItem key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductsSection;
