"use client";

import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { FaCircleCheck, FaBagShopping, FaHouse, FaReceipt } from "react-icons/fa6";
import { useEffect } from "react";
import { useProductStore } from "@/app/_zustand/store";

export default function CheckoutSuccessPage() {
  const t = useTranslations("payment");
  const tNav = useTranslations("nav");
  const tCheckout = useTranslations("checkout");
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId");
  const { clearCart } = useProductStore();

  useEffect(() => {
    // Clear cart on success page - handles both COD (already cleared) and gateway payments
    const pendingOrderId = localStorage.getItem("pending_order_id");
    if (pendingOrderId && orderId && pendingOrderId === orderId) {
      clearCart();
      localStorage.removeItem("pending_order_id");
    }
  }, [orderId, clearCart]);

  return (
    <div className="min-h-[70vh] flex items-center justify-center section-container py-20">
      <div className="text-center max-w-lg w-full">
        {/* Animated success icon */}
        <div className="relative inline-flex items-center justify-center mb-8">
          <div className="absolute w-28 h-28 bg-green-100 dark:bg-green-900/30 rounded-full animate-ping opacity-30" />
          <div className="relative w-24 h-24 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
            <FaCircleCheck className="text-5xl text-green-500" />
          </div>
        </div>

        <h1 className="text-3xl font-bold mb-3 text-gray-900 dark:text-white">
          {t("success")}
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mb-6 text-base leading-relaxed">
          Cảm ơn bạn đã mua hàng! Đơn hàng của bạn đang được xử lý và sẽ được giao sớm nhất có thể.
        </p>

        {orderId && (
          <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-5 mb-8 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-center gap-2 text-gray-600 dark:text-gray-300 mb-2">
              <FaReceipt className="text-blue-500" />
              <span className="text-sm font-medium">{tCheckout("orderSummary")}</span>
            </div>
            <p className="text-xs text-gray-400 mb-1">Mã đơn hàng</p>
            <p className="font-mono font-bold text-blue-600 dark:text-blue-400 text-sm break-all">
              #{orderId}
            </p>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/shop"
            className="flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors"
          >
            <FaBagShopping />
            {tNav("shop")}
          </Link>
          <Link
            href="/"
            className="flex items-center justify-center gap-2 px-6 py-3 border-2 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 rounded-xl font-semibold hover:border-blue-300 transition-colors"
          >
            <FaHouse />
            {tNav("home")}
          </Link>
        </div>
      </div>
    </div>
  );
}
