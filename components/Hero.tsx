"use client";

import Image from "next/image";
import { Link } from "@/i18n/routing";
import { motion } from "framer-motion";
import { FaArrowRight, FaBolt } from "react-icons/fa6";
import { useTranslations } from "next-intl";

const Hero = () => {
  const t = useTranslations("hero");

  return (
    <section className="relative min-h-[85vh] flex items-center overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl" />
      </div>

      <div className="section-container relative z-10 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="flex flex-col gap-6"
          >
            <span className="inline-flex items-center gap-2 w-fit px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm text-custom-yellow text-sm font-semibold border border-white/20">
              <FaBolt className="text-xs" />
              {t("badge")}
            </span>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight">
              {t("title")}
              <span className="block bg-gradient-to-r from-custom-yellow to-amber-300 bg-clip-text text-transparent">
                {t("titleHighlight")}
              </span>
            </h1>

            <p className="text-lg text-blue-100/80 max-w-lg leading-relaxed">
              {t("description")}
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <Link href="/shop" className="btn-primary gap-2 group">
                {t("shopNow")}
                <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link href="/shop/smart-phones" className="btn-secondary !bg-transparent !text-white !border-white/30 hover:!bg-white/10">
                {t("browseDeals")}
              </Link>
            </div>

            <div className="flex gap-8 pt-4">
              {[
                { value: "10K+", label: t("statsProducts") },
                { value: "50K+", label: t("statsCustomers") },
                { value: "4.9★", label: t("statsRating") },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl font-bold text-white">{stat.value}</p>
                  <p className="text-sm text-blue-200/70">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative flex justify-center"
          >
            <Image
              src="/watch for banner.png"
              width={500}
              height={500}
              alt="Smart watch"
              className="relative w-auto h-auto max-w-md animate-float drop-shadow-2xl"
              priority
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
