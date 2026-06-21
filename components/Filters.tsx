"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import { useSortStore } from "@/app/_zustand/sortStore";
import { usePaginationStore } from "@/app/_zustand/paginationStore";

const Filters = () => {
  const t = useTranslations("filters");
  const pathname = usePathname();
  const router = useRouter();
  const { page } = usePaginationStore();
  const { sortBy } = useSortStore();
  const skipInitialSync = useRef(true);

  const [filters, setFilters] = useState({
    inStock: false,
    outOfStock: false,
    price: 3000,
    rating: 0,
  });

  useEffect(() => {
    if (skipInitialSync.current) {
      skipInitialSync.current = false;
      return;
    }

    const params = new URLSearchParams();
    params.set("outOfStock", String(filters.outOfStock));
    params.set("inStock", String(filters.inStock));
    params.set("rating", String(filters.rating));
    params.set("price", String(filters.price));
    params.set("sort", sortBy);
    params.set("page", String(page));
    router.replace(`${pathname}?${params.toString()}`);
  }, [filters, sortBy, page, pathname, router]);

  return (
    <div>
      <h3 className="text-2xl mb-2 font-bold">{t("title")}</h3>
      <div className="divider" />
      <div className="flex flex-col gap-y-1">
        <h3 className="text-lg mb-2 font-semibold">{t("availability")}</h3>
        <label className="cursor-pointer flex items-center gap-2 mb-2">
          <input
            type="checkbox"
            checked={filters.inStock}
            onChange={() => setFilters((f) => ({ ...f, inStock: !f.inStock }))}
            className="checkbox"
          />
          <span>{t("inStock")}</span>
        </label>
        <label className="cursor-pointer flex items-center gap-2">
          <input
            type="checkbox"
            checked={filters.outOfStock}
            onChange={() => setFilters((f) => ({ ...f, outOfStock: !f.outOfStock }))}
            className="checkbox"
          />
          <span>{t("outOfStock")}</span>
        </label>
      </div>
      <div className="divider" />
      <div>
        <h3 className="text-lg mb-2 font-semibold">{t("price")}</h3>
        <input
          type="range"
          min={0}
          max={3000}
          step={10}
          value={filters.price}
          className="range w-full"
          onChange={(e) => setFilters((f) => ({ ...f, price: Number(e.target.value) }))}
        />
        <span className="text-sm text-gray-600">{t("maxPrice", { price: filters.price })}</span>
      </div>
      <div className="divider" />
      <div>
        <h3 className="text-lg mb-2 font-semibold">{t("minRating")}</h3>
        <input
          type="range"
          min={0}
          max={5}
          step={1}
          value={filters.rating}
          className="range range-info w-full"
          onChange={(e) => setFilters((f) => ({ ...f, rating: Number(e.target.value) }))}
        />
      </div>
    </div>
  );
};

export default Filters;
