"use client";

import { SectionTitle } from "@/components";
import { useProductStore } from "@/app/_zustand/store";
import Image from "next/image";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "@/i18n/routing";
import {
  isValidEmailAddressFormat,
  isValidNameOrLastname,
} from "@/lib/utils";

type PaymentMethod = "cod" | "stripe" | "vnpay";

const CheckoutPage = () => {
  const t = useTranslations("checkout");
  const locale = useLocale();
  const router = useRouter();
  const { products, total, clearCart } = useProductStore();

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("cod");
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    lastname: "",
    phone: "",
    email: "",
    company: "",
    adress: "",
    apartment: "",
    city: "",
    country: "",
    postalCode: "",
    orderNotice: "",
  });

  useEffect(() => {
    if (products.length === 0) {
      toast.error(t("emptyCart"));
    }
  }, [products.length, t]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const validate = () => {
    const required = [
      "name",
      "lastname",
      "phone",
      "email",
      "company",
      "adress",
      "apartment",
      "city",
      "country",
      "postalCode",
    ] as const;

    for (const field of required) {
      if (!form[field]?.trim()) {
        toast.error(t("fillAllFields"));
        return false;
      }
    }

    if (!isValidNameOrLastname(form.name) || !isValidNameOrLastname(form.lastname)) {
      toast.error(t("invalidName"));
      return false;
    }

    if (!isValidEmailAddressFormat(form.email)) {
      toast.error(t("invalidEmail"));
      return false;
    }

    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (products.length === 0) {
      toast.error(t("emptyCart"));
      return;
    }
    if (!validate()) return;

    setLoading(true);
    try {
      const res = await fetch("/api/checkout/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          shipping: form,
          products: products.map((p) => ({
            id: p.id,
            quantity: p.amount,
            price: p.price,
            title: p.title,
          })),
          paymentMethod,
          locale,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        toast.error(data.error || t("fillAllFields"));
        return;
      }

      // For payment gateways (Stripe/VNPay), save pending clear flag
      // Cart is cleared ONLY on success page to avoid losing cart if payment fails
      if (data.redirectUrl) {
        // Save orderId so success page can clear cart
        if (typeof window !== "undefined") {
          localStorage.setItem("pending_order_id", data.orderId);
        }
        toast.success(t("redirecting"));
        window.location.href = data.redirectUrl;
        return;
      }

      // COD: clear cart immediately since order is confirmed
      clearCart();
      toast.success(t("orderSuccess"));
      router.push(`/checkout/success?orderId=${data.orderId}`);
    } catch {
      toast.error(t("fillAllFields"));
    } finally {
      setLoading(false);
    }
  };

  const shipping = total > 50 ? 0 : Math.round(total * 0.05 + 5);
  const grandTotal = total + shipping;

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen py-10">
      <SectionTitle title={t("title")} path={t("path")} />

      <form onSubmit={handleSubmit} className="section-container pb-16">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <section className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-card">
              <h3 className="text-lg font-bold mb-4">{t("contactInfo")}</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {(
                  [
                    ["name", t("name")],
                    ["lastname", t("lastname")],
                    ["phone", t("phone")],
                    ["email", t("email"), "email"],
                  ] as const
                ).map(([name, label, type = "text"]) => (
                  <div key={name} className={name === "email" ? "sm:col-span-2" : ""}>
                    <label className="block text-sm font-medium mb-1">{label}</label>
                    <input
                      name={name}
                      type={type}
                      value={form[name]}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 outline-none"
                      required
                    />
                  </div>
                ))}
              </div>
            </section>

            <section className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-card">
              <h3 className="text-lg font-bold mb-4">{t("shippingAddress")}</h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {(
                  [
                    ["company", t("company")],
                    ["adress", t("address")],
                    ["apartment", t("apartment")],
                    ["city", t("city")],
                    ["country", t("country")],
                    ["postalCode", t("postalCode")],
                  ] as const
                ).map(([name, label]) => (
                  <div key={name}>
                    <label className="block text-sm font-medium mb-1">{label}</label>
                    <input
                      name={name}
                      value={form[name]}
                      onChange={handleChange}
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 outline-none"
                      required
                    />
                  </div>
                ))}
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium mb-1">{t("orderNotice")}</label>
                  <textarea
                    name="orderNotice"
                    value={form.orderNotice}
                    onChange={handleChange}
                    rows={2}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
              </div>
            </section>

            <section className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-card">
              <h3 className="text-lg font-bold mb-4">{t("paymentMethod")}</h3>
              <div className="space-y-3">
                {(
                  [
                    ["cod", t("cod"), "💵"],
                    ["stripe", t("stripe"), "💳"],
                    ["vnpay", t("vnpay"), "🏦"],
                  ] as const
                ).map(([value, label, icon]) => (
                  <label
                    key={value}
                    className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-colors ${
                      paymentMethod === value
                        ? "border-blue-600 bg-blue-50 dark:bg-blue-950/30"
                        : "border-gray-200 dark:border-gray-700 hover:border-blue-300"
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={value}
                      checked={paymentMethod === value}
                      onChange={() => setPaymentMethod(value)}
                      className="radio radio-primary"
                    />
                    <span className="text-xl">{icon}</span>
                    <span className="font-medium">{label}</span>
                  </label>
                ))}
              </div>
            </section>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-card sticky top-28">
              <h3 className="text-lg font-bold mb-4">{t("orderSummary")}</h3>
              <div className="space-y-4 max-h-64 overflow-y-auto">
                {products.map((item) => (
                  <div key={item.id} className="flex gap-3">
                    <Image
                      src={item.image ? `/${item.image}` : "/product_placeholder.jpg"}
                      width={60}
                      height={60}
                      alt={item.title}
                      className="rounded-lg object-contain bg-gray-50"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{item.title}</p>
                      <p className="text-sm text-gray-500">
                        x{item.amount} · ${item.price.toFixed(2)}
                      </p>
                    </div>
                    <p className="text-sm font-bold text-blue-600">
                      ${(item.amount * item.price).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="divider my-4" />
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>{t("subtotal")}</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>{t("shipping")}</span>
                  <span className={shipping === 0 ? "text-green-600 font-semibold" : ""}>
                    {shipping === 0 ? "Miễn phí" : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between font-bold text-lg pt-2 border-t border-gray-200 dark:border-gray-700">
                  <span>{t("total")}</span>
                  <span className="text-blue-600">${grandTotal.toFixed(2)}</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading || products.length === 0}
                className="btn-primary w-full mt-6 disabled:opacity-50"
              >
                {loading ? t("redirecting") : t("payNow")}
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default CheckoutPage;
