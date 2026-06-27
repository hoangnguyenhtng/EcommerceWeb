"use client";

import React from "react";
import { useProductStore } from "@/app/_zustand/store";
import toast from "react-hot-toast";
import { useTranslations } from "next-intl";
import { FaCartShopping } from "react-icons/fa6";

const AddToCartSingleProductBtn = ({ product, quantityCount }: SingleProductBtnProps) => {
  const { addToCart, calculateTotals } = useProductStore();
  const t = useTranslations("product");

  const handleAddToCart = () => {
    // Guard: do not add out-of-stock products
    if (!product?.inStock || product.inStock <= 0) {
      toast.error(t("outOfStockMsg"));
      return;
    }

    addToCart({
      id: product?.id.toString(),
      title: product?.title,
      price: product?.price,
      image: product?.mainImage,
      amount: quantityCount,
      inStock: product?.inStock,
    });
    calculateTotals();
    toast.success(t("addedToCart"));
  };

  return (
    <button
      onClick={handleAddToCart}
      disabled={!product?.inStock || product.inStock <= 0}
      className="btn w-[200px] text-lg border border-gray-300 font-normal bg-white text-blue-500 hover:bg-blue-500 hover:text-white hover:border-blue-500 hover:scale-110 transition-all uppercase ease-in max-[500px]:w-full disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 justify-center"
    >
      <FaCartShopping className="text-base" />
      {t("addToCart")}
    </button>
  );
};

export default AddToCartSingleProductBtn;
