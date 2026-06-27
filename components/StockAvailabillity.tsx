"use client";

import React from "react";
import { FaCheck, FaXmark, FaCircleExclamation } from "react-icons/fa6";
import { useTranslations } from "next-intl";

const StockAvailabillity = ({
  stock,
  inStock,
}: {
  stock: number;
  inStock: number;
}) => {
  const t = useTranslations("product");
  const isLow = inStock > 0 && inStock <= 5;

  return (
    <div className="flex items-center gap-2">
      <span className="text-sm font-medium text-gray-500">Tình trạng:</span>
      {inStock > 0 ? (
        <span
          className={`flex items-center gap-1.5 text-sm font-semibold ${
            isLow ? "text-orange-500" : "text-green-600"
          }`}
        >
          {isLow ? (
            <>
              <FaCircleExclamation className="text-base" />
              {t("inStock")} — Chỉ còn {inStock} sản phẩm!
            </>
          ) : (
            <>
              <FaCheck className="text-base" />
              {t("inStock")} ({inStock})
            </>
          )}
        </span>
      ) : (
        <span className="flex items-center gap-1.5 text-sm font-semibold text-red-500">
          <FaXmark className="text-base" />
          {t("outOfStock")}
        </span>
      )}
    </div>
  );
};

export default StockAvailabillity;