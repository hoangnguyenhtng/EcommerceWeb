import { ProductItem, SectionTitle } from "@/components";
import { getTranslations } from "next-intl/server";
import { searchProductsFromDb } from "@/lib/getProducts";
import { unstable_cache } from "next/cache";

const SearchPage = async ({
  searchParams,
}: {
  searchParams: Promise<{ search?: string }>;
}) => {
  const { search = "" } = await searchParams;
  const t = await getTranslations("search");
  const tProducts = await getTranslations("products");
  const tCommon = await getTranslations("common");

  let products: Product[] = [];
  if (search) {
    const getCachedSearch = unstable_cache(
      async (s: string) => searchProductsFromDb(s),
      [`search-query-${search}`],
      { revalidate: 60, tags: ["search"] }
    );
    products = await getCachedSearch(search);
  }

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen">
      <SectionTitle title={t("title")} path={`${tCommon("home")} | ${t("title")}`} />
      <div className="section-container pb-16">
        {search && (
          <h3 className="text-2xl text-center py-8 font-semibold text-gray-800 dark:text-gray-200">
            {t("showingResults", { query: search })}
          </h3>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.length > 0 ? (
            products.map((product: Product) => (
              <ProductItem key={product.id} product={product} />
            ))
          ) : (
            <h3 className="text-xl mt-5 text-center w-full col-span-full text-gray-500">
              {tProducts("noResults")}
            </h3>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchPage;
