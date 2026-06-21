"use client";

import { FormEvent, useState } from "react";
import toast from "react-hot-toast";
import { useTranslations } from "next-intl";

const Newsletter = () => {
  const t = useTranslations("newsletter");
  const [email, setEmail] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email) return;
    toast.success(t("success"));
    setEmail("");
  };

  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 to-blue-900">
      <div className="section-container">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            {t("title")}
          </h2>
          <p className="text-blue-200 mb-8">{t("description")}</p>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t("placeholder")}
              required
              className="flex-1 px-5 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-blue-200/60 focus:outline-none focus:ring-2 focus:ring-custom-yellow"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-custom-yellow text-gray-900 font-bold rounded-xl hover:bg-amber-300 transition-colors whitespace-nowrap"
            >
              {t("subscribe")}
            </button>
          </form>

          <p className="mt-4 text-xs text-blue-300/60">{t("privacy")}</p>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
