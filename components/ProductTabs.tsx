"use client";

import React, { useState } from "react";
import RatingPercentElement from "./RatingPercentElement";
import SingleReview from "./SingleReview";
import { formatCategoryName } from "@/utils/categoryFormating";
import { useTranslations } from "next-intl";
import {
  FaAlignLeft,
  FaCircleInfo,
  FaStar,
  FaTag,
  FaWeightHanging,
  FaBarcode,
  FaIndustry,
  FaLayerGroup,
  FaPalette,
} from "react-icons/fa6";

const ProductTabs = ({ product }: { product: Product }) => {
  const [currentTab, setCurrentTab] = useState<number>(0);
  const t = useTranslations("product");

  const tabs = [
    { label: t("description"), icon: <FaAlignLeft /> },
    { label: t("additionalInfo"), icon: <FaCircleInfo /> },
  ];

  const infoRows = [
    {
      icon: <FaIndustry className="text-blue-500" />,
      label: t("manufacturer"),
      value: product?.manufacturer || "—",
    },
    {
      icon: <FaLayerGroup className="text-purple-500" />,
      label: t("category"),
      value: product?.category?.name
        ? formatCategoryName(product.category.name)
        : t("noCategory"),
    },
    ...(product?.sku
      ? [{ icon: <FaBarcode className="text-gray-500" />, label: t("sku"), value: product.sku }]
      : []),
    ...(product?.weight
      ? [
          {
            icon: <FaWeightHanging className="text-orange-500" />,
            label: t("weight"),
            value: `${product.weight} kg`,
          },
        ]
      : []),
    {
      icon: <FaTag className="text-green-500" />,
      label: t("inStock"),
      value:
        product?.inStock > 0
          ? `${product.inStock} ${t("stockCount").replace("{count}", "").trim()}`
          : t("outOfStock"),
    },
    {
      icon: <FaPalette className="text-pink-500" />,
      label: t("color"),
      value: "Silver, Space Gray, Blue",
    },
  ];

  return (
    <div className="w-full">
      {/* Tab Navigation */}
      <div className="flex border-b border-gray-200 dark:border-gray-700 gap-1">
        {tabs.map((tab, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentTab(idx)}
            className={`flex items-center gap-2 px-5 py-3 text-sm font-semibold rounded-t-lg transition-all duration-200 border-b-2 ${
              currentTab === idx
                ? "border-blue-600 text-blue-600 bg-blue-50 dark:bg-blue-950/30"
                : "border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800"
            }`}
          >
            <span className="text-base">{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="pt-6">
        {/* Description Tab */}
        {currentTab === 0 && (
          <div className="animate-fadeIn">
            {product?.description ? (
              <div className="bg-gray-50 dark:bg-gray-800/50 rounded-2xl p-6 border border-gray-100 dark:border-gray-700">
                <div className="flex items-center gap-2 mb-4">
                  <FaAlignLeft className="text-blue-500 text-lg" />
                  <h3 className="font-bold text-gray-800 dark:text-white text-lg">
                    {t("description")}
                  </h3>
                </div>
                <div className="prose prose-gray dark:prose-invert max-w-none">
                  {product.description.split("\n").map((paragraph, i) =>
                    paragraph.trim() ? (
                      <p
                        key={i}
                        className="text-gray-700 dark:text-gray-300 leading-relaxed mb-3 text-base"
                      >
                        {paragraph}
                      </p>
                    ) : null
                  )}
                </div>
                {/* Key highlights */}
                <div className="mt-6 grid sm:grid-cols-3 gap-4">
                  <div className="flex flex-col items-center p-4 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 text-center">
                    <span className="text-2xl mb-2">🔒</span>
                    <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                      Bảo hành chính hãng
                    </span>
                  </div>
                  <div className="flex flex-col items-center p-4 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 text-center">
                    <span className="text-2xl mb-2">🚚</span>
                    <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                      Giao hàng toàn quốc
                    </span>
                  </div>
                  <div className="flex flex-col items-center p-4 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 text-center">
                    <span className="text-2xl mb-2">↩️</span>
                    <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                      Đổi trả 7 ngày
                    </span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-gray-50 dark:bg-gray-800/50 rounded-2xl p-10 text-center border border-dashed border-gray-200 dark:border-gray-700">
                <FaAlignLeft className="text-4xl text-gray-300 mx-auto mb-3" />
                <p className="text-gray-400 dark:text-gray-500">{t("noDescription")}</p>
              </div>
            )}
          </div>
        )}

        {/* Additional Info Tab */}
        {currentTab === 1 && (
          <div className="animate-fadeIn">
            <div className="bg-gray-50 dark:bg-gray-800/50 rounded-2xl border border-gray-100 dark:border-gray-700 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700 flex items-center gap-2">
                <FaCircleInfo className="text-blue-500 text-lg" />
                <h3 className="font-bold text-gray-800 dark:text-white text-lg">
                  {t("additionalInfo")}
                </h3>
              </div>
              <div className="divide-y divide-gray-100 dark:divide-gray-700">
                {infoRows.map((row, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-4 px-6 py-4 hover:bg-white dark:hover:bg-gray-800 transition-colors"
                  >
                    <div className="w-8 flex justify-center text-lg flex-shrink-0">
                      {row.icon}
                    </div>
                    <span className="text-sm font-semibold text-gray-600 dark:text-gray-400 w-32 flex-shrink-0">
                      {row.label}
                    </span>
                    <span className="text-sm text-gray-800 dark:text-gray-200 font-medium">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductTabs;
