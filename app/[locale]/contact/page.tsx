import { SectionTitle } from "@/components";
import { getTranslations } from "next-intl/server";
import { FaEnvelope, FaHeadphones, FaLocationDot } from "react-icons/fa6";

export default async function ContactPage() {
  const t = await getTranslations("pages");
  const tCommon = await getTranslations("common");

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen">
      <SectionTitle title={t("contactTitle")} path={`${tCommon("home")} | ${t("contactTitle")}`} />
      <div className="section-container pb-16 max-w-3xl">
        <p className="text-lg text-gray-700 dark:text-gray-300 mb-10">{t("contactDesc")}</p>
        <div className="grid gap-6">
          <div className="flex items-start gap-4 p-6 bg-white dark:bg-gray-900 rounded-2xl shadow-sm">
            <FaHeadphones className="text-2xl text-blue-600 mt-1" />
            <div>
              <h3 className="font-bold text-gray-900 dark:text-white mb-1">{t("hotline")}</h3>
              <p className="text-gray-600 dark:text-gray-400">+84 123 456 789</p>
              <p className="text-sm text-gray-500">{t("hours")}</p>
            </div>
          </div>
          <div className="flex items-start gap-4 p-6 bg-white dark:bg-gray-900 rounded-2xl shadow-sm">
            <FaEnvelope className="text-2xl text-blue-600 mt-1" />
            <div>
              <h3 className="font-bold text-gray-900 dark:text-white mb-1">{t("emailLabel")}</h3>
              <p className="text-gray-600 dark:text-gray-400">support@singitronic.com</p>
            </div>
          </div>
          <div className="flex items-start gap-4 p-6 bg-white dark:bg-gray-900 rounded-2xl shadow-sm">
            <FaLocationDot className="text-2xl text-blue-600 mt-1" />
            <div>
              <h3 className="font-bold text-gray-900 dark:text-white mb-1">{t("addressLabel")}</h3>
              <p className="text-gray-600 dark:text-gray-400">{t("addressValue")}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
