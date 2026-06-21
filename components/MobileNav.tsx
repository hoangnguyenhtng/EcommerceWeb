"use client";

import { useState } from "react";
import { FaBars, FaXmark } from "react-icons/fa6";
import { Link } from "@/i18n/routing";
import { categoryMenuList } from "@/lib/utils";
import { useTranslations } from "next-intl";

const MobileNav = () => {
  const [open, setOpen] = useState(false);
  const tNav = useTranslations("nav");
  const tCat = useTranslations("categories");

  return (
    <>
      <button
        className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
        onClick={() => setOpen(true)}
        aria-label={tNav("menu")}
      >
        <FaBars className="text-xl" />
      </button>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <nav className="absolute right-0 top-0 h-full w-80 max-w-[85vw] bg-white dark:bg-gray-900 shadow-2xl p-6 overflow-y-auto">
            <div className="flex justify-between items-center mb-8">
              <span className="text-lg font-bold text-gray-900 dark:text-white">{tNav("menu")}</span>
              <button
                onClick={() => setOpen(false)}
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
                aria-label="Close"
              >
                <FaXmark className="text-xl" />
              </button>
            </div>

            <div className="space-y-1">
              <Link
                href="/"
                onClick={() => setOpen(false)}
                className="block px-4 py-3 rounded-lg font-medium text-gray-700 dark:text-gray-200 hover:bg-blue-50 dark:hover:bg-gray-800"
              >
                {tNav("home")}
              </Link>
              <Link
                href="/shop"
                onClick={() => setOpen(false)}
                className="block px-4 py-3 rounded-lg font-medium text-gray-700 dark:text-gray-200 hover:bg-blue-50 dark:hover:bg-gray-800"
              >
                {tNav("shop")}
              </Link>
              <Link
                href="/cart"
                onClick={() => setOpen(false)}
                className="block px-4 py-3 rounded-lg font-medium text-gray-700 dark:text-gray-200 hover:bg-blue-50 dark:hover:bg-gray-800"
              >
                {tNav("cart")}
              </Link>
              <Link
                href="/wishlist"
                onClick={() => setOpen(false)}
                className="block px-4 py-3 rounded-lg font-medium text-gray-700 dark:text-gray-200 hover:bg-blue-50 dark:hover:bg-gray-800"
              >
                {tNav("wishlist")}
              </Link>
            </div>

            <div className="mt-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">
                {tNav("categories")}
              </p>
              <div className="space-y-1">
                {categoryMenuList.map((item) => (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block px-4 py-2.5 rounded-lg text-sm text-gray-600 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-gray-800"
                  >
                    {tCat(item.nameKey)}
                  </Link>
                ))}
              </div>
            </div>
          </nav>
        </div>
      )}
    </>
  );
};

export default MobileNav;
