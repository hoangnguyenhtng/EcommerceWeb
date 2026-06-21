import { getTranslations } from "next-intl/server";

const Incentives = async () => {
  const t = await getTranslations("incentives");

  const items = [
    { key: "freeShipping", icon: "/shipping icon.png" },
    { key: "support", icon: "/support icon.png" },
    { key: "fastCart", icon: "/fast shopping icon.png" },
  ] as const;

  return (
    <section className="py-16 bg-white dark:bg-gray-950 border-y border-gray-100 dark:border-gray-800">
      <div className="section-container">
        <h2 className="text-2xl font-bold text-center mb-10 text-gray-900 dark:text-white">
          {t("title")}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {items.map(({ key, icon }) => (
            <div
              key={key}
              className="flex flex-col items-center text-center p-6 rounded-2xl hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors"
            >
              <div className="p-4 rounded-2xl bg-blue-50 dark:bg-gray-800 mb-4">
                <img src={icon} width={40} height={40} alt={t(key)} />
              </div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                {t(key)}
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                {t(`${key}Desc`)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Incentives;
