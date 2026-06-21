import { SectionTitle } from "@/components";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/routing";

export default async function AboutPage() {
  const t = await getTranslations("pages");
  const tCommon = await getTranslations("common");

  const bullets = ["aboutBullet1", "aboutBullet2", "aboutBullet3", "aboutBullet4"] as const;

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen">
      <SectionTitle title={t("aboutTitle")} path={`${tCommon("home")} | ${t("aboutTitle")}`} />
      <div className="section-container pb-16 max-w-3xl">
        <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed mb-8">
          {t("aboutDesc")}
        </p>
        <ul className="space-y-3 text-gray-600 dark:text-gray-400">
          {bullets.map((key) => (
            <li key={key}>✓ {t(key)}</li>
          ))}
        </ul>
        <Link
          href="/shop"
          className="inline-block mt-8 px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-colors"
        >
          {t("shopNow")} →
        </Link>
      </div>
    </div>
  );
}
