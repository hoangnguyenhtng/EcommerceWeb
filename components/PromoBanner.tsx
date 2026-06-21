"use client";

import { useTranslations } from "next-intl";
import { FaTruck, FaTag } from "react-icons/fa6";

const PromoBanner = () => {
  const t = useTranslations("promo");

  return (
    <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 text-white text-center py-2.5 px-4 text-sm font-medium">
      <div className="max-w-screen-2xl mx-auto flex items-center justify-center gap-6 flex-wrap">
        <span className="flex items-center gap-2">
          <FaTruck className="text-custom-yellow" />
          {t("freeShipping")}
        </span>
        <span className="hidden sm:inline text-white/40">|</span>
        <span className="flex items-center gap-2">
          <FaTag className="text-custom-yellow" />
          {t("sale")}
        </span>
      </div>
    </div>
  );
};

export default PromoBanner;
