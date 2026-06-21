"use client";

import { usePathname, Link } from "@/i18n/routing";
import React, { useEffect, useState } from "react";
import HeaderTop from "./HeaderTop";
import Image from "next/image";
import SearchInput from "./SearchInput";
import { FaBell } from "react-icons/fa6";
import CartElement from "./CartElement";
import HeartElement from "./HeartElement";
import { signOut, useSession } from "next-auth/react";
import toast from "react-hot-toast";
import { useWishlistStore } from "@/app/_zustand/wishlistStore";
import ThemeToggle from "./ThemeToggle";
import MobileNav from "./MobileNav";
import PromoBanner from "./PromoBanner";
import LanguageSwitcher from "./LanguageSwitcher";
import { apiUrl } from "@/lib/api";
import { useTranslations } from "next-intl";

const Header = () => {
  const { data: session } = useSession();
  const pathname = usePathname();
  const t = useTranslations("auth");
  const { setWishlist, wishQuantity } = useWishlistStore();
  const [scrolled, setScrolled] = useState(false);
  const isAdmin = pathname.startsWith("/admin");

  const handleLogout = () => {
    setTimeout(() => signOut(), 1000);
    toast.success(t("logoutSuccess"));
  };

  const getWishlistByUserId = async (id: string) => {
    const response = await fetch(apiUrl(`/api/wishlist/${id}`), {
      cache: "no-store",
    });
    const wishlist = await response.json();
    const productArray: ProductInWishlist[] = wishlist.map((item: WishListItem) => ({
      id: item?.product?.id,
      title: item?.product?.title,
      price: item?.product?.price,
      image: item?.product?.mainImage,
      slug: item?.product?.slug,
      stockAvailabillity: item?.product?.inStock,
    }));
    setWishlist(productArray);
  };

  const getUserByEmail = async () => {
    if (session?.user?.email) {
      fetch(apiUrl(`/api/users/email/${session.user.email}`), {
        cache: "no-store",
      })
        .then((response) => response.json())
        .then((data) => getWishlistByUserId(data?.id));
    }
  };

  useEffect(() => {
    getUserByEmail();
  }, [session?.user?.email]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 dark:bg-gray-950/95 backdrop-blur-md shadow-sm"
          : "bg-white dark:bg-gray-950"
      }`}
    >
      {!isAdmin && <PromoBanner />}
      <HeaderTop />

      {!isAdmin && (
        <div className="section-container">
          <div className="flex items-center justify-between h-20 lg:h-24 gap-4">
            <div className="flex items-center gap-3">
              <MobileNav />
              <Link href="/" className="flex-shrink-0">
                <Image
                  src="/logo v1 svg.svg"
                  width={200}
                  height={60}
                  alt="Singitronic logo"
                  className="h-10 w-auto dark:brightness-0 dark:invert"
                />
              </Link>
            </div>

            <div className="hidden lg:block flex-1 max-w-xl mx-8">
              <SearchInput />
            </div>

            <div className="flex items-center gap-3 sm:gap-5">
              <LanguageSwitcher />
              <ThemeToggle />
              <HeartElement wishQuantity={wishQuantity} />
              <CartElement />
            </div>
          </div>

          <div className="lg:hidden pb-4">
            <SearchInput />
          </div>
        </div>
      )}

      {isAdmin && (
        <div className="section-container flex justify-between h-20 items-center">
          <Link href="/">
            <Image
              src="/logo v1.png"
              width={130}
              height={130}
              alt="Singitronic logo"
              className="w-40 h-auto"
            />
          </Link>
          <div className="flex gap-x-5 items-center">
            <FaBell className="text-xl text-gray-600 dark:text-gray-300" />
            <ThemeToggle />
            <div className="dropdown dropdown-end">
              <div tabIndex={0} role="button" className="w-10">
                <Image
                  src="/randomuser.jpg"
                  alt="Profile"
                  width={40}
                  height={40}
                  className="w-10 h-10 rounded-full ring-2 ring-blue-500"
                />
              </div>
              <ul
                tabIndex={0}
                className="dropdown-content z-[1] menu p-2 shadow-lg bg-base-100 rounded-xl w-52"
              >
                <li>
                  <Link href="/admin">Dashboard</Link>
                </li>
                <li onClick={handleLogout}>
                  <a>Logout</a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
