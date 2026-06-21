"use client";

import { Link } from "@/i18n/routing";
import { FaArrowRight } from "react-icons/fa6";
import { useTranslations } from "next-intl";

const IntroducingSection = () => {
  const t = useTranslations("intro");

  return (
    <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-700 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-custom-yellow rounded-full blur-3xl" />
      </div>
      <div className="section-container relative z-10 text-center">
        <p className="text-blue-200 font-semibold uppercase tracking-widest text-sm mb-4">
          {t("label")}
        </p>
        <h2 className="text-4xl md:text-6xl font-extrabold text-white mb-6">
          {t("title")}
          <span className="text-custom-yellow"> {t("titleHighlight")}</span>
        </h2>
        <p className="text-blue-100 text-lg max-w-2xl mx-auto mb-8">{t("description")}</p>
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-600 font-bold rounded-xl hover:bg-custom-yellow hover:text-gray-900 transition-all shadow-lg group"
        >
          {t("shopNow")}
          <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </section>
  );
};

export default IntroducingSection;
