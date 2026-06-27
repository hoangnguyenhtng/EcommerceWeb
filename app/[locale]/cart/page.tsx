"use client";

import { QuantityInputCart, SectionTitle } from "@/components";
import Image from "next/image";
import React from "react";
import { FaCheck, FaXmark, FaBagShopping } from "react-icons/fa6";
import { useProductStore } from "@/app/_zustand/store";
import { Link } from "@/i18n/routing";
import toast from "react-hot-toast";
import { useTranslations } from "next-intl";

const CartPage = () => {
  const t = useTranslations("cart");
  const tNav = useTranslations("nav");
  const { products, removeFromCart, calculateTotals, total } = useProductStore();

  const handleRemoveItem = (id: string) => {
    removeFromCart(id);
    calculateTotals();
    toast.success("Đã xóa sản phẩm khỏi giỏ hàng");
  };

  const shipping = total > 50 ? 0 : total === 0 ? 0 : Math.round(total * 0.05 + 5);
  const grandTotal = total + shipping;

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen">
      <SectionTitle title={t("title")} path={`${tNav("home")} | ${t("title")}`} />

      <div className="section-container pb-16">
        {products.length === 0 ? (
          /* Empty Cart State */
          <div className="flex flex-col items-center justify-center py-24 gap-6">
            <div className="w-24 h-24 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center">
              <FaBagShopping className="text-4xl text-gray-300 dark:text-gray-600" />
            </div>
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-700 dark:text-gray-300 mb-2">
                {t("empty")}
              </h2>
              <p className="text-gray-400 text-sm">
                Hãy thêm sản phẩm vào giỏ để tiếp tục mua sắm
              </p>
            </div>
            <Link href="/shop" className="btn-primary">
              {t("continueShopping")}
            </Link>
          </div>
        ) : (
          <div className="lg:grid lg:grid-cols-12 lg:items-start lg:gap-x-8 pt-8">
            {/* Cart Items */}
            <section className="lg:col-span-7">
              <ul className="divide-y divide-gray-100 dark:divide-gray-800 bg-white dark:bg-gray-900 rounded-2xl shadow-sm overflow-hidden">
                {products.map((product) => (
                  <li key={product.id} className="flex gap-4 p-5 sm:p-6">
                    <div className="flex-shrink-0 w-24 h-24 sm:w-32 sm:h-32 bg-gray-50 dark:bg-gray-800 rounded-xl overflow-hidden">
                      <Image
                        width={128}
                        height={128}
                        src={product?.image ? `/${product.image}` : "/product_placeholder.jpg"}
                        alt={product.title}
                        className="w-full h-full object-contain p-2"
                      />
                    </div>

                    <div className="flex-1 flex flex-col justify-between gap-3 min-w-0">
                      <div className="flex justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="font-semibold text-gray-900 dark:text-white text-sm sm:text-base line-clamp-2">
                            {product.title}
                          </h3>
                          <p className="text-blue-600 dark:text-blue-400 font-bold text-lg mt-1">
                            ${product.price.toFixed(2)}
                          </p>
                        </div>
                        <button
                          onClick={() => handleRemoveItem(product.id)}
                          type="button"
                          className="text-gray-300 hover:text-red-500 transition-colors flex-shrink-0 p-1"
                          title="Xóa"
                        >
                          <FaXmark className="text-lg" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between gap-4 flex-wrap">
                        <QuantityInputCart product={product} />
                        <div className="flex items-center gap-1.5 text-green-600 text-sm">
                          <FaCheck className="text-xs" />
                          <span className="font-medium">Còn hàng</span>
                        </div>
                        <span className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                          Thành tiền:{" "}
                          <span className="text-blue-600 dark:text-blue-400">
                            ${(product.price * product.amount).toFixed(2)}
                          </span>
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-4">
                <Link
                  href="/shop"
                  className="text-sm text-blue-600 hover:text-blue-700 font-semibold flex items-center gap-1"
                >
                  ← {t("continueShopping")}
                </Link>
              </div>
            </section>

            {/* Order Summary */}
            <section className="mt-8 lg:mt-0 lg:col-span-5">
              <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm p-6 sticky top-28">
                <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-6">
                  {t("subtotal")}
                </h2>

                <dl className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <dt className="text-gray-600 dark:text-gray-400">{t("subtotal")}</dt>
                    <dd className="font-semibold text-gray-900 dark:text-white">
                      ${total.toFixed(2)}
                    </dd>
                  </div>
                  <div className="flex justify-between text-sm">
                    <dt className="text-gray-600 dark:text-gray-400">Phí vận chuyển</dt>
                    <dd className={`font-semibold ${shipping === 0 ? "text-green-600" : "text-gray-900 dark:text-white"}`}>
                      {shipping === 0 ? "Miễn phí" : `$${shipping.toFixed(2)}`}
                    </dd>
                  </div>
                  {total > 0 && total < 50 && (
                    <p className="text-xs text-amber-600 bg-amber-50 dark:bg-amber-950/30 px-3 py-2 rounded-lg">
                      💡 Mua thêm ${(50 - total).toFixed(2)} để được miễn phí vận chuyển
                    </p>
                  )}
                  <div className="flex justify-between text-base font-bold pt-3 border-t border-gray-200 dark:border-gray-700">
                    <dt className="text-gray-900 dark:text-white">{t("total")}</dt>
                    <dd className="text-blue-600 dark:text-blue-400 text-xl">
                      ${grandTotal.toFixed(2)}
                    </dd>
                  </div>
                </dl>

                <Link
                  href="/checkout"
                  className="btn-primary w-full mt-6 flex items-center justify-center"
                >
                  {t("checkout")}
                </Link>
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartPage;
