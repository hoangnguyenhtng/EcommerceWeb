"use client";

import { useProductStore } from "@/app/_zustand/store";
import React from "react";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { FaBoltLightning } from "react-icons/fa6";

const BuyNowSingleProductBtn = ({
  product,
  quantityCount,
}: SingleProductBtnProps) => {
  const router = useRouter();
  const { addToCart, calculateTotals } = useProductStore();
  const t = useTranslations("product");

  const handleBuyNow = () => {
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
    router.push("/checkout");
  };

  return (
    <button
      onClick={handleBuyNow}
      disabled={!product?.inStock || product.inStock <= 0}
      className="btn w-[200px] text-lg border border-blue-500 hover:border-blue-500 font-normal bg-blue-500 text-white hover:bg-white hover:scale-110 hover:text-blue-500 transition-all uppercase ease-in max-[500px]:w-full disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 justify-center"
    >
      <FaBoltLightning className="text-base" />
      {t("buyNow")}
    </button>
  );
};

export default BuyNowSingleProductBtn;
