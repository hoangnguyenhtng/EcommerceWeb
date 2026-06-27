"use client";

import Image from "next/image";
import { Link } from "@/i18n/routing";
import ProductItemRating from "./ProductItemRating";
import { FaCartShopping } from "react-icons/fa6";
import { useTranslations } from "next-intl";

const ProductItem = ({
  product,
  color = "dark",
}: {
  product: Product;
  color?: "dark" | "light";
}) => {
  const t = useTranslations("products");
  const isLight = color === "light";
  const isTopRated = product.rating >= 4;
  const isLowStock = product.inStock > 0 && product.inStock <= 5;
  const isOutOfStock = product.inStock === 0;

  return (
    <div className="card-product group">
      <div className="relative overflow-hidden bg-gray-50 dark:bg-gray-800 aspect-square">
        {isTopRated && !isOutOfStock && (
          <span className="absolute top-3 left-3 z-10 px-2.5 py-1 text-xs font-bold bg-blue-600 text-white rounded-full">
            {t("topRated")}
          </span>
        )}
        {isLowStock && (
          <span className="absolute top-3 right-3 z-10 px-2.5 py-1 text-xs font-bold bg-orange-500 text-white rounded-full">
            {t("lowStock")}
          </span>
        )}
        {isOutOfStock && (
          <span className="absolute top-3 right-3 z-10 px-2.5 py-1 text-xs font-bold bg-red-600 text-white rounded-full">
            {t("outOfStock")}
          </span>
        )}
        <Link href={`/product/${product.slug}`}>
          <Image
            src={product.mainImage ? `/${product.mainImage}` : "/product_placeholder.jpg"}
            width={400}
            height={400}
            alt={product.title}
            className={`w-full h-full object-contain p-6 group-hover:scale-105 transition-transform duration-500 ${
              isOutOfStock ? "opacity-60 grayscale" : ""
            }`}
          />
        </Link>
        {isOutOfStock && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/10 pointer-events-none">
            <div className="bg-white/90 dark:bg-gray-900/90 text-red-600 dark:text-red-400 font-bold text-sm px-4 py-2 rounded-full border border-red-200 dark:border-red-800">
              {t("outOfStock")}
            </div>
          </div>
        )}
      </div>
      <div className="p-5">
        <ProductItemRating productRating={product.rating} />
        <Link href={`/product/${product.slug}`}>
          <h3
            className={`mt-2 font-semibold text-base line-clamp-2 group-hover:text-blue-600 transition-colors ${
              isLight ? "text-white" : "text-gray-900 dark:text-white"
            }`}
          >
            {product.title}
          </h3>
        </Link>
        <p
          className={`mt-1 text-xl font-bold ${
            isLight ? "text-custom-yellow" : "text-blue-600 dark:text-blue-400"
          }`}
        >
          ${product.price}
        </p>
        <Link
          href={`/product/${product.slug}`}
          className={`mt-4 flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-sm font-semibold transition-colors ${
            isOutOfStock
              ? "bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400 cursor-not-allowed"
              : "bg-blue-600 text-white hover:bg-blue-700"
          }`}
        >
          <FaCartShopping className="text-sm" />
          {isOutOfStock ? t("outOfStock") : t("viewProduct")}
        </Link>
      </div>
    </div>
  );
};

export default ProductItem;
