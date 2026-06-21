import CategoryItem from "./CategoryItem";
import Image from "next/image";
import { getTranslations } from "next-intl/server";

const categoryItems = [
  { id: 1, nameKey: "smartPhones", src: "/smart phone icon.png", href: "/shop/smart-phones" },
  { id: 2, nameKey: "tablets", src: "/tablet icon.png", href: "/shop/tablets" },
  { id: 3, nameKey: "mouses", src: "/mouse icon.png", href: "/shop/mouses" },
  { id: 4, nameKey: "cameras", src: "/camera icon.png", href: "/shop/cameras" },
  { id: 5, nameKey: "smartWatches", src: "/smart watch.png", href: "/shop/watches" },
  { id: 6, nameKey: "laptops", src: "/laptop icon.png", href: "/shop/laptops" },
  { id: 7, nameKey: "pcs", src: "/pc icon.png", href: "/shop/computers" },
  { id: 8, nameKey: "printers", src: "/printers icon.png", href: "/shop/printers" },
  { id: 9, nameKey: "earbuds", src: "/ear buds icon.png", href: "/shop/earbuds" },
  { id: 10, nameKey: "headphones", src: "/headphone icon.png", href: "/shop/headphones" },
] as const;

const CategoryMenu = async () => {
  const t = await getTranslations("categories");

  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="section-container">
        <div className="text-center mb-12">
          <p className="text-blue-600 dark:text-blue-400 font-semibold uppercase tracking-widest text-sm mb-2">
            {t("label")}
          </p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 dark:text-white">
            {t("title")}
          </h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {categoryItems.map((item) => (
            <CategoryItem title={t(item.nameKey)} key={item.id} href={item.href}>
              <Image src={item.src} width={40} height={40} alt={t(item.nameKey)} />
            </CategoryItem>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryMenu;
