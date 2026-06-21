import { Breadcrumb, Filters, Pagination, Products, SortBy } from "@/components";
import { getTranslations } from "next-intl/server";

const improveCategoryText = (text: string): string => {
  if (text.includes("-")) return text.split("-").join(" ");
  return text;
};

const ShopPage = async ({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; slug?: string[] }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) => {
  const resolvedParams = await params;
  const resolvedSearch = await searchParams;
  const t = await getTranslations("products");

  const categoryName =
    resolvedParams?.slug?.[0]
      ? improveCategoryText(resolvedParams.slug[0])
      : t("allProducts");

  return (
    <div className="text-gray-900 dark:text-gray-100 bg-gray-50 dark:bg-gray-950 min-h-screen">
      <div className="section-container py-8">
        <Breadcrumb />
        <div className="grid grid-cols-[240px_1fr] gap-x-8 max-md:grid-cols-1 max-md:gap-y-5">
          <Filters />
          <div>
            <div className="flex justify-between items-center max-lg:flex-col max-lg:gap-y-4 mb-4">
              <h2 className="text-2xl font-bold uppercase tracking-wide">
                {categoryName}
              </h2>
              <SortBy />
            </div>
            <div className="divider my-4" />
            <Products
              slug={{
                params: resolvedParams,
                searchParams: resolvedSearch,
              }}
            />
            <Pagination />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShopPage;
