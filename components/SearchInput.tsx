"use client";

import { useRouter } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import { useState } from "react";

const SearchInput = () => {
  const t = useTranslations("search");
  const [searchInput, setSearchInput] = useState("");
  const router = useRouter();

  const searchProducts = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!searchInput.trim()) return;
    router.push(`/search?search=${encodeURIComponent(searchInput.trim())}`);
    setSearchInput("");
  };

  return (
    <form className="flex w-full justify-center" onSubmit={searchProducts}>
      <input
        type="text"
        value={searchInput}
        onChange={(e) => setSearchInput(e.target.value)}
        placeholder={t("placeholder")}
        className="bg-gray-50 dark:bg-gray-800 input input-bordered w-[70%] rounded-r-none outline-none max-sm:w-full"
      />
      <button
        type="submit"
        className="btn bg-blue-600 text-white rounded-l-none rounded-r-xl hover:bg-blue-700"
      >
        {t("title")}
      </button>
    </form>
  );
};

export default SearchInput;
