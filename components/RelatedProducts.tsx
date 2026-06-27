"use client";

import React, { useEffect, useState } from "react";
import ProductItem from "./ProductItem";
import { useTranslations } from "next-intl";
import { FaArrowRight } from "react-icons/fa6";
import { Link } from "@/i18n/routing";

interface RelatedProductsProps {
  productId: string;
  categoryName?: string;
}

const RelatedProducts = ({ productId, categoryName }: RelatedProductsProps) => {
  const t = useTranslations("products");
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!productId) return;
    setLoading(true);
    fetch(`/api/products/related/${productId}`)
      .then((res) => res.json())
      .then((data) => {
        setProducts(Array.isArray(data) ? data : []);
      })
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, [productId]);

  if (!loading && products.length === 0) return null;

  return (
    <section className="py-12 border-t border-gray-100 dark:border-gray-800">
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-1">
            {categoryName || t("label")}
          </p>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            {t("relatedProducts")}
          </h2>
        </div>
        <Link
          href="/shop"
          className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700 font-semibold transition-colors"
        >
          {t("viewAll")} <FaArrowRight className="text-xs" />
        </Link>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="card-product animate-pulse"
            >
              <div className="aspect-square bg-gray-200 dark:bg-gray-700 rounded-xl" />
              <div className="p-4 space-y-2">
                <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-3/4" />
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2" />
                <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {products.map((product) => (
            <ProductItem key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
};

export default RelatedProducts;
