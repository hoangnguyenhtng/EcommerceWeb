"use client";

import { useSortStore } from "@/app/_zustand/sortStore";
import { useTranslations } from "next-intl";

const SortBy = () => {
  const t = useTranslations("sort");
  const { sortBy, changeSortBy } = useSortStore();

  return (
    <div className="flex items-center gap-x-5 max-lg:flex-col max-lg:w-full max-lg:items-start">
      <h3 className="text-xl font-semibold">{t("label")}:</h3>
      <select
        value={sortBy}
        onChange={(e) => changeSortBy(e.target.value)}
        className="select border-gray-300 py-2 px-3 border-2 select-bordered w-48 focus:outline-none max-lg:w-full bg-white dark:bg-gray-800"
      >
        <option value="defaultSort">{t("default")}</option>
        <option value="titleAsc">{t("titleAsc")}</option>
        <option value="titleDesc">{t("titleDesc")}</option>
        <option value="lowPrice">{t("priceLow")}</option>
        <option value="highPrice">{t("priceHigh")}</option>
      </select>
    </div>
  );
};

export default SortBy;
