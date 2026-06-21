"use client";

import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { FaCircleCheck } from "react-icons/fa6";

export default function CheckoutSuccessPage() {
  const t = useTranslations("payment");
  const tNav = useTranslations("nav");
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId");

  return (
    <div className="min-h-[60vh] flex items-center justify-center section-container py-20">
      <div className="text-center max-w-md">
        <FaCircleCheck className="text-6xl text-green-500 mx-auto mb-6" />
        <h1 className="text-3xl font-bold mb-4">{t("success")}</h1>
        {orderId && (
          <p className="text-gray-500 mb-8">
            Order ID: <span className="font-mono font-semibold">{orderId}</span>
          </p>
        )}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/shop" className="btn-primary">
            {tNav("shop")}
          </Link>
          <Link href="/" className="btn-secondary">
            {tNav("home")}
          </Link>
        </div>
      </div>
    </div>
  );
}
