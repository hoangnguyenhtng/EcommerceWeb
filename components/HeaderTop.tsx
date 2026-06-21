"use client";

import { signOut, useSession } from "next-auth/react";
import { Link } from "@/i18n/routing";
import toast from "react-hot-toast";
import { FaHeadphones, FaRegEnvelope, FaRegUser } from "react-icons/fa6";
import { useTranslations } from "next-intl";

const HeaderTop = () => {
  const { data: session } = useSession();
  const tNav = useTranslations("nav");
  const tAuth = useTranslations("auth");

  const handleLogout = () => {
    setTimeout(() => signOut(), 1000);
    toast.success(tAuth("logoutSuccess"));
  };

  return (
    <div className="bg-gray-900 dark:bg-gray-950 text-gray-300 text-sm border-b border-gray-800">
      <div className="section-container flex justify-between items-center h-10 max-lg:h-auto max-lg:py-2 max-lg:flex-col max-lg:gap-2">
        <ul className="flex items-center gap-x-6 max-sm:gap-x-3 text-xs sm:text-sm">
          <li className="flex items-center gap-x-2">
            <FaHeadphones className="text-blue-400" />
            <span>+84 123 456 789</span>
          </li>
          <li className="hidden sm:flex items-center gap-x-2">
            <FaRegEnvelope className="text-blue-400" />
            <span>support@singitronic.com</span>
          </li>
        </ul>

        <ul className="flex items-center gap-x-5 text-xs sm:text-sm font-medium">
          {!session ? (
            <>
              <li>
                <Link href="/login" className="flex items-center gap-x-1.5 hover:text-white transition-colors">
                  <FaRegUser className="text-blue-400" />
                  <span>{tNav("login")}</span>
                </Link>
              </li>
              <li>
                <Link href="/register" className="flex items-center gap-x-1.5 hover:text-white transition-colors">
                  <span>{tNav("register")}</span>
                </Link>
              </li>
            </>
          ) : (
            <>
              <li className="text-gray-400 truncate max-w-[200px]">{session.user?.email}</li>
              <li>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-x-1.5 hover:text-white transition-colors"
                >
                  <FaRegUser className="text-blue-400" />
                  <span>{tNav("logout")}</span>
                </button>
              </li>
            </>
          )}
        </ul>
      </div>
    </div>
  );
};

export default HeaderTop;
