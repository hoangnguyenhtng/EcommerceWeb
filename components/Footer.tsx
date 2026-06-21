"use client";

import { Link } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa6";

const socialLinks = [
  { icon: FaFacebook, href: "https://facebook.com", label: "Facebook" },
  { icon: FaTwitter, href: "https://twitter.com", label: "Twitter" },
  { icon: FaInstagram, href: "https://instagram.com", label: "Instagram" },
  { icon: FaYoutube, href: "https://youtube.com", label: "YouTube" },
];

const Footer = () => {
  const t = useTranslations("footer");

  const sections = [
    {
      title: t("sale"),
      items: [
        { name: t("discounts"), href: "/shop?sort=lowPrice" },
        { name: t("news"), href: "/shop" },
        { name: t("registerDiscounts"), href: "/register" },
      ],
    },
    {
      title: t("about"),
      items: [
        { name: t("aboutUs"), href: "/about" },
        { name: t("workWithUs"), href: "/contact" },
        { name: t("companyProfile"), href: "/about" },
      ],
    },
    {
      title: t("buying"),
      items: [
        { name: t("loyaltyCard"), href: "/register" },
        { name: t("termsOfUse"), href: "/about" },
        { name: t("privacyPolicy"), href: "/about" },
        { name: t("complaints"), href: "/contact" },
        { name: t("partners"), href: "/contact" },
      ],
    },
    {
      title: t("support"),
      items: [
        { name: t("contact"), href: "/contact" },
        { name: t("howToBuy"), href: "/faq" },
        { name: t("faq"), href: "/faq" },
      ],
    },
  ];

  return (
    <footer className="bg-gray-900 dark:bg-gray-950 text-gray-300" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">Footer</h2>
      <div className="section-container pt-16 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <Image
              src="/logo v1.png"
              alt="Singitronic"
              width={200}
              height={60}
              className="h-12 w-auto brightness-0 invert mb-6"
            />
            <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-sm">
              {t("description")}
            </p>
            <div className="flex gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="p-2.5 rounded-lg bg-gray-800 hover:bg-blue-600 text-gray-400 hover:text-white transition-all"
                >
                  <Icon className="text-lg" />
                </a>
              ))}
            </div>
          </div>
          <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-8">
            {sections.map((section) => (
              <div key={section.title}>
                <h3 className="text-white font-semibold mb-4">{section.title}</h3>
                <ul className="space-y-3">
                  {section.items.map((item) => (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        className="text-sm text-gray-400 hover:text-white transition-colors"
                      >
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} Singitronic. {t("copyright")}
          </p>
          <div className="flex gap-6 text-sm text-gray-500">
            <Link href="/about" className="hover:text-white transition-colors">
              {t("privacy")}
            </Link>
            <Link href="/about" className="hover:text-white transition-colors">
              {t("terms")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
